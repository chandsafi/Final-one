import { Hono } from "hono";
import { getDB } from "@/db";
import { bookings, serviceProviders, users, services } from "@/db/schema";
import { eq, and, sql } from "drizzle-orm";
import { Env } from "@/types";

const providerRouter = new Hono<{ Bindings: Env }>();

// Middleware to verify provider
const verifyProvider = async (c: any, next: any) => {
    const token = c.req.header("Authorization")?.split(" ")[1];
    if (!token) {
        return c.json({ error: "Unauthorized" }, 401);
    }

    // Simple JWT verification (same as in auth.ts)
    try {
        const parts = token.split(".");
        if (parts.length !== 3) return c.json({ error: "Invalid token" }, 401);
        const payload = JSON.parse(atob(parts[1]));
        if (payload.exp < Date.now()) return c.json({ error: "Token expired" }, 401);

        c.set("userId", payload.userId);
        await next();
    } catch {
        return c.json({ error: "Invalid token" }, 401);
    }
};

// Get provider profile with stats
providerRouter.get("/profile", verifyProvider, async (c) => {
    try {
        const userId = c.get("userId");
        const db = getDB(c.env);

        // Get provider info
        const provider = await db
            .select({
                id: serviceProviders.id,
                userId: serviceProviders.userId,
                serviceId: serviceProviders.serviceId,
                rating: serviceProviders.rating,
                reviewCount: serviceProviders.reviewCount,
                totalBookings: serviceProviders.totalBookings,
                isAvailable: serviceProviders.isAvailable,
                serviceName: services.name,
                userName: users.name,
                userEmail: users.email,
                userPhone: users.phone
            })
            .from(serviceProviders)
            .innerJoin(users, eq(serviceProviders.userId, users.id))
            .innerJoin(services, eq(serviceProviders.serviceId, services.id))
            .where(eq(serviceProviders.userId, userId));

        if (provider.length === 0) {
            return c.json({ error: "Provider profile not found" }, 404);
        }

        return c.json({
            success: true,
            data: provider[0]
        });
    } catch (error) {
        return c.json({ error: "Internal server error" }, 500);
    }
});

// Get provider bookings
providerRouter.get("/bookings", verifyProvider, async (c) => {
    try {
        const userId = c.get("userId");
        const db = getDB(c.env);

        // First get provider ID
        const provider = await db
            .select({ id: serviceProviders.id })
            .from(serviceProviders)
            .where(eq(serviceProviders.userId, userId));

        if (provider.length === 0) {
            return c.json({ error: "Provider not found" }, 404);
        }

        // Get bookings for this provider
        const providerBookings = await db
            .select({
                id: bookings.id,
                userId: bookings.userId,
                serviceId: bookings.serviceId,
                bookingDate: bookings.bookingDate,
                duration: bookings.duration,
                location: bookings.location,
                status: bookings.status,
                totalPrice: bookings.totalPrice,
                notes: bookings.notes,
                paymentStatus: bookings.paymentStatus,
                createdAt: bookings.createdAt,
                customerName: users.name,
                customerPhone: users.phone,
                serviceName: services.name
            })
            .from(bookings)
            .innerJoin(users, eq(bookings.userId, users.id))
            .innerJoin(services, eq(bookings.serviceId, services.id))
            .where(eq(bookings.serviceProviderId, provider[0].id))
            .orderBy(bookings.bookingDate);

        return c.json({
            success: true,
            data: providerBookings
        });
    } catch (error) {
        return c.json({ error: "Internal server error" }, 500);
    }
});

// Update booking status
providerRouter.put("/bookings/:id/status", verifyProvider, async (c) => {
    try {
        const userId = c.get("userId");
        const bookingId = c.req.param("id");
        const { status } = await c.req.json();
        const db = getDB(c.env);

        // Verify this booking belongs to this provider
        const provider = await db
            .select({ id: serviceProviders.id })
            .from(serviceProviders)
            .where(eq(serviceProviders.userId, userId));

        if (provider.length === 0) {
            return c.json({ error: "Provider not found" }, 404);
        }

        // Update booking
        await db
            .update(bookings)
            .set({ status, updatedAt: sql`CURRENT_TIMESTAMP` })
            .where(
                and(
                    eq(bookings.id, bookingId),
                    eq(bookings.serviceProviderId, provider[0].id)
                )
            );

        return c.json({
            success: true,
            message: "Booking status updated"
        });
    } catch (error) {
        return c.json({ error: "Internal server error" }, 500);
    }
});

// Update provider availability
providerRouter.put("/availability", verifyProvider, async (c) => {
    try {
        const userId = c.get("userId");
        const { isAvailable } = await c.req.json();
        const db = getDB(c.env);

        await db
            .update(serviceProviders)
            .set({ isAvailable, updatedAt: sql`CURRENT_TIMESTAMP` })
            .where(eq(serviceProviders.userId, userId));

        return c.json({
            success: true,
            message: "Availability updated"
        });
    } catch (error) {
        return c.json({ error: "Internal server error" }, 500);
    }
});

// Get provider stats
providerRouter.get("/stats", verifyProvider, async (c) => {
    try {
        const userId = c.get("userId");
        const db = getDB(c.env);

        // Get provider ID
        const provider = await db
            .select({ id: serviceProviders.id })
            .from(serviceProviders)
            .where(eq(serviceProviders.userId, userId));

        if (provider.length === 0) {
            return c.json({ error: "Provider not found" }, 404);
        }

        // Get stats
        const stats = await db
            .select({
                totalEarnings: sql<number>`SUM(CASE WHEN ${bookings.status} = 'completed' THEN ${bookings.totalPrice} ELSE 0 END)`,
                pendingBookings: sql<number>`SUM(CASE WHEN ${bookings.status} = 'pending' THEN 1 ELSE 0 END)`,
                completedBookings: sql<number>`SUM(CASE WHEN ${bookings.status} = 'completed' THEN 1 ELSE 0 END)`,
                totalBookings: sql<number>`COUNT(*)`
            })
            .from(bookings)
            .where(eq(bookings.serviceProviderId, provider[0].id));

        return c.json({
            success: true,
            data: stats[0]
        });
    } catch (error) {
        return c.json({ error: "Internal server error" }, 500);
    }
});

export default providerRouter;
