import "@/styles/globals.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useEffect } from "react";

// Pages
import HomePage from "@/pages/Home";
import LoginPage from "@/pages/Login";
import RegisterPage from "@/pages/Register";
import ServiceDetailPage from "@/pages/ServiceDetail";
import BookingPage from "@/pages/Booking";
import UserDashboard from "@/pages/UserDashboard";
import MaidPage from "@/pages/MaidPage";
import CookPage from "@/pages/CookPage";
import SweeperPage from "@/pages/SweeperPage";
import DriverPage from "@/pages/DriverPage";
import TutorPage from "@/pages/TutorPage";
import FoodDeliveryPage from "@/pages/FoodDeliveryPage";
import AboutPage from "@/pages/AboutPage";
import BlogPage from "@/pages/BlogPage";
import ContactPage from "@/pages/ContactPage";
import CustomerDashboard from "@/pages/CustomerDashboard";
import EnhancedProviderDashboard from "@/pages/EnhancedProviderDashboard";
import AdminDashboard from "@/pages/AdminDashboard";
import BookingsHistoryPage from "@/pages/BookingsHistory";
import DashboardPage from "@/pages/Dashboard";
import ProviderDashboard from "@/pages/ProviderDashboard";
import ProfilePage from "@/pages/Profile";

// Components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function App() {
  const { user, initializeAuth } = useAuthStore();

  useEffect(() => {
    initializeAuth();
  }, []);

  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/service/:id" element={<ServiceDetailPage />} />

            {/* Static Service Pages */}
            <Route path="/maid" element={<MaidPage />} />
            <Route path="/cook" element={<CookPage />} />
            <Route path="/sweeper" element={<SweeperPage />} />
            <Route path="/driver" element={<DriverPage />} />
            <Route path="/tutor" element={<TutorPage />} />
            <Route path="/food-delivery" element={<FoodDeliveryPage />} />

            {/* Content Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Dashboard Pages */}
            <Route path="/dashboard" element={<CustomerDashboard />} />
            <Route path="/provider-dashboard" element={<EnhancedProviderDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route
              path="/booking"
              element={user ? <BookingPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/bookings"
              element={user ? <BookingsHistoryPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/dashboard"
              element={user ? <DashboardPage /> : <Navigate to="/login" />}
            />
            <Route
              path="/provider/dashboard"
              element={user ? <ProviderDashboard /> : <Navigate to="/login" />}
            />
            <Route
              path="/profile"
              element={user ? <ProfilePage /> : <Navigate to="/login" />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
