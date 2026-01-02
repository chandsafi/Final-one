import { sql } from "drizzle-orm";
import {
  integer,
  real,
  text,
  primaryKey,
  sqliteTable,
  unique
} from "drizzle-orm/sqlite-core";

// Users table
export const users = sqliteTable("users", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  email: text("email").unique().notNull(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  address: text("address"),
  profileImage: text("profile_image"),
  role: text("role", { enum: ["user", "service_provider", "admin"] }).default("user"),
  isVerified: integer("is_verified", { mode: "boolean" }).default(false),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull()
});

// Services table
export const services = sqliteTable("services", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  name: text("name").unique().notNull(), // "maid", "sweeper", "cook", "driver", "tutor", "food_delivery"
  description: text("description"),
  icon: text("icon"),
  basePrice: real("base_price").notNull(),
  estimatedDuration: integer("estimated_duration"), // in minutes
  isActive: integer("is_active", { mode: "boolean" }).default(true),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull()
});

// Service Providers table
export const serviceProviders = sqliteTable("service_providers", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  serviceId: text("service_id")
    .notNull()
    .references(() => services.id, { onDelete: "cascade" }),
  rating: real("rating").default(0),
  reviewCount: integer("review_count").default(0),
  totalBookings: integer("total_bookings").default(0),
  isAvailable: integer("is_available", { mode: "boolean" }).default(true),
  verificationStatus: text("verification_status", {
    enum: ["pending", "verified", "rejected"]
  }).default("pending"),
  documents: text("documents"), // JSON array of document URLs
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull()
});

// Bookings table
export const bookings = sqliteTable("bookings", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  serviceProviderId: text("service_provider_id")
    .notNull()
    .references(() => serviceProviders.id, { onDelete: "restrict" }),
  serviceId: text("service_id")
    .notNull()
    .references(() => services.id, { onDelete: "restrict" }),
  bookingDate: text("booking_date").notNull(),
  duration: integer("duration").notNull(), // in minutes
  location: text("location").notNull(),
  status: text("status", {
    enum: ["pending", "confirmed", "in_progress", "completed", "cancelled"]
  }).default("pending"),
  totalPrice: real("total_price").notNull(),
  notes: text("notes"),
  paymentStatus: text("payment_status", {
    enum: ["pending", "completed", "failed", "refunded"]
  }).default("pending"),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull()
});

// Reviews table
export const reviews = sqliteTable("reviews", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  bookingId: text("booking_id")
    .notNull()
    .references(() => bookings.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  serviceProviderId: text("service_provider_id")
    .notNull()
    .references(() => serviceProviders.id, { onDelete: "cascade" }),
  rating: integer("rating").notNull(), // 1-5
  comment: text("comment"),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull()
});

// Payments table
export const payments = sqliteTable("payments", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  bookingId: text("booking_id")
    .notNull()
    .references(() => bookings.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  amount: real("amount").notNull(),
  paymentMethod: text("payment_method", {
    enum: ["card", "upi", "wallet", "bank_transfer"]
  }).notNull(),
  transactionId: text("transaction_id").unique(),
  status: text("status", {
    enum: ["pending", "completed", "failed", "refunded"]
  }).default("pending"),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull()
});

// Favorites table
export const favorites = sqliteTable("favorites", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  serviceProviderId: text("service_provider_id")
    .notNull()
    .references(() => serviceProviders.id, { onDelete: "cascade" }),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull()
}, (table) => ({
  unq: unique().on(table.userId, table.serviceProviderId)
}));

// Support Tickets table
export const supportTickets = sqliteTable("support_tickets", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  bookingId: text("booking_id").references(() => bookings.id, { onDelete: "set null" }),
  subject: text("subject").notNull(),
  description: text("description").notNull(),
  status: text("status", {
    enum: ["open", "in_progress", "resolved", "closed"]
  }).default("open"),
  priority: text("priority", {
    enum: ["low", "medium", "high", "critical"]
  }).default("medium"),
  createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull()
});

export type User = typeof users.$inferSelect;
export type Service = typeof services.$inferSelect;
export type ServiceProvider = typeof serviceProviders.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type Payment = typeof payments.$inferSelect;
export type Favorite = typeof favorites.$inferSelect;
export type SupportTicket = typeof supportTickets.$inferSelect;
