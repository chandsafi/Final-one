import { Link } from "react-router-dom";

export default function HomePage() {
  const services = [
    { id: "maid", name: "Maid", description: "Professional house cleaning services", icon: "🧹", basePrice: 1500, path: "/maid" },
    { id: "cook", name: "Cook", description: "Home cooked meals preparation", icon: "👨‍🍳", basePrice: 2000, path: "/cook" },
    { id: "sweeper", name: "Sweeper", description: "Outdoor and street cleaning services", icon: "🧽", basePrice: 1200, path: "/sweeper" },
    { id: "driver", name: "Driver", description: "Personal driver services", icon: "🚗", basePrice: 2500, path: "/driver" },
    { id: "tutor", name: "Tutor", description: "Private tutoring sessions", icon: "📚", basePrice: 3500, path: "/tutor" },
    { id: "food", name: "Food Delivery", description: "Fast food delivery service", icon: "🍔", basePrice: 800, path: "/food-delivery" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Services at Your Fingertips
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Book trusted professionals for all your home service needs
          </p>
          <button className="bg-white text-indigo-600 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition">
            Get Started
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold mb-12 text-center">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              to={service.path}
              className="card hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-xl font-bold mb-2 capitalize">{service.name}</h3>
              <p className="text-gray-600 mb-4">{service.description}</p>
              <p className="text-2xl font-bold text-indigo-600">
                Rs. {service.basePrice}/hr
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Dashboards Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg my-8">
        <h2 className="text-4xl font-bold mb-4 text-center">Access Dashboards</h2>
        <p className="text-center text-gray-600 mb-12">View and manage your activities</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Link
            to="/dashboard"
            className="card hover:shadow-xl transition-all cursor-pointer bg-white border-2 border-indigo-200 hover:border-indigo-400"
          >
            <div className="text-5xl mb-4 text-center">👤</div>
            <h3 className="text-2xl font-bold mb-3 text-center text-indigo-600">Customer Dashboard</h3>
            <p className="text-gray-600 text-center mb-4">
              Track your bookings, view history, and manage appointments
            </p>
            <div className="bg-indigo-50 p-3 rounded-lg text-sm text-gray-600">
              <div className="flex justify-between mb-1">
                <span>• View bookings</span>
                <span>• Track status</span>
              </div>
              <div className="flex justify-between">
                <span>• Payment history</span>
                <span>• Quick booking</span>
              </div>
            </div>
          </Link>

          <Link
            to="/provider-dashboard"
            className="card hover:shadow-xl transition-all cursor-pointer bg-white border-2 border-green-200 hover:border-green-400"
          >
            <div className="text-5xl mb-4 text-center">👨‍💼</div>
            <h3 className="text-2xl font-bold mb-3 text-center text-green-600">Provider Dashboard</h3>
            <p className="text-gray-600 text-center mb-4">
              Manage jobs, track earnings, and view performance metrics
            </p>
            <div className="bg-green-50 p-3 rounded-lg text-sm text-gray-600">
              <div className="flex justify-between mb-1">
                <span>• Accept jobs</span>
                <span>• Track earnings</span>
              </div>
              <div className="flex justify-between">
                <span>• View ratings</span>
                <span>• Manage schedule</span>
              </div>
            </div>
          </Link>

          <Link
            to="/admin-dashboard"
            className="card hover:shadow-xl transition-all cursor-pointer bg-white border-2 border-purple-200 hover:border-purple-400"
          >
            <div className="text-5xl mb-4 text-center">⚙️</div>
            <h3 className="text-2xl font-bold mb-3 text-center text-purple-600">Admin Dashboard</h3>
            <p className="text-gray-600 text-center mb-4">
              Platform analytics, user management, and system overview
            </p>
            <div className="bg-purple-50 p-3 rounded-lg text-sm text-gray-600">
              <div className="flex justify-between mb-1">
                <span>• Platform stats</span>
                <span>• User management</span>
              </div>
              <div className="flex justify-between">
                <span>• Analytics</span>
                <span>• Verifications</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold mb-12 text-center">Why Choose OneClick?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card">
              <h3 className="text-xl font-bold mb-2">✓ Verified Professionals</h3>
              <p className="text-gray-600">
                All our service providers are verified and vetted for quality and trust
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-2">⚡ Instant Booking</h3>
              <p className="text-gray-600">
                Book services instantly with our easy-to-use platform
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-2">💰 Best Prices</h3>
              <p className="text-gray-600">
                Competitive pricing with no hidden charges
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
