export default function EnhancedProviderDashboard() {
    // Sample jobs data
    const jobs = [
        { id: 1, customer: "David Miller", service: "Maid", date: "2024-12-15", time: "10:00 AM", duration: 2, price: 3000, status: "pending", location: "Gulberg, Lahore" },
        { id: 2, customer: "Sarah Wilson", service: "Maid", date: "2024-12-18", time: "2:00 PM", duration: 3, price: 4500, status: "confirmed", location: "DHA, Lahore" },
        { id: 3, customer: "James Anderson", service: "Maid", date: "2024-12-10", time: "9:00 AM", duration: 2, price: 3000, status: "completed", location: "Model Town, Lahore" },
        { id: 4, customer: "Emily Brown", service: "Maid", date: "2024-12-20", time: "11:00 AM", duration: 4, price: 6000, status: "confirmed", location: "Johar Town, Lahore" },
        { id: 5, customer: "Robert Taylor", service: "Maid", date: "2024-12-08", time: "8:00 AM", duration: 3, price: 4500, status: "completed", location: "Gulberg, Lahore" },
    ];

    const stats = {
        earnings: jobs.filter(j => j.status === 'completed').reduce((sum, j) => sum + j.price, 0),
        completed: jobs.filter(j => j.status === 'completed').length,
        pending: jobs.filter(j => j.status === 'pending').length,
        rating: 4.8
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
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold">Provider Dashboard</h1>
                <div className="flex items-center gap-3">
                    <span className="text-gray-600">Status:</span>
                    <button className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2">
                        <span className="w-2 h-2 bg-white rounded-full"></span>
                        Online
                    </button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="card bg-green-50 border-green-200">
                    <div className="text-green-600 text-3xl mb-2">💰</div>
                    <div className="text-3xl font-bold text-green-600">Rs. {stats.earnings.toLocaleString()}</div>
                    <div className="text-gray-600">This Month Earnings</div>
                </div>
                <div className="card bg-blue-50 border-blue-200">
                    <div className="text-blue-600 text-3xl mb-2">✅</div>
                    <div className="text-3xl font-bold text-blue-600">{stats.completed}</div>
                    <div className="text-gray-600">Completed Jobs</div>
                </div>
                <div className="card bg-yellow-50 border-yellow-200">
                    <div className="text-yellow-600 text-3xl mb-2">⏳</div>
                    <div className="text-3xl font-bold text-yellow-600">{stats.pending}</div>
                    <div className="text-gray-600">Pending Requests</div>
                </div>
                <div className="card bg-purple-50 border-purple-200">
                    <div className="text-purple-600 text-3xl mb-2">⭐</div>
                    <div className="text-3xl font-bold text-purple-600">{stats.rating}</div>
                    <div className="text-gray-600">Average Rating</div>
                </div>
            </div>

            {/* Pending Requests */}
            {jobs.filter(j => j.status === 'pending').length > 0 && (
                <div className="card mb-8 bg-yellow-50 border-yellow-200">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                        <span>⏳</span>
                        Pending Requests
                    </h2>
                    <div className="space-y-4">
                        {jobs.filter(j => j.status === 'pending').map((job) => (
                            <div key={job.id} className="bg-white p-4 rounded-lg border border-yellow-200">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="font-bold text-lg">{job.customer}</h3>
                                        <p className="text-gray-600">{job.location}</p>
                                    </div>
                                    <div className="text-right">
                                        <div className="font-bold text-green-600 text-lg">Rs. {job.price.toLocaleString()}</div>
                                        <div className="text-sm text-gray-500">{job.duration}h</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                                    <span>📅 {job.date}</span>
                                    <span>🕐 {job.time}</span>
                                </div>
                                <div className="flex gap-3">
                                    <button className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700">
                                        Accept
                                    </button>
                                    <button className="flex-1 bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700">
                                        Decline
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* All Jobs */}
            <div className="card">
                <h2 className="text-2xl font-bold mb-6">All Jobs</h2>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Customer</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Date & Time</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Duration</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Earnings</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Status</th>
                                <th className="px-4 py-3 text-left text-sm font-semibold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {jobs.map((job) => (
                                <tr key={job.id} className="hover:bg-gray-50">
                                    <td className="px-4 py-4">
                                        <div className="font-semibold">{job.customer}</div>
                                        <div className="text-sm text-gray-500">{job.location}</div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="font-medium">{job.date}</div>
                                        <div className="text-sm text-gray-500">{job.time}</div>
                                    </td>
                                    <td className="px-4 py-4 text-gray-700">{job.duration}h</td>
                                    <td className="px-4 py-4 font-semibold text-green-600">Rs. {job.price.toLocaleString()}</td>
                                    <td className="px-4 py-4">
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(job.status)}`}>
                                            {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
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

            {/* Quick Stats */}
            <div className="grid md:grid-cols-2 gap-6 mt-8">
                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Monthly Earnings Trend</h3>
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">December</span>
                            <div className="flex items-center gap-2">
                                <div className="w-48 bg-gray-200 rounded-full h-3">
                                    <div className="bg-green-500 h-3 rounded-full" style={{ width: '75%' }}></div>
                                </div>
                                <span className="font-bold text-green-600">Rs. 45,000</span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">November</span>
                            <div className="flex items-center gap-2">
                                <div className="w-48 bg-gray-200 rounded-full h-3">
                                    <div className="bg-green-500 h-3 rounded-full" style={{ width: '60%' }}></div>
                                </div>
                                <span className="font-bold text-gray-600">Rs. 36,000</span>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-gray-600">October</span>
                            <div className="flex items-center gap-2">
                                <div className="w-48 bg-gray-200 rounded-full h-3">
                                    <div className="bg-green-500 h-3 rounded-full" style={{ width: '50%' }}></div>
                                </div>
                                <span className="font-bold text-gray-600">Rs. 30,000</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <h3 className="font-bold text-lg mb-4">Performance Metrics</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Completion Rate</span>
                            <span className="font-bold text-green-600">95%</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Response Time</span>
                            <span className="font-bold text-blue-600">&lt; 2 hours</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Customer Satisfaction</span>
                            <span className="font-bold text-purple-600">4.8/5.0</span>
                        </div>
                        <div className="flex justify-between items-center">
                            <span className="text-gray-600">Total Reviews</span>
                            <span className="font-bold text-indigo-600">45</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
