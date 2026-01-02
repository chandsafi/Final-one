import { drizzle } from "drizzle-orm/d1";
import { users, serviceProviders } from "../db/schema";

// Sample service providers seed data
export async function seedProviders(db: any) {
    // First, create user accounts for providers
    const providerUsers = [
        // Maids
        { id: "user_maid_1", email: "priya.sharma@example.com", password: btoa("password"), name: "Priya Sharma", phone: "+91-9876543210", role: "service_provider" },
        { id: "user_maid_2", email: "anjali.verma@example.com", password: btoa("password"), name: "Anjali Verma", phone: "+91-9876543211", role: "service_provider" },

        // Cooks
        { id: "user_cook_1", email: "raj.kumar@example.com", password: btoa("password"), name: "Raj Kumar", phone: "+91-9876543220", role: "service_provider" },
        { id: "user_cook_2", email: "meera.patel@example.com", password: btoa("password"), name: "Meera Patel", phone: "+91-9876543221", role: "service_provider" },

        // Sweepers
        { id: "user_sweep_1", email: "ramesh.yadav@example.com", password: btoa("password"), name: "Ramesh Yadav", phone: "+91-9876543230", role: "service_provider" },
        { id: "user_sweep_2", email: "sunita.devi@example.com", password: btoa("password"), name: "Sunita Devi", phone: "+91-9876543231", role: "service_provider" },

        // Drivers
        { id: "user_driver_1", email: "vikram.singh@example.com", password: btoa("password"), name: "Vikram Singh", phone: "+91-9876543240", role: "service_provider" },
        { id: "user_driver_2", email: "amit.sharma@example.com", password: btoa("password"), name: "Amit Sharma", phone: "+91-9876543241", role: "service_provider" },

        // Tutors
        { id: "user_tutor_1", email: "dr.neha.gupta@example.com", password: btoa("password"), name: "Dr. Neha Gupta", phone: "+91-9876543250", role: "service_provider" },
        { id: "user_tutor_2", email: "prof.rahul.mehta@example.com", password: btoa("password"), name: "Prof. Rahul Mehta", phone: "+91-9876543251", role: "service_provider" },

        // Food Delivery
        { id: "user_food_1", email: "arjun.reddy@example.com", password: btoa("password"), name: "Arjun Reddy", phone: "+91-9876543260", role: "service_provider" },
        { id: "user_food_2", email: "kavita.nair@example.com", password: btoa("password"), name: "Kavita Nair", phone: "+91-9876543261", role: "service_provider" },
    ];

    // Insert users
    for (const user of providerUsers) {
        await db.insert(users).values(user).onConflictDoNothing();
    }

    // Create service provider profiles
    const providers = [
        // Maids
        { id: "sp_maid_1", userId: "user_maid_1", serviceId: "s1_maid", rating: 4.8, reviewCount: 45, totalBookings: 120, isAvailable: true, verificationStatus: "verified" },
        { id: "sp_maid_2", userId: "user_maid_2", serviceId: "s1_maid", rating: 4.6, reviewCount: 32, totalBookings: 85, isAvailable: true, verificationStatus: "verified" },

        // Cooks
        { id: "sp_cook_1", userId: "user_cook_1", serviceId: "s3_cook", rating: 4.9, reviewCount: 67, totalBookings: 150, isAvailable: true, verificationStatus: "verified" },
        { id: "sp_cook_2", userId: "user_cook_2", serviceId: "s3_cook", rating: 4.7, reviewCount: 54, totalBookings: 110, isAvailable: true, verificationStatus: "verified" },

        // Sweepers
        { id: "sp_sweep_1", userId: "user_sweep_1", serviceId: "s2_sweeper", rating: 4.5, reviewCount: 28, totalBookings: 95, isAvailable: true, verificationStatus: "verified" },
        { id: "sp_sweep_2", userId: "user_sweep_2", serviceId: "s2_sweeper", rating: 4.4, reviewCount: 22, totalBookings: 70, isAvailable: true, verificationStatus: "verified" },

        // Drivers
        { id: "sp_driver_1", userId: "user_driver_1", serviceId: "s4_driver", rating: 4.9, reviewCount: 89, totalBookings: 200, isAvailable: true, verificationStatus: "verified" },
        { id: "sp_driver_2", userId: "user_driver_2", serviceId: "s4_driver", rating: 4.8, reviewCount: 76, totalBookings: 180, isAvailable: true, verificationStatus: "verified" },

        // Tutors
        { id: "sp_tutor_1", userId: "user_tutor_1", serviceId: "s5_tutor", rating: 5.0, reviewCount: 95, totalBookings: 250, isAvailable: true, verificationStatus: "verified" },
        { id: "sp_tutor_2", userId: "user_tutor_2", serviceId: "s5_tutor", rating: 4.9, reviewCount: 82, totalBookings: 220, isAvailable: true, verificationStatus: "verified" },

        // Food Delivery
        { id: "sp_food_1", userId: "user_food_1", serviceId: "s6_food", rating: 4.7, reviewCount: 156, totalBookings: 350, isAvailable: true, verificationStatus: "verified" },
        { id: "sp_food_2", userId: "user_food_2", serviceId: "s6_food", rating: 4.6, reviewCount: 134, totalBookings: 310, isAvailable: true, verificationStatus: "verified" },
    ];

    // Insert service providers
    for (const provider of providers) {
        await db.insert(serviceProviders).values(provider).onConflictDoNothing();
    }

    return { success: true, message: "Providers seeded successfully" };
}
