import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import { createRestaurant } from "../../services/apis/Restaurant";
import { UserContext } from "../../context/User";

export default function RestaurantRegistration() {
  const [restaurantName, setRestaurantName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const { setToken, fetchUserDetails } = useContext(UserContext);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (!restaurantName || !email || !address) {
      return; // Basic safeguard
    }

    setLoading(true);
    const response = await createRestaurant({ restaurantName, email, address });
    setLoading(false);

    if (response?.success) {
      // 1. The new token is already saved to localStorage inside createRestaurant().
      //    We must explicitly update the token state in context so useEffect fires
      //    reliably. Setting it to null first forces React to detect a state change.
      setToken(null);
      setToken(response.data.token);
      // 2. Also directly fetch so we don't wait on async state flushes.
      await fetchUserDetails();
      // 3. Navigate to dashboard now that user.restaurant is populated.
      navigate('/dashboard');
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      <div className="bg-surface-light rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-10 border border-border-light">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-text-light font-cursive">
            Set Up Your Restaurant
          </h2>
          <p className="mt-2 text-lg text-subtext-light">
            Please provide the required details to initialize your dashboard.
          </p>
        </div>

        <form onSubmit={handleOnSubmit} className="space-y-6">
          <div className="space-y-4">
            <div>
              <label htmlFor="restaurantName" className="block text-sm font-medium text-text-light mb-1">
                Restaurant Name
              </label>
              <input
                id="restaurantName"
                type="text"
                required
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="The Golden Spoon"
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-text-light mb-1">
                Business Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="contact@restaurant.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="address" className="block text-sm font-medium text-text-light mb-1">
                Full Address
              </label>
              <textarea
                id="address"
                required
                rows={3}
                className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
                placeholder="123 Culinary Lane, Mumbai"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          <div className="pt-4">
            <Button
              type="submit"
              className="w-full justify-center"
              disabled={loading}
            >
              {loading ? "Registering..." : "Create Restaurant"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
