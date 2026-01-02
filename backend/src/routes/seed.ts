import { drizzle } from "drizzle-orm/d1";
import { services, users, serviceProviders } from "../db/schema";

import { Hono } from "hono";
import { getDB } from "@/db";

const seedRouter = new Hono();

seedRouter.get("/", async (c) => {
    const db = getDB(c.env);

    try {
        // Seed services
        await db.insert(services).values([
            { id: 's1_maid', name: 'Maid', description: 'Professional house cleaning services', icon: '🧹', basePrice: 100, estimatedDuration: 120, isActive: true },
            { id: 's2_sweeper', name: 'Sweeper', description: 'Outdoor and street cleaning services', icon: '🧽', basePrice: 80, estimatedDuration: 60, isActive: true },
            { id: 's3_cook', name: 'Cook', description: 'Home cooked meals preparation', icon: '👨‍🍳', basePrice: 150, estimatedDuration: 90, isActive: true },
            { id: 's4_driver', name: 'Driver', description: 'Personal driver services', icon: '🚗', basePrice: 200, estimatedDuration: 60, isActive: true },
            { id: 's5_tutor', name: 'Tutor', description: 'Private tutoring sessions', icon: '📚', basePrice: 300, estimatedDuration: 60, isActive: true },
            { id: 's6_food', name: 'Food Delivery', description: 'Fast food delivery service', icon: '🍔', basePrice: 50, estimatedDuration: 45, isActive: true },
        ]).onConflictDoNothing();

        // Seed provider users
        const providerUsers = [
            { id: "user_maid_1", email: "jenny.maid@example.com", password: btoa("password"), name: "Jenny Wilson", phone: "+91-9876543210", role: "service_provider" },
            { id: "user_maid_2", email: "mary.maid@example.com", password: btoa("password"), name: "Mary Johnson", phone: "+91-9876543211", role: "service_provider" },
            { id: "user_cook_1", email: "johnny.cook@example.com", password: btoa("password"), name: "Johnny Smith", phone: "+91-9876543220", role: "service_provider" },
            { id: "user_cook_2", email: "sunny.cook@example.com", password: btoa("password"), name: "Sunny Brown", phone: "+91-9876543221", role: "service_provider" },
            { id: "user_sweep_1", email: "tommy.sweep@example.com", password: btoa("password"), name: "Tommy Davis", phone: "+91-9876543230", role: "service_provider" },
            { id: "user_sweep_2", email: "bobby.sweep@example.com", password: btoa("password"), name: "Bobby Miller", phone: "+91-9876543231", role: "service_provider" },
            { id: "user_driver_1", email: "rocky.driver@example.com", password: btoa("password"), name: "Rocky Singh", phone: "+91-9876543240", role: "service_provider" },
            { id: "user_driver_2", email: "ricky.driver@example.com", password: btoa("password"), name: "Ricky Kumar", phone: "+91-9876543241", role: "service_provider" },
            { id: "user_tutor_1", email: "nancy.tutor@example.com", password: btoa("password"), name: "Nancy Williams", phone: "+91-9876543250", role: "service_provider" },
            { id: "user_tutor_2", email: "harry.tutor@example.com", password: btoa("password"), name: "Harry Taylor", phone: "+91-9876543251", role: "service_provider" },
            { id: "user_food_1", email: "jimmy.food@example.com", password: btoa("password"), name: "Jimmy Lee", phone: "+91-9876543260", role: "service_provider" },
            { id: "user_food_2", email: "danny.food@example.com", password: btoa("password"), name: "Danny Chen", phone: "+91-9876543261", role: "service_provider" },
        ];

        for (const user of providerUsers) {
            await db.insert(users).values(user)
                .onConflictDoUpdate({
                    target: users.id,
                    set: { name: user.name, phone: user.phone, email: user.email }
                });
        }

        // Seed service providers
        const providers = [
            { id: "sp_maid_1", userId: "user_maid_1", serviceId: "s1_maid", rating: 4.8, reviewCount: 45, totalBookings: 120, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_maid_2", userId: "user_maid_2", serviceId: "s1_maid", rating: 4.6, reviewCount: 32, totalBookings: 85, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_cook_1", userId: "user_cook_1", serviceId: "s3_cook", rating: 4.9, reviewCount: 67, totalBookings: 150, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_cook_2", userId: "user_cook_2", serviceId: "s3_cook", rating: 4.7, reviewCount: 54, totalBookings: 110, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_sweep_1", userId: "user_sweep_1", serviceId: "s2_sweeper", rating: 4.5, reviewCount: 28, totalBookings: 95, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_sweep_2", userId: "user_sweep_2", serviceId: "s2_sweeper", rating: 4.4, reviewCount: 22, totalBookings: 70, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_driver_1", userId: "user_driver_1", serviceId: "s4_driver", rating: 4.9, reviewCount: 89, totalBookings: 200, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_driver_2", userId: "user_driver_2", serviceId: "s4_driver", rating: 4.8, reviewCount: 76, totalBookings: 180, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_tutor_1", userId: "user_tutor_1", serviceId: "s5_tutor", rating: 5.0, reviewCount: 95, totalBookings: 250, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_tutor_2", userId: "user_tutor_2", serviceId: "s5_tutor", rating: 4.9, reviewCount: 82, totalBookings: 220, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_food_1", userId: "user_food_1", serviceId: "s6_food", rating: 4.7, reviewCount: 156, totalBookings: 350, isAvailable: true, verificationStatus: "verified" },
            { id: "sp_food_2", userId: "user_food_2", serviceId: "s6_food", rating: 4.6, reviewCount: 134, totalBookings: 310, isAvailable: true, verificationStatus: "verified" },
        ];

        for (const provider of providers) {
            await db.insert(serviceProviders).values(provider).onConflictDoNothing();
        }

        return c.json({
            success: true,
            message: "Database seeded successfully",
            seeded: {
                services: 6,
                providers: 12
            }
        });
    } catch (err: any) {
        return c.json({ error: err.message, stack: err.stack }, 500);
    }
});

export default seedRouter;
