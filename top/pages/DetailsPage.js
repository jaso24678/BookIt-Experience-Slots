import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [experience, setExperience] = useState(null);
  const [availableDates, setAvailableDates] = useState([]);
  const [slotsByDate, setSlotsByDate] = useState({});
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchExperienceDetails();
  }, [id]);

  const fetchExperienceDetails = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/experiences/${id}`);
      setExperience(response.data.experience);
      setAvailableDates(response.data.available_dates);
      setSlotsByDate(response.data.slots_by_date);
      
      // Auto-select first available date
      if (response.data.available_dates.length > 0) {
        setSelectedDate(response.data.available_dates[0]);
      }
      setError(null);
    } catch (err) {
      console.error("Error fetching experience details:", err);
      setError("Failed to load experience details.");
    } finally {
      setLoading(false);
    }
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedSlot(null); // Reset slot selection when date changes
  };

  const handleSlotSelect = (slot) => {
    if (slot.is_available) {
      setSelectedSlot(slot);
    }
  };

  const handleProceedToCheckout = () => {
    if (selectedSlot && experience) {
      navigate("/checkout", {
        state: {
          experience,
          slot: selectedSlot,
        },
      });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600" data-testid="loading-message">Loading details...</p>
        </div>
      </div>
    );
  }

  if (error || !experience) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4" data-testid="error-message">{error || "Experience not found"}</h2>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            data-testid="back-home-button"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const slotsForSelectedDate = selectedDate ? slotsByDate[selectedDate] || [] : [];

  return (
    <div className="min-h-screen bg-gray-50" data-testid="details-page">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="text-gray-600 hover:text-gray-900 font-semibold"
            data-testid="back-button"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900" data-testid="header-title">Booklt</h1>
        </div>
      </header>

      {/* Experience Details */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Image and Title */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden mb-8">
          <div className="h-96 bg-gray-200">
            <img
              src={experience.image_url}
              alt={experience.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828";
              }}
              data-testid="experience-hero-image"
            />
          </div>
          <div className="p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2" data-testid="experience-title">
                  {experience.name}
                </h1>
                <div className="flex items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <span>📍</span>
                    <span data-testid="experience-location">{experience.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>⏱️</span>
                    <span data-testid="experience-duration">{experience.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-yellow-400 text-lg">★</span>
                    <span className="font-semibold" data-testid="experience-rating">{experience.rating}</span>
                    <span className="text-sm text-gray-500" data-testid="experience-reviews">({experience.reviews_count} reviews)</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Price per person</p>
                <p className="text-4xl font-bold text-blue-600" data-testid="experience-price">${experience.price}</p>
              </div>
            </div>
            
            <p className="text-gray-700 text-lg leading-relaxed mb-6" data-testid="experience-description">
              {experience.description}
            </p>

            {/* Highlights */}
            {experience.highlights && experience.highlights.length > 0 && (
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3" data-testid="highlights-title">Highlights</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {experience.highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-2" data-testid={`highlight-${index}`}>
                      <span className="text-green-500 mt-1">✓</span>
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* What's Included */}
            {experience.included && experience.included.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3" data-testid="included-title">What's Included</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {experience.included.map((item, index) => (
                    <li key={index} className="flex items-start gap-2" data-testid={`included-${index}`}>
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Booking Section */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6" data-testid="booking-section-title">Select Date & Time</h2>
          
          {availableDates.length === 0 ? (
            <p className="text-gray-500" data-testid="no-dates-message">No available dates at the moment.</p>
          ) : (
            <>
              {/* Date Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-800 mb-3" data-testid="select-date-title">Available Dates</h3>
                <div className="flex flex-wrap gap-3">
                  {availableDates.map((date) => {
                    const dateObj = new Date(date);
                    const formattedDate = dateObj.toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });
                    return (
                      <button
                        key={date}
                        onClick={() => handleDateSelect(date)}
                        className={`px-6 py-3 rounded-lg border-2 font-semibold transition-colors ${
                          selectedDate === date
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-gray-300 bg-white text-gray-700 hover:border-blue-400"
                        }`}
                        data-testid={`date-button-${date}`}
                      >
                        {formattedDate}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time Slot Selection */}
              {selectedDate && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-3" data-testid="select-time-title">Available Time Slots</h3>
                  {slotsForSelectedDate.length === 0 ? (
                    <p className="text-gray-500" data-testid="no-slots-message">No available time slots for this date.</p>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                      {slotsForSelectedDate.map((slot) => (
                        <button
                          key={slot.id}
                          onClick={() => handleSlotSelect(slot)}
                          disabled={!slot.is_available}
                          className={`px-4 py-3 rounded-lg border-2 font-semibold transition-colors ${
                            selectedSlot?.id === slot.id
                              ? "border-blue-600 bg-blue-600 text-white"
                              : slot.is_available
                              ? "border-gray-300 bg-white text-gray-700 hover:border-blue-400"
                              : "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed"
                          }`}
                          data-testid={`slot-button-${slot.id}`}
                        >
                          <div>{slot.time}</div>
                          <div className="text-xs mt-1">
                            {slot.is_available ? `${slot.available_slots} left` : "Sold out"}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Proceed Button */}
              <div className="flex justify-end mt-8">
                <button
                  onClick={handleProceedToCheckout}
                  disabled={!selectedSlot}
                  className={`px-8 py-3 rounded-lg font-bold text-lg transition-colors ${
                    selectedSlot
                      ? "bg-blue-600 text-white hover:bg-blue-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                  data-testid="proceed-to-checkout-button"
                >
                  Proceed to Checkout
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default DetailsPage;
