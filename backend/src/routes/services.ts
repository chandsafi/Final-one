import { Hono } from "hono";
import { getDB } from "@/db";
import { services, serviceProviders, bookings, reviews, users } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { z } from "zod";

const servicesRouter = new Hono();

// Get all services
servicesRouter.get("/", async (c) => {
  try {
    const db = getDB(c.env);
    const allServices = await db.select().from(services).where(eq(services.isActive, true));

    return c.json({
      success: true,
      data: allServices
    });
  } catch (error) {
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get service by ID with providers
servicesRouter.get("/:id", async (c) => {
  try {
    const serviceId = c.req.param("id");
    const db = getDB(c.env);

    const service = await db
      .select()
      .from(services)
      .where(eq(services.id, serviceId));

    if (service.length === 0) {
      return c.json({ error: "Service not found" }, 404);
    }

    const providers = await db
      .select()
      .from(serviceProviders)
      .where(
        and(
          eq(serviceProviders.serviceId, serviceId),
          eq(serviceProviders.isAvailable, true),
          eq(serviceProviders.verificationStatus, "verified")
        )
      );

    return c.json({
      success: true,
      data: {
        ...service[0],
        providers
      }
    });
  } catch (error) {
    return c.json({ error: "Internal server error" }, 500);
  }
});

// Get service providers with filters
servicesRouter.get("/:id/providers", async (c) => {
  try {
    const serviceId = c.req.param("id");
    const sortBy = c.req.query("sort") || "rating";
    const db = getDB(c.env);

    // Join with users to get name/profile/phone
    const providers = await db
      .select({
        id: serviceProviders.id,
        userId: serviceProviders.userId,
        rating: serviceProviders.rating,
        reviewCount: serviceProviders.reviewCount,
        totalBookings: serviceProviders.totalBookings,
        isAvailable: serviceProviders.isAvailable,
        basePrice: services.basePrice,
        name: users.name,
        phone: users.phone,
        profileImage: users.profileImage
      })
      .from(serviceProviders)
      .innerJoin(users, eq(serviceProviders.userId, users.id))
      .innerJoin(services, eq(serviceProviders.serviceId, services.id))
      .where(
        and(
          eq(serviceProviders.serviceId, serviceId),
          eq(serviceProviders.isAvailable, true),
          eq(serviceProviders.verificationStatus, "verified")
        )
      );

    if (sortBy === "rating") {
      providers.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === "bookings") {
      providers.sort((a, b) => (b.totalBookings || 0) - (a.totalBookings || 0));
    }

    return c.json({
      success: true,
      data: providers
    });
  } catch (error) {
    // console.error(error);
    return c.json({ error: "Internal server error" }, 500);
  }
});

export default servicesRouter;
