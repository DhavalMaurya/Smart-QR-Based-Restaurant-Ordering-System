import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { UserContext } from "@/context/User";

/**
 * RestaurantRoute
 * Blocks access to dashboard sub-pages (Menu, Orders, QR Codes, Settings)
 * if the logged-in user has not yet registered a restaurant.
 * If no restaurant → redirect back to /dashboard (home) which shows the setup prompt.
 */
export default function RestaurantRoute() {
  const { user, isAuthLoading } = useContext(UserContext);

  if (isAuthLoading) {
    return null; // ProtectedRoute already shows a loader above this
  }

  if (!user?.restaurant) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
