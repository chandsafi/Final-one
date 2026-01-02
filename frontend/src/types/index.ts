export type User = {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: "user" | "service_provider" | "admin";
};

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: string;
  basePrice: number;
  estimatedDuration: number;
  isActive: boolean;
};

export type ServiceProvider = {
  id: string;
  userId: string;
  serviceId: string;
  rating: number;
  reviewCount: number;
  totalBookings: number;
  isAvailable: boolean;
  name: string;
  phone: string;
  profileImage?: string;
  basePrice?: number;
};

export type Booking = {
  id: string;
  userId: string;
  serviceProviderId: string;
  serviceId: string;
  bookingDate: string;
  duration: number;
  location: string;
  status: "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";
  totalPrice: number;
  paymentStatus: "pending" | "completed" | "failed" | "refunded";
};

export type Review = {
  id: string;
  bookingId: string;
  userId: string;
  serviceProviderId: string;
  rating: number;
  comment: string;
};
