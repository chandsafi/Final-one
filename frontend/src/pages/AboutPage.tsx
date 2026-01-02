export default function AboutPage() {
    return (
        <div>
            {/* Hero Cover Photo */}
            <div className="relative h-96 bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center">
                <div className="absolute inset-0 bg-black opacity-20"></div>
                <div className="relative z-10 text-center text-white px-4">
                    <h1 className="text-5xl md:text-6xl font-bold mb-4">About OneClick</h1>
                    <p className="text-xl md:text-2xl opacity-90">Connecting You with Trusted Service Professionals</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 py-16">
                {/* Our Story */}
                <section className="mb-16">
                    <h2 className="text-4xl font-bold mb-6 text-indigo-600">Our Story</h2>
                    <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                        OneClick was founded in 2024 with a simple mission: to make finding reliable home service professionals as easy as clicking a button. We understand the challenges of finding trustworthy maids, cooks, drivers, tutors, and other service providers in Pakistan.
                    </p>
                    <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                        Our platform connects you directly with verified professionals in your area. Whether you need a maid for house cleaning, a cook for daily meals, a driver for transportation, or a tutor for your children's education, OneClick has you covered.
                    </p>
                </section>

                {/* Our Mission */}
                <section className="mb-16 bg-indigo-50 p-8 rounded-lg">
                    <h2 className="text-4xl font-bold mb-6 text-indigo-600">Our Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        To revolutionize the home services industry in Pakistan by providing a transparent, reliable, and easy-to-use platform that benefits both service seekers and service providers. We believe everyone deserves access to quality services at fair prices.
                    </p>
                </section>

                {/* Why Choose Us */}
                <section className="mb-16">
                    <h2 className="text-4xl font-bold mb-8 text-indigo-600">Why Choose OneClick?</h2>
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="card">
                            <div className="text-4xl mb-4">✓</div>
                            <h3 className="text-xl font-bold mb-2">Verified Professionals</h3>
                            <p className="text-gray-600">All service providers are thoroughly vetted and verified for your safety and peace of mind.</p>
                        </div>
                        <div className="card">
                            <div className="text-4xl mb-4">💰</div>
                            <h3 className="text-xl font-bold mb-2">Transparent Pricing</h3>
                            <p className="text-gray-600">Clear, upfront pricing with no hidden charges. Know exactly what you're paying for.</p>
                        </div>
                        <div className="card">
                            <div className="text-4xl mb-4">⭐</div>
                            <h3 className="text-xl font-bold mb-2">Rated & Reviewed</h3>
                            <p className="text-gray-600">Real reviews from real customers help you make informed decisions.</p>
                        </div>
                        <div className="card">
                            <div className="text-4xl mb-4">📞</div>
                            <h3 className="text-xl font-bold mb-2">Direct Contact</h3>
                            <p className="text-gray-600">Connect directly with service providers via phone for quick communication.</p>
                        </div>
                    </div>
                </section>

                {/* Our Services */}
                <section className="mb-16">
                    <h2 className="text-4xl font-bold mb-6 text-indigo-600">Our Services</h2>
                    <div className="grid md:grid-cols-3 gap-4">
                        <div className="text-center p-4">
                            <div className="text-5xl mb-2">🧹</div>
                            <h3 className="font-bold">Maid Services</h3>
                        </div>
                        <div className="text-center p-4">
                            <div className="text-5xl mb-2">👨‍🍳</div>
                            <h3 className="font-bold">Cook Services</h3>
                        </div>
                        <div className="text-center p-4">
                            <div className="text-5xl mb-2">🧽</div>
                            <h3 className="font-bold">Sweeper Services</h3>
                        </div>
                        <div className="text-center p-4">
                            <div className="text-5xl mb-2">🚗</div>
                            <h3 className="font-bold">Driver Services</h3>
                        </div>
                        <div className="text-center p-4">
                            <div className="text-5xl mb-2">📚</div>
                            <h3 className="font-bold">Tutor Services</h3>
                        </div>
                        <div className="text-center p-4">
                            <div className="text-5xl mb-2">🍔</div>
                            <h3 className="font-bold">Food Delivery</h3>
                        </div>
                    </div>
                </section>

                {/* Our Values */}
                <section className="bg-purple-50 p-8 rounded-lg">
                    <h2 className="text-4xl font-bold mb-6 text-purple-600">Our Values</h2>
                    <ul className="space-y-4 text-lg text-gray-700">
                        <li className="flex items-start">
                            <span className="text-purple-600 font-bold mr-3">•</span>
                            <span><strong>Trust:</strong> Building trust between service providers and customers through transparency and verification.</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-600 font-bold mr-3">•</span>
                            <span><strong>Quality:</strong> Ensuring high-quality service delivery through ratings and reviews.</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-600 font-bold mr-3">•</span>
                            <span><strong>Accessibility:</strong> Making professional services accessible to everyone across Pakistan.</span>
                        </li>
                        <li className="flex items-start">
                            <span className="text-purple-600 font-bold mr-3">•</span>
                            <span><strong>Empowerment:</strong> Empowering service providers with opportunities to grow their business.</span>
                        </li>
                    </ul>
                </section>
            </div>
        </div>
    );
}
