import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/authStore";
import { providerAPI } from "@/api";
import { Link, useNavigate } from "react-router-dom";

interface ProviderProfile {
    id: string;
    rating: number;
    reviewCount: number;
    totalBookings: number;
    isAvailable: boolean;
    serviceName: string;
    userName: string;
    userEmail: string;
    userPhone: string;
}

interface ProviderBooking {
    id: string;
    bookingDate: string;
    duration: number;
    location: string;
    status: string;
    totalPrice: number;
    notes: string;
    customerName: string;
    customerPhone: string;
    serviceName: string;
}

interface ProviderStats {
    totalEarnings: number;
    pendingBookings: number;
    completedBookings: number;
    totalBookings: number;
}

export default function ProviderDashboard() {
    const user = useAuthStore((state) => state.user);
    const navigate = useNavigate();
    const [profile, setProfile] = useState<ProviderProfile | null>(null);
    const [bookings, setBookings] = useState<ProviderBooking[]>([]);
    const [stats, setStats] = useState<ProviderStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
        if (user.role !== "service_provider") {
            navigate("/dashboard");
            return;
        }
        loadProviderData();
    }, [user, navigate]);

    const loadProviderData = async () => {
        try {
            const [profileRes, bookingsRes, statsRes] = await Promise.all([
                providerAPI.getProfile(),
                providerAPI.getBookings(),
                providerAPI.getStats()
            ]);

            setProfile(profileRes.data.data);
            setBookings(bookingsRes.data.data);
            setStats(statsRes.data.data);
        } catch (error) {
            console.error("Failed to load provider data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (bookingId: string, newStatus: string) => {
        try {
            await providerAPI.updateBookingStatus(bookingId, newStatus);
            // Reload bookings
            const bookingsRes = await providerAPI.getBookings();
            setBookings(bookingsRes.data.data);

            // Reload stats
            const statsRes = await providerAPI.getStats();
            setStats(statsRes.data.data);
        } catch (error) {
            console.error("Failed to update booking status", error);
        }
    };

    const handleAvailabilityToggle = async () => {
        if (!profile) return;

        try {
            await providerAPI.updateAvailability(!profile.isAvailable);
            setProfile({ ...profile, isAvailable: !profile.isAvailable });
        } catch (error) {
            console.error("Failed to update availability", error);
        }
    };

    if (loading) {
        return <div className="text-center py-12">Loading...</div>;
    }

    if (!profile || !stats) {
        return (
            <div className="text-center py-12">
                <p className="text-gray-500 mb-4">Provider profile not found</p>
                <p className="text-sm text-gray-400">You may need to register as a service provider first.</p>
            </div>
        );
    }

    const upcomingBookings = bookings.filter(b =>
        b.status === 'pending' || b.status === 'confirmed'
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Provider Dashboard</h1>
                <button
                    onClick={handleAvailabilityToggle}
                    className={`px-6 py-2 rounded-lg font-medium transition-colors ${profile.isAvailable
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-gray-400 text-white hover:bg-gray-500'
                        }`}
                >
                    {profile.isAvailable ? '✓ Available' : '✗ Unavailable'}
                </button>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-lg shadow p-6">
                    <div className="text-sm opacity-90 mb-1">Total Earnings</div>
                    <div className="text-3xl font-bold">₹{stats.totalEarnings || 0}</div>
                </div>

                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-lg shadow p-6">
                    <div className="text-sm opacity-90 mb-1">Pending Bookings</div>
                    <div className="text-3xl font-bold">{stats.pendingBookings || 0}</div>
                </div>

                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-lg shadow p-6">
                    <div className="text-sm opacity-90 mb-1">Completed</div>
                    <div className="text-3xl font-bold">{stats.completedBookings || 0}</div>
                </div>

                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-lg shadow p-6">
                    <div className="text-sm opacity-90 mb-1">Rating</div>
                    <div className="text-3xl font-bold flex items-center">
                        ★ {profile.rating.toFixed(1)}
                        <span className="text-sm ml-2 opacity-75">({profile.reviewCount})</span>
                    </div>
                </div>
            </div>

            {/* Profile Card */}
            <div className="bg-white rounded-lg shadow p-6 mb-8">
                <h2 className="text-xl font-bold mb-4">Your Profile</h2>
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span className="text-gray-600">Service:</span>
                        <span className="ml-2 font-medium">{profile.serviceName}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Total Jobs:</span>
                        <span className="ml-2 font-medium">{profile.totalBookings}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Email:</span>
                        <span className="ml-2 font-medium">{profile.userEmail}</span>
                    </div>
                    <div>
                        <span className="text-gray-600">Phone:</span>
                        <span className="ml-2 font-medium">{profile.userPhone}</span>
                    </div>
                </div>
            </div>

            {/* Upcoming Bookings */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200">
                    <h2 className="text-xl font-bold">Upcoming Bookings</h2>
                </div>

                {upcomingBookings.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        No upcoming bookings
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Location</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {upcomingBookings.map((booking) => (
                                    <tr key={booking.id}>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-gray-900">{booking.customerName}</div>
                                            <div className="text-sm text-gray-500">{booking.customerPhone}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {new Date(booking.bookingDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">{booking.location}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                            {booking.duration} min
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                            ₹{booking.totalPrice}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                                                    booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                        'bg-gray-100 text-gray-800'
                                                }`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            {booking.status === 'pending' && (
                                                <div className="flex gap-2 justify-end">
                                                    <button
                                                        onClick={() => handleStatusUpdate(booking.id, 'confirmed')}
                                                        className="text-green-600 hover:text-green-900"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button
                                                        onClick={() => handleStatusUpdate(booking.id, 'cancelled')}
                                                        className="text-red-600 hover:text-red-900"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}
                                            {booking.status === 'confirmed' && (
                                                <button
                                                    onClick={() => handleStatusUpdate(booking.id, 'completed')}
                                                    className="text-blue-600 hover:text-blue-900"
                                                >
                                                    Complete
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* All Bookings History */}
            <div className="mt-8 text-center">
                <Link to="/provider/history" className="text-indigo-600 hover:underline">
                    View All Booking History →
                </Link>
            </div>
        </div>
    );
}
