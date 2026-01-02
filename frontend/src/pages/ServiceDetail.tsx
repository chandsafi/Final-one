import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { servicesAPI } from "@/api";
import { Service, ServiceProvider } from "@/types";

export default function ServiceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [service, setService] = useState<Service | null>(null);
  const [providers, setProviders] = useState<ServiceProvider[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadServiceDetails(id);
    }
  }, [id]);

  const loadServiceDetails = async (serviceId: string) => {
    try {
      const serviceResponse = await servicesAPI.getById(serviceId);
      setService(serviceResponse.data.data);

      const providersResponse = await servicesAPI.getProviders(serviceId);
      setProviders(providersResponse.data.data);
    } catch (error) {
      console.error("Failed to load service details", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading details...</div>;
  }

  if (!service) {
    return <div className="text-center py-12">Service not found</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Service Header */}
      <div className="bg-indigo-600 text-white rounded-lg p-8 mb-8 text-center">
        <div className="text-6xl mb-4">{service.icon}</div>
        <h1 className="text-4xl font-bold mb-4 capitalize">{service.name}</h1>
        <p className="text-xl opacity-90">{service.description}</p>
      </div>

      <h2 className="text-3xl font-bold mb-6">Available Professionals</h2>

      {providers.length === 0 ? (
        <div className="text-center py-8 bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-lg">
            No providers available for this service yet.
          </p>
          <p className="text-sm text-gray-400 mt-2">
            Please check back later.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {providers.map((provider) => (
            <div key={provider.id} className="card">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center text-2xl font-bold text-gray-600 border-2 border-indigo-100">
                  {/* Initials or Image */}
                  {provider.profileImage ? (
                    <img src={provider.profileImage} alt={provider.name} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    provider.name.charAt(0).toUpperCase()
                  )}
                </div>
                <div>
                  <h3 className="font-bold text-xl">{provider.name}</h3>
                  <div className="flex items-center text-yellow-500 text-sm">
                    ★ {provider.rating.toFixed(1)} ({provider.reviewCount} reviews)
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center bg-gray-50 p-3 rounded mb-4">
                <span className="text-gray-600">Rate</span>
                <span className="font-bold text-indigo-600">₹{provider.basePrice || service.basePrice}/hr</span>
              </div>

              <div className="flex justify-between items-center bg-gray-50 p-3 rounded mb-4">
                <span className="text-gray-600">Completed Jobs</span>
                <span className="font-bold text-indigo-600">{provider.totalBookings}</span>
              </div>


              {/* Phone Number Display */}
              <div className="bg-green-50 p-3 rounded mb-4 border border-green-200">
                <div className="text-sm text-gray-600 mb-1">Contact Number</div>
                <div className="font-bold text-green-700 text-lg">{provider.phone}</div>
              </div>

              <a
                href={`tel:${provider.phone}`}
                className="btn-primary w-full text-center block bg-green-600 hover:bg-green-700"
              >
                📞 Call Now
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
