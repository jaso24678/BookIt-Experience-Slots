import { useLocation, useNavigate } from "react-router-dom";

const ResultPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { success, message, booking } = location.state || {};

  // Redirect if no data
  if (success === undefined) {
    navigate("/");
    return null;
  }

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
    <div className="min-h-screen bg-gray-50" data-testid="result-page">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-2xl font-bold text-gray-900" data-testid="header-title">Booklt</h1>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 text-center">
          {success ? (
            <>
              {/* Success Icon */}
              <div className="mb-6">
                <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    data-testid="success-icon"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </div>

              {/* Success Message */}
              <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="success-title">
                Booking Confirmed!
              </h2>
              <p className="text-lg text-gray-600 mb-8" data-testid="success-message">
                {message}
              </p>

              {/* Booking Details */}
              {booking && (
                <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                  <h3 className="text-xl font-bold text-gray-900 mb-4" data-testid="booking-details-title">
                    Booking Details
                  </h3>
                  <div className="space-y-3 text-gray-700">
                    <div className="flex justify-between">
                      <span className="font-semibold">Booking ID:</span>
                      <span className="font-mono text-sm" data-testid="booking-id">{booking.id}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Experience:</span>
                      <span data-testid="booking-experience-name">{booking.experience_name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Date:</span>
                      <span data-testid="booking-date">{formatDate(booking.slot_date)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Time:</span>
                      <span data-testid="booking-time">{booking.slot_time}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Name:</span>
                      <span data-testid="booking-customer-name">{booking.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Email:</span>
                      <span data-testid="booking-customer-email">{booking.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-semibold">Phone:</span>
                      <span data-testid="booking-customer-phone">{booking.phone}</span>
                    </div>
                    {booking.promo_code && (
                      <div className="flex justify-between text-green-600">
                        <span className="font-semibold">Promo Code:</span>
                        <span data-testid="booking-promo-code">{booking.promo_code}</span>
                      </div>
                    )}
                    <div className="border-t border-gray-300 pt-3 mt-3">
                      <div className="flex justify-between">
                        <span className="font-semibold">Base Price:</span>
                        <span data-testid="booking-base-price">${booking.base_price.toFixed(2)}</span>
                      </div>
                      {booking.discount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span className="font-semibold">Discount:</span>
                          <span data-testid="booking-discount">-${booking.discount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-lg font-bold text-gray-900 mt-2">
                        <span>Total Paid:</span>
                        <span data-testid="booking-total-price">${booking.total_price.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Confirmation Email Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <p className="text-sm text-blue-800" data-testid="confirmation-email-notice">
                  📧 A confirmation email has been sent to{" "}
                  <span className="font-semibold">{booking?.email}</span>
                </p>
              </div>
            </>
          ) : (
            <>
              {/* Failure Icon */}
              <div className="mb-6">
                <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center">
                  <svg
                    className="w-12 h-12 text-red-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    data-testid="failure-icon"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </div>
              </div>

              {/* Failure Message */}
              <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="failure-title">
                Booking Failed
              </h2>
              <p className="text-lg text-gray-600 mb-8" data-testid="failure-message">
                {message || "Something went wrong. Please try again."}
              </p>
            </>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              data-testid="back-to-home-button"
            >
              Back to Home
            </button>
            {!success && (
              <button
                onClick={() => navigate(-2)}
                className="px-8 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                data-testid="try-again-button"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ResultPage;
