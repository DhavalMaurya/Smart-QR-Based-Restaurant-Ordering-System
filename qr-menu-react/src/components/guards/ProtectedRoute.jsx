import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { UserContext } from "@/context/User";

/**
 * ProtectedRoute
 * Blocks access to any route that requires the user to be logged in.
 * If not authenticated → redirect to /auth/login
 * While auth is still loading → show a loading spinner so we don't flash a redirect
 */
export default function ProtectedRoute() {
  const { token, isAuthLoading } = useContext(UserContext);

  if (isAuthLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background-light">
        <p className="text-subtext-light text-lg font-semibold">Loading...</p>
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
}
