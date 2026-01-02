export default function AdminDashboard() {
    // Sample platform data
    const platformStats = {
        totalUsers: 1247,
        totalProviders: 156,
        totalBookings: 3892,
        monthlyRevenue: 2450000
    };

    const recentBookings = [
        { id: 1, customer: "David Miller", provider: "Sarah Johnson", service: "Maid", amount: 3000, date: "2024-12-11", status: "completed" },
        { id: 2, customer: "Jennifer Smith", provider: "Michael Brown", service: "Cook", amount: 3000, date: "2024-12-11", status: "confirmed" },
        { id: 3, customer: "James Anderson", provider: "John Anderson", service: "Driver", amount: 10000, date: "2024-12-10", status: "completed" },
        { id: 4, customer: "Emily Brown", provider: "Dr. Jennifer Smith", service: "Tutor", amount: 3500, date: "2024-12-10", status: "pending" },
        { id: 5, customer: "Robert Taylor", provider: "Emily Davis", service: "Maid", amount: 4500, date: "2024-12-09", status: "completed" },
    ];

    const serviceStats = [
        { name: "Maid", bookings: 1250, revenue: 750000, growth: "+12%" },
        { name: "Cook", bookings: 890, revenue: 534000, growth: "+8%" },
        { name: "Driver", bookings: 720, revenue: 864000, growth: "+15%" },
        { name: "Tutor", bookings: 580, revenue: 406000, growth: "+20%" },
        { name: "Sweeper", bookings: 320, revenue: 192000, growth: "+5%" },
        { name: "Food Delivery", bookings: 132, revenue: 105600, growth: "+3%" },
    ];

    const pendingVerifications = [
        { id: 1, name: "Michael Johnson", service: "Cook", applied: "2024-12-10", phone: "+92-312-3456789" },
        { id: 2, name: "Lisa Anderson", service: "Maid", applied: "2024-12-09", phone: "+92-313-4567890" },
        { id: 3, name: "Thomas Wilson", service: "Driver", applied: "2024-12-08", phone: "+92-314-5678901" },
    ];

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-700';
            case 'confirmed': return 'bg-blue-100 text-blue-700';
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

            {/* Platform Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="card bg-blue-50 border-blue-200">
                    <div className="text-blue-600 text-3xl mb-2">👥</div>
                    <div className="text-3xl font-bold text-blue-600">{platformStats.totalUsers.toLocaleString()}</div>
                    <div className="text-gray-600">Total Users</div>
                </div>
                <div className="card bg-purple-50 border-purple-200">
                    <div className="text-purple-600 text-3xl mb-2">👨‍💼</div>
                    <div className="text-3xl font-bold text-purple-600">{platformStats.totalProviders}</div>
                    <div className="text-gray-600">Service Providers</div>
                </div>
                <div className="card bg-indigo-50 border-indigo-200">
                    <div className="text-indigo-600 text-3xl mb-2">📊</div>
                    <div className="text-3xl font-bold text-indigo-600">{platformStats.totalBookings.toLocaleString()}</div>
                    <div className="text-gray-600">Total Bookings</div>
                </div>
                <div className="card bg-green-50 border-green-200">
                    <div className="text-green-600 text-3xl mb-2">💰</div>
                    <div className="text-3xl font-bold text-green-600">Rs. {(platformStats.monthlyRevenue / 1000).toFixed(0)}K</div>
                    <div className="text-gray-600">Monthly Revenue</div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
                {/* Service Performance */}
                <div className="card">
                    <h2 className="text-2xl font-bold mb-6">Service Performance</h2>
                    <div className="space-y-4">
                        {serviceStats.map((service, index) => (
                            <div key={index} className="border-b border-gray-200 pb-4 last:border-0">
                                <div className="flex justify-between items-center mb-2">
                                    <span className="font-semibold">{service.name}</span>
                                    <span className="text-green-600 font-medium text-sm">{service.growth}</span>
                                </div>
                                <div className="flex justify-between items-center text-sm text-gray-600">
                                    <span>{service.bookings} bookings</span>
                                    <span className="font-bold text-indigo-600">Rs. {(service.revenue / 1000).toFixed(0)}K</span>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                    <div
                                        className="bg-indigo-500 h-2 rounded-full"
                                        style={{ width: `${(service.bookings / 1250) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Pending Verifications */}
                <div className="card bg-yellow-50 border-yellow-200">
                    <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                        <span>⏳</span>
                        Pending Verifications
                    </h2>
                    <div className="space-y-4">
                        {pendingVerifications.map((provider) => (
                            <div key={provider.id} className="bg-white p-4 rounded-lg border border-yellow-200">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="font-bold">{provider.name}</h3>
                                        <p className="text-sm text-gray-600">{provider.service}</p>
                                        <p className="text-sm text-gray-500">{provider.phone}</p>
                                    </div>
                                    <span className="text-xs text-gray-500">{provider.applied}</span>
                                </div>
                                <div className="flex gap-2">
                                    <button className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-green-700">
                                        Approve
                                    </button>
                                    <button className="flex-1 bg-red-600 text-white py-2 rounded-lg text-sm font-semibold hover:bg-red-700">
                                        Reject
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Recent Bookings */}
            <div className="card">
                <h2 className="text-2xl font-bold mb-6">Recent Bookings</h2>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">ID</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Customer</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Provider</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Service</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Amount</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {recentBookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-4 text-gray-500">#{booking.id}</td>
                                    <td className="px-4 py-4 font-medium">{booking.customer}</td>
                                    <td className="px-4 py-4 text-gray-700">{booking.provider}</td>
                                    <td className="px-4 py-4 text-gray-700">{booking.service}</td>
                                    <td className="px-4 py-4 font-semibold text-green-600">Rs. {booking.amount.toLocaleString()}</td>
                                    <td className="px-4 py-4 text-gray-600">{booking.date}</td>
                                    <td className="px-4 py-4">
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-4 gap-6 mt-8">
                <button className="card hover:shadow-lg transition-shadow text-center cursor-pointer bg-blue-50 border-blue-200">
                    <div className="text-4xl mb-3">👥</div>
                    <h3 className="font-bold text-lg mb-2">Manage Users</h3>
                    <p className="text-gray-600 text-sm">View and manage all users</p>
                </button>
                <button className="card hover:shadow-lg transition-shadow text-center cursor-pointer bg-purple-50 border-purple-200">
                    <div className="text-4xl mb-3">👨‍💼</div>
                    <h3 className="font-bold text-lg mb-2">Manage Providers</h3>
                    <p className="text-gray-600 text-sm">Verify and manage providers</p>
                </button>
                <button className="card hover:shadow-lg transition-shadow text-center cursor-pointer bg-green-50 border-green-200">
                    <div className="text-4xl mb-3">📊</div>
                    <h3 className="font-bold text-lg mb-2">View Reports</h3>
                    <p className="text-gray-600 text-sm">Detailed analytics and reports</p>
                </button>
                <button className="card hover:shadow-lg transition-shadow text-center cursor-pointer bg-indigo-50 border-indigo-200">
                    <div className="text-4xl mb-3">⚙️</div>
                    <h3 className="font-bold text-lg mb-2">Settings</h3>
                    <p className="text-gray-600 text-sm">Platform configuration</p>
                </button>
            </div>
        </div>
    );
}
