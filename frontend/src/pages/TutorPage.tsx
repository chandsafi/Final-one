export default function TutorPage() {
    const providers = [
        { name: "Dr. Jennifer Smith", phone: "+92-308-9012345", rating: 5.0, reviews: 95, jobs: 250, price: 3500 },
        { name: "Prof. Daniel White", phone: "+92-309-0123456", rating: 4.9, reviews: 82, jobs: 220, price: 3500 }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="bg-purple-600 text-white rounded-lg p-8 mb-8 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h1 className="text-4xl font-bold mb-4">Tutor Service</h1>
                <p className="text-xl opacity-90">Private tutoring sessions</p>
            </div>

            <h2 className="text-3xl font-bold mb-6">Available Professionals</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {providers.map((provider, index) => (
                    <div key={index} className="card">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl font-bold text-gray-600 border-2 border-purple-100">
                                {provider.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-bold text-xl">{provider.name}</h3>
                                <div className="flex items-center text-yellow-500 text-sm">
                                    ★ {provider.rating.toFixed(1)} ({provider.reviews} reviews)
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center bg-gray-50 p-3 rounded mb-4">
                            <span className="text-gray-600">Rate</span>
                            <span className="font-bold text-purple-600">Rs. {provider.price}/hr</span>
                        </div>

                        <div className="flex justify-between items-center bg-gray-50 p-3 rounded mb-4">
                            <span className="text-gray-600">Completed Jobs</span>
                            <span className="font-bold text-purple-600">{provider.jobs}</span>
                        </div>

                        <div className="bg-green-50 p-3 rounded mb-4 border border-green-200">
                            <div className="text-sm text-gray-600 mb-1">Contact Number</div>
                            <div className="font-bold text-green-700 text-lg">{provider.phone}</div>
                        </div>

                        <a href={`tel:${provider.phone}`} className="btn-primary w-full text-center block bg-green-600 hover:bg-green-700">
                            📞 Call Now
                        </a>
                    </div>
                ))}
            </div>
        </div>
    );
}
