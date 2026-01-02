import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { bookingsAPI } from "@/api";
import { Booking } from "@/types";
import { Link } from "react-router-dom";

export default function DashboardPage() {
  const user = useAuthStore((state) => state.user);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = async () => {
    try {
      const response = await bookingsAPI.getAll();
      setBookings(response.data.data);
    } catch (error) {
      console.error("Failed to load bookings", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Please Login</h2>
        <Link to="/login" className="btn-primary">
          Login
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Welcome, {user.name}!</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow p-6 border border-gray-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-2xl font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-bold text-lg">{user.name}</h2>
              <p className="text-gray-500 text-sm capitalize">{user.role}</p>
            </div>
          </div>
          <div className="space-y-2 text-sm text-gray-600">
            <p className="flex justify-between">
              <span>Email:</span>
              <span className="font-medium text-gray-900">{user.email}</span>
            </p>
            <p className="flex justify-between">
              <span>Phone:</span>
              <span className="font-medium text-gray-900">{user.phone}</span>
            </p>
          </div>
          <div className="mt-6">
            <Link to="/profile" className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
              Edit Profile →
            </Link>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white rounded-lg shadow p-6">
          <h2 className="font-bold text-lg mb-4 opacity-90">Your Activity</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 rounded p-3">
              <span className="block text-3xl font-bold">{bookings.length}</span>
              <span className="text-sm opacity-80">Total Bookings</span>
            </div>
            <div className="bg-white/10 rounded p-3">
              <span className="block text-3xl font-bold">
                {bookings.filter(b => b.status === 'completed').length}
              </span>
              <span className="text-sm opacity-80">Completed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Bookings Section */}
      <div className="mt-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Recent Bookings</h2>
          <Link to="/bookings" className="text-indigo-600 font-medium hover:underline">
            View All History
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-8">Loading bookings...</div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 rounded-lg dashed border-2 border-gray-200">
            <p className="text-gray-500 mb-4">You haven't booked any services yet.</p>
            <Link to="/" className="btn-primary">
              Book a Service
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {bookings.slice(0, 5).map((booking) => (
                  <tr key={booking.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        Service #{booking.serviceId}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">
                        {new Date(booking.bookingDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                        ${booking.status === 'completed' ? 'bg-green-100 text-green-800' :
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-gray-100 text-gray-800'}`}>
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ₹{booking.totalPrice}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link to={`/reschedule/${booking.id}`} className="text-indigo-600 hover:text-indigo-900">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
