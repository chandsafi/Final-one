import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8787/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data: any) => api.post("/auth/register", data),
  login: (data: any) => api.post("/auth/login", data),
  getCurrentUser: () => api.get("/auth/me")
};

// Services APIs
export const servicesAPI = {
  getAll: () => api.get("/services"),
  getById: (id: string) => api.get(`/services/${id}`),
  getProviders: (serviceId: string) => api.get(`/services/${serviceId}/providers`)
};

// Bookings APIs
export const bookingsAPI = {
  create: (data: any) => api.post("/bookings", data),
  getAll: () => api.get("/bookings"),
  getById: (id: string) => api.get(`/bookings/${id}`),
  cancel: (id: string) => api.post(`/bookings/${id}/cancel`)
};

// Provider APIs
export const providerAPI = {
  getProfile: () => api.get("/provider/profile"),
  getBookings: () => api.get("/provider/bookings"),
  updateBookingStatus: (id: string, status: string) =>
    api.put(`/provider/bookings/${id}/status`, { status }),
  updateAvailability: (isAvailable: boolean) =>
    api.put("/provider/availability", { isAvailable }),
  getStats: () => api.get("/provider/stats")
};

export default api;
