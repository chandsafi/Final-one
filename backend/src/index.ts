import { Hono } from "hono";
import { cors } from "hono/cors";
import authRouter from "@/routes/auth";
import servicesRouter from "@/routes/services";
import bookingsRouter from "@/routes/bookings";
import seedRouter from "@/routes/seed";
import providerRouter from "@/routes/provider";
import { Env } from "@/types";

const app = new Hono<{ Bindings: Env }>();

// CORS middleware
app.use(
  "*",
  cors({
    origin: "*",
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    maxAge: 600
  })
);

// Health check
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString()
  });
});

import { getDB } from "@/db";
import { users } from "@/db/schema";
import { sql } from "drizzle-orm";

// Debug Route
app.get("/api/debug-env", async (c) => {
  try {
    const db = getDB(c.env);
    // Check DB connection
    const userCount = await db.select({ count: sql<number>`count(*)` }).from(users);

    // Check Crypto
    const uuid = crypto.randomUUID();

    return c.json({
      status: "ok",
      db_connected: true,
      user_count: userCount[0].count,
      crypto_working: true,
      test_uuid: uuid,
      has_jwt_secret: !!c.env.JWT_SECRET
    });
  } catch (err: any) {
    return c.json({
      status: "error",
      message: err.message,
      stack: err.stack
    }, 500);
  }
});

// Root route
app.get("/", (c) => {
  return c.json({
    message: "OneClick Services Backend API",
    version: "1.0.0",
    endpoints: {
      health: "/health",
      auth: "/api/auth",
      services: "/api/services",
      bookings: "/api/bookings"
    }
  });
});

// API routes
app.route("/api/auth", authRouter);
app.route("/api/services", servicesRouter);
app.route("/api/bookings", bookingsRouter);
app.route("/api/provider", providerRouter);

app.route("/api/seed", seedRouter);

// 404 handler
app.notFound((c) => {
  return c.json({ error: "Not found" }, 404);
});

// Error handler
app.onError((err, c) => {
  console.error("Error:", err);
  return c.json(
    {
      error: "Internal server error",
      message: err.message
    },
    500
  );
});

export default app;
