import { Hono } from "hono";
import { getDB } from "@/db";
import { bookings, payments } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { z } from "zod";

const bookingsRouter = new Hono();

const createBookingSchema = z.object({
  serviceProviderId: z.string(),
  serviceId: z.string(),
  bookingDate: z.string().datetime(),
  duration: z.number().positive(),
  location: z.string(),
  notes: z.string().optional()
});

// Create booking
bookingsRouter.post("/", async (c) => {
  try {
    const body = await c.req.json();
    const data = createBookingSchema.parse(body);

    // Get userId from token
    const token = c.req.header("Authorization")?.split(" ")[1];
    if (!token) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const db = getDB(c.env);

    // Create booking with pending status
    const booking = await db
      .insert(bookings)
      .values({
        ...data,
        userId: "user-id", // Extract from token
        totalPrice: data.duration * 100, // Calculate based on service price
        status: "pending"
      })
      .returning();

    return c.json({
      success: true,
      data: booking[0]
    }, 201);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return c.json({ error: error.errors }, 400);
    }
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get user bookings
bookingsRouter.get("/", async (c) => {
  try {
    const token = c.req.header("Authorization")?.split(" ")[1];
    if (!token) {
      return c.json({ error: "Unauthorized" }, 401);
    }

    const db = getDB(c.env);
    const userBookings = await db
      .select()
      .from(bookings)
      .where(eq(bookings.userId, "user-id")); // Extract from token

    return c.json({
      success: true,
      data: userBookings
    });
  } catch (error) {
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get booking by ID
bookingsRouter.get("/:id", async (c) => {
  try {
    const bookingId = c.req.param("id");
    const db = getDB(c.env);

    const booking = await db
      .select()
      .from(bookings)
      .where(eq(bookings.id, bookingId));

    if (booking.length === 0) {
      return c.json({ error: "Booking not found" }, 404);
    }

    return c.json({
      success: true,
      data: booking[0]
    });
  } catch (error) {
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Cancel booking
bookingsRouter.post("/:id/cancel", async (c) => {
  try {
    const bookingId = c.req.param("id");
    const db = getDB(c.env);

    const booking = await db
      .select()
      .from(bookings)
      .where(eq(bookings.id, bookingId));

    if (booking.length === 0) {
      return c.json({ error: "Booking not found" }, 404);
    }

    if (booking[0].status !== "pending" && booking[0].status !== "confirmed") {
      return c.json({ error: "Cannot cancel booking in current status" }, 400);
    }

    const updated = await db
      .update(bookings)
      .set({ status: "cancelled" })
      .where(eq(bookings.id, bookingId))
      .returning();

    return c.json({
      success: true,
      data: updated[0]
    });
  } catch (error) {
    return c.json({ error: "Internal server error" }, 500);
  }
});

export default bookingsRouter;
