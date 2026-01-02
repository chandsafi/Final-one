export default function CustomerDashboard() {
    // Sample bookings data
    const bookings = [
        { id: 1, service: "Maid", provider: "Sarah Johnson", date: "2024-12-15", time: "10:00 AM", duration: 2, price: 3000, status: "confirmed", location: "Gulberg, Lahore" },
        { id: 2, service: "Cook", provider: "Michael Brown", date: "2024-12-20", time: "2:00 PM", duration: 1.5, price: 3000, status: "pending", location: "DHA, Lahore" },
        { id: 3, service: "Driver", provider: "John Anderson", date: "2024-12-10", time: "8:00 AM", duration: 4, price: 10000, status: "completed", location: "Model Town, Lahore" },
        { id: 4, service: "Tutor", provider: "Dr. Jennifer Smith", date: "2024-12-18", time: "4:00 PM", duration: 1, price: 3500, status: "confirmed", location: "Johar Town, Lahore" },
        { id: 5, service: "Maid", provider: "Emily Davis", date: "2024-12-05", time: "9:00 AM", duration: 3, price: 4500, status: "completed", location: "Gulberg, Lahore" },
    ];

    const stats = {
        total: bookings.length,
        upcoming: bookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length,
        completed: bookings.filter(b => b.status === 'completed').length,
        totalSpent: bookings.filter(b => b.status === 'completed').reduce((sum, b) => sum + b.price, 0)
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-700';
            case 'confirmed': return 'bg-blue-100 text-blue-700';
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <h1 className="text-4xl font-bold mb-8">My Dashboard</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="card bg-indigo-50 border-indigo-200">
                    <div className="text-indigo-600 text-3xl mb-2">📊</div>
                    <div className="text-3xl font-bold text-indigo-600">{stats.total}</div>
                    <div className="text-gray-600">Total Bookings</div>
                </div>
                <div className="card bg-blue-50 border-blue-200">
                    <div className="text-blue-600 text-3xl mb-2">📅</div>
                    <div className="text-3xl font-bold text-blue-600">{stats.upcoming}</div>
                    <div className="text-gray-600">Upcoming</div>
                </div>
                <div className="card bg-green-50 border-green-200">
                    <div className="text-green-600 text-3xl mb-2">✅</div>
                    <div className="text-3xl font-bold text-green-600">{stats.completed}</div>
                    <div className="text-gray-600">Completed</div>
                </div>
                <div className="card bg-purple-50 border-purple-200">
                    <div className="text-purple-600 text-3xl mb-2">💰</div>
                    <div className="text-3xl font-bold text-purple-600">Rs. {stats.totalSpent.toLocaleString()}</div>
                    <div className="text-gray-600">Total Spent</div>
                </div>
            </div>

            {/* Bookings List */}
            <div className="card">
                <h2 className="text-2xl font-bold mb-6">My Bookings</h2>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Service</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Provider</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date & Time</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Duration</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Price</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-4">
                                        <div className="font-semibold">{booking.service}</div>
                                        <div className="text-sm text-gray-500">{booking.location}</div>
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">{booking.provider}</td>
                                    <td className="px-4 py-4">
                                        <div className="font-medium">{booking.date}</div>
                                        <div className="text-sm text-gray-500">{booking.time}</div>
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">{booking.duration}h</td>
                                    <td className="px-4 py-4 font-semibold text-indigo-600">Rs. {booking.price.toLocaleString()}</td>
                                    <td className="px-4 py-4">
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(booking.status)}`}>
                                            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-4 py-4">
                                        <button className="text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
                <button className="card hover:shadow-lg transition-shadow text-center cursor-pointer bg-indigo-50 border-indigo-200">
                    <div className="text-4xl mb-3">➕</div>
                    <h3 className="font-bold text-lg mb-2">Book New Service</h3>
                    <p className="text-gray-600 text-sm">Find and book a service provider</p>
                </button>
                <button className="card hover:shadow-lg transition-shadow text-center cursor-pointer bg-green-50 border-green-200">
                    <div className="text-4xl mb-3">📋</div>
                    <h3 className="font-bold text-lg mb-2">View All Bookings</h3>
                    <p className="text-gray-600 text-sm">See your complete booking history</p>
                </button>
                <button className="card hover:shadow-lg transition-shadow text-center cursor-pointer bg-purple-50 border-purple-200">
                    <div className="text-4xl mb-3">💬</div>
                    <h3 className="font-bold text-lg mb-2">Contact Support</h3>
                    <p className="text-gray-600 text-sm">Get help with your bookings</p>
                </button>
            </div>
        </div>
    );
}
