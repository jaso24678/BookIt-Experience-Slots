import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const HomePage = () => {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/experiences`);
      setExperiences(response.data);
      setError(null);
    } catch (err) {
      console.error("Error fetching experiences:", err);
      setError("Failed to load experiences. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleBookNow = (experienceId) => {
    navigate(`/experience/${experienceId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600" data-testid="loading-message">Loading experiences...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-red-500 text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2" data-testid="error-title">Oops!</h2>
          <p className="text-gray-600 mb-4" data-testid="error-message">{error}</p>
          <button
            onClick={fetchExperiences}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
            data-testid="retry-button"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" data-testid="home-page">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-gray-900" data-testid="app-title">Booklt</h1>
          <p className="text-gray-600 mt-2" data-testid="app-subtitle">Discover and book amazing travel experiences</p>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-extrabold mb-4" data-testid="hero-title">
            Explore the World
          </h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto" data-testid="hero-description">
            Book unique experiences and create unforgettable memories
          </p>
        </div>
      </div>

      {/* Experiences Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8" data-testid="experiences-section-title">
          Featured Experiences
        </h2>
        
        {experiences.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg" data-testid="no-experiences-message">No experiences available at the moment.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {experiences.map((experience) => (
              <div
                key={experience.id}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
                data-testid={`experience-card-${experience.id}`}
              >
                {/* Image */}
                <div className="relative h-56 bg-gray-200">
                  <img
                    src={experience.image_url}
                    alt={experience.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828";
                    }}
                    data-testid={`experience-image-${experience.id}`}
                  />
                  {/* Rating Badge */}
                  <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                    <span className="text-yellow-400">★</span>
                    <span className="font-semibold text-gray-800" data-testid={`experience-rating-${experience.id}`}>
                      {experience.rating}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3
                    className="text-xl font-bold text-gray-900 mb-2"
                    data-testid={`experience-name-${experience.id}`}
                  >
                    {experience.name}
                  </h3>
                  <p
                    className="text-gray-600 text-sm mb-3 line-clamp-2"
                    data-testid={`experience-description-${experience.id}`}
                  >
                    {experience.short_description}
                  </p>
                  
                  {/* Location and Duration */}
                  <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <span>📍</span>
                      <span data-testid={`experience-location-${experience.id}`}>{experience.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span>⏱️</span>
                      <span data-testid={`experience-duration-${experience.id}`}>{experience.duration}</span>
                    </div>
                  </div>

                  {/* Price and Button */}
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-sm text-gray-500">From</span>
                      <p className="text-2xl font-bold text-blue-600" data-testid={`experience-price-${experience.id}`}>
                        ${experience.price}
                      </p>
                    </div>
                    <button
                      onClick={() => handleBookNow(experience.id)}
                      className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                      data-testid={`book-now-button-${experience.id}`}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
          <p data-testid="footer-text">© 2025 Booklt. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
