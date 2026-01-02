import { Link } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";

export default function Navbar() {
  const { user, logout } = useAuthStore();

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-indigo-600">
          OneClick
        </Link>

        <div className="flex gap-6 items-center">
          <Link to="/about" className="text-gray-700 hover:text-indigo-600 font-medium">
            About
          </Link>
          <Link to="/blog" className="text-gray-700 hover:text-indigo-600 font-medium">
            Blog
          </Link>
          <Link to="/contact" className="text-gray-700 hover:text-indigo-600 font-medium">
            Contact
          </Link>
        </div>

        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link to="/bookings" className="text-gray-700 hover:text-indigo-600">
                My Bookings
              </Link>
              <Link to="/profile" className="text-gray-700 hover:text-indigo-600">
                {user.name}
              </Link>
              <button
                onClick={logout}
                className="btn-outline"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn-primary">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
