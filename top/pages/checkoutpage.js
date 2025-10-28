import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const CheckoutPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { experience, slot } = location.state || {};

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    promoCode: "",
  });

  const [promoValidation, setPromoValidation] = useState(null);
  const [validatingPromo, setValidatingPromo] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  // Redirect if no experience/slot data
  if (!experience || !slot) {
    navigate("/");
    return null;
  }

  const basePrice = experience.price;
  const discount = promoValidation?.valid ? promoValidation.discount : 0;
  const totalPrice = basePrice - discount;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[0-9+\-\s()]{10,}$/.test(formData.phone)) {
      newErrors.phone = "Please enter a valid phone number";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleValidatePromo = async () => {
    if (!formData.promoCode.trim()) {
      setPromoValidation({ valid: false, message: "Please enter a promo code" });
      return;
    }

    try {
      setValidatingPromo(true);
      const response = await axios.post(`${API}/promo/validate`, {
        code: formData.promoCode,
        amount: basePrice,
      });
      setPromoValidation(response.data);
    } catch (err) {
      console.error("Error validating promo code:", err);
      setPromoValidation({ valid: false, message: "Failed to validate promo code" });
    } finally {
      setValidatingPromo(false);
    }
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setSubmitting(true);
      const bookingData = {
        experience_id: experience.id,
        slot_id: slot.id,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        promo_code: promoValidation?.valid ? formData.promoCode : null,
        total_price: totalPrice,
      };

      const response = await axios.post(`${API}/bookings`, bookingData);
      
      // Navigate to result page with booking data
      navigate("/result", {
        state: {
          success: response.data.success,
          message: response.data.message,
          booking: response.data.booking,
        },
      });
    } catch (err) {
      console.error("Error creating booking:", err);
      navigate("/result", {
        state: {
          success: false,
          message: err.response?.data?.message || "Booking failed. Please try again.",
        },
      });
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="checkout-page">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="text-gray-600 hover:text-gray-900 font-semibold"
            data-testid="back-button"
          >
            ← Back
          </button>
          <h1 className="text-2xl font-bold text-gray-900" data-testid="header-title">Checkout</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: User Information Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6" data-testid="user-info-title">
                Your Information
              </h2>
              
              <form onSubmit={handleSubmitBooking} className="space-y-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.name ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="John Doe"
                    data-testid="name-input"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600" data-testid="name-error">{errors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.email ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="john@example.com"
                    data-testid="email-input"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-600" data-testid="email-error">{errors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      errors.phone ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="+1 234 567 8900"
                    data-testid="phone-input"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-600" data-testid="phone-error">{errors.phone}</p>
                  )}
                </div>

                {/* Promo Code */}
                <div>
                  <label htmlFor="promoCode" className="block text-sm font-semibold text-gray-700 mb-2">
                    Promo Code (Optional)
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      id="promoCode"
                      name="promoCode"
                      value={formData.promoCode}
                      onChange={handleInputChange}
                      className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter promo code"
                      data-testid="promo-code-input"
                    />
                    <button
                      type="button"
                      onClick={handleValidatePromo}
                      disabled={validatingPromo}
                      className="px-6 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-900 disabled:bg-gray-400 transition-colors"
                      data-testid="apply-promo-button"
                    >
                      {validatingPromo ? "Validating..." : "Apply"}
                    </button>
                  </div>
                  {promoValidation && (
                    <p
                      className={`mt-2 text-sm ${
                        promoValidation.valid ? "text-green-600" : "text-red-600"
                      }`}
                      data-testid="promo-validation-message"
                    >
                      {promoValidation.message}
                    </p>
                  )}
                  <p className="mt-2 text-xs text-gray-500" data-testid="promo-hint">
                    Try: SAVE10, FLAT100, WELCOME20
                  </p>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
                  data-testid="confirm-booking-button"
                >
                  {submitting ? "Processing..." : "Confirm Booking"}
                </button>
              </form>
            </div>
          </div>

          {/* Right: Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-8">
              <h3 className="text-xl font-bold text-gray-900 mb-4" data-testid="booking-summary-title">
                Booking Summary
              </h3>
              
              {/* Experience Image */}
              <div className="mb-4">
                <img
                  src={experience.image_url}
                  alt={experience.name}
                  className="w-full h-40 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1488646953014-85cb44e25828";
                  }}
                  data-testid="summary-experience-image"
                />
              </div>

              {/* Experience Details */}
              <div className="space-y-3 mb-6">
                <h4 className="font-bold text-gray-900" data-testid="summary-experience-name">
                  {experience.name}
                </h4>
                <div className="text-sm text-gray-600 space-y-2">
                  <div className="flex items-center gap-2">
                    <span>📍</span>
                    <span data-testid="summary-location">{experience.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>📅</span>
                    <span data-testid="summary-date">{formatDate(slot.date)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>⏰</span>
                    <span data-testid="summary-time">{slot.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>⏱️</span>
                    <span data-testid="summary-duration">{experience.duration}</span>
                  </div>
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-gray-200 pt-4 space-y-3">
                <div className="flex justify-between text-gray-700">
                  <span>Base Price</span>
                  <span data-testid="summary-base-price">${basePrice.toFixed(2)}</span>
                </div>
                
                {promoValidation?.valid && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({formData.promoCode})</span>
                    <span data-testid="summary-discount">-${discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="border-t border-gray-200 pt-3 flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span data-testid="summary-total-price">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CheckoutPage;
