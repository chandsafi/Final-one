import { Hono } from "hono";
import { getDB } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { Env } from "@/types";

const authRouter = new Hono<{ Bindings: Env }>();

// Validation schemas
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  phone: z.string(),
  role: z.enum(["user", "service_provider", "admin"]).default("user")
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string()
});

// Register route
authRouter.post("/register", async (c) => {
  try {
    const body = await c.req.json();
    const data = registerSchema.parse(body);

    const db = getDB(c.env);

    // Check if user exists
    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.email, data.email));

    if (existingUser.length > 0) {
      return c.json({ error: "User already exists" }, 409);
    }

    // Hash password (in production, use proper hashing)
    const hashedPassword = await hashPassword(data.password);

    const user = await db
      .insert(users)
      .values({
        ...data,
        password: hashedPassword
      })
      .returning();

    return c.json({
      success: true,
      user: {
        id: user[0].id,
        email: user[0].email,
        name: user[0].name,
        role: user[0].role
      }
    }, 201);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return c.json({ error: error.errors }, 400);
    }
    return c.json({ error: "Internal server error", details: (error as Error).message }, 500);
  }
});

// Login route
authRouter.post("/login", async (c) => {
  try {
    const body = await c.req.json();
    const data = loginSchema.parse(body);

    const db = getDB(c.env);

    const user = await db
      .select()
      .from(users)
      .where(eq(users.email, data.email));

    if (user.length === 0) {
      return c.json({ error: "Invalid credentials" }, 401);
    }

    const passwordMatch = await verifyPassword(data.password, user[0].password);
    if (!passwordMatch) {
      return c.json({ error: "Invalid credentials" }, 401);
    }

    // Generate JWT token
    const token = generateJWT(user[0].id, c.env.JWT_SECRET);

    return c.json({
      success: true,
      token,
      user: {
        id: user[0].id,
        email: user[0].email,
        name: user[0].name,
        role: user[0].role
      }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return c.json({ error: error.errors }, 400);
    }
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get current user
authRouter.get("/me", async (c) => {
  try {
    const token = c.req.header("Authorization")?.split(" ")[1];
    if (!token) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const userId = verifyJWT(token, c.env.JWT_SECRET);
    if (!userId) {
      return c.json({ error: "Invalid token" }, 401);
    }

    const db = getDB(c.env);
    const user = await db
      .select()
      .from(users)
      .where(eq(users.id, userId));

    if (user.length === 0) {
      return c.json({ error: "User not found" }, 404);
    }

    return c.json({
      success: true,
      user: {
        id: user[0].id,
        email: user[0].email,
        name: user[0].name,
        phone: user[0].phone,
        role: user[0].role
      }
    });
  } catch (error) {
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Helper functions (basic implementations - enhance for production)
async function hashPassword(password: string): Promise<string> {
  // Use a proper library like bcrypt in production
  return btoa(password);
}

async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return btoa(password) === hash;
}

function generateJWT(userId: string, secret: string): string {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({ userId, iat: Date.now(), exp: Date.now() + 86400000 })
  );
  const signature = btoa(`${header}.${payload}.${secret}`);
  return `${header}.${payload}.${signature}`;
}

function verifyJWT(token: string, secret: string): string | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;
    const payload = JSON.parse(atob(parts[1]));
    if (payload.exp < Date.now()) return null;
    return payload.userId;
  } catch {
    return null;
  }
}

export default authRouter;
