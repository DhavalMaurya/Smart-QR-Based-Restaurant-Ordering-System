
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import { UserContext } from "@/context/User";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, handleLogout } = useContext(UserContext);
  const navigate = useNavigate();

  const onLogout = () => {
    handleLogout();
    setIsMobileMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main navbar content */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="shrink-0">
            <Link
              to="/"
              className="text-3xl font-bold text-primary font-cursive"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              QRMenu
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex md:space-x-8 items-center">
            <Link to="#features" className="text-base font-medium text-subtext-light hover:text-primary transition-colors transform hover:scale-105">Goodies</Link>
            <Link to="#pricing"  className="text-base font-medium text-subtext-light hover:text-primary transition-colors transform hover:scale-105">Pricing</Link>
            <Link to="#testimonials" className="text-base font-medium text-subtext-light hover:text-primary transition-colors transform hover:scale-105">Happy Talk</Link>
            <Link to="#faq"      className="text-base font-medium text-subtext-light hover:text-primary transition-colors transform hover:scale-105">FAQs</Link>
          </nav>

          {/* Right Side Buttons */}
          <div className="flex items-center space-x-4">
            {/* Desktop buttons */}
            <div className="hidden md:flex items-center space-x-3">
              {user ? (
                <>
                  {/* Logged-in state */}
                  <div className="flex items-center gap-2 text-sm font-medium text-subtext-light">
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-sm">
                      {user.username?.charAt(0).toUpperCase()}
                    </div>
                    <span>{user.username}</span>
                  </div>
                  <Button href="/dashboard/orders" variant="primary" className="transform hover:scale-105">
                    🚀 Go to Dashboard
                  </Button>
                  <button
                    onClick={onLogout}
                    className="text-base font-medium text-subtext-light hover:text-red-500 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  {/* Logged-out state */}
                  <Link to="/auth/login" className="text-base font-medium text-subtext-light hover:text-primary transition-colors transform hover:scale-105">
                    Peek Inside
                  </Link>
                  <Button href="/auth/signup" variant="primary">
                    Get Rolling Free!
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Hamburger */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-subtext-light hover:text-primary focus:outline-none"
                aria-label="Toggle main menu"
              >
                <span className="material-symbols-outlined text-3xl">
                  {isMobileMenuOpen ? "close" : "menu"}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4" id="mobile-menu">
            <nav className="flex flex-col space-y-2">
              <Link to="#features"     className="block px-3 py-2 rounded-md text-base font-medium text-subtext-light hover:text-primary hover:bg-gray-200" onClick={() => setIsMobileMenuOpen(false)}>Goodies</Link>
              <Link to="#pricing"      className="block px-3 py-2 rounded-md text-base font-medium text-subtext-light hover:text-primary hover:bg-gray-200" onClick={() => setIsMobileMenuOpen(false)}>Pricing</Link>
              <Link to="#testimonials" className="block px-3 py-2 rounded-md text-base font-medium text-subtext-light hover:text-primary hover:bg-gray-200" onClick={() => setIsMobileMenuOpen(false)}>Happy Talk</Link>
              <Link to="#faq"          className="block px-3 py-2 rounded-md text-base font-medium text-subtext-light hover:text-primary hover:bg-gray-200" onClick={() => setIsMobileMenuOpen(false)}>FAQs</Link>

              <hr className="border-border-light my-2" />

              {user ? (
                <>
                  <Link to="/dashboard/orders" className="block px-3 py-2 rounded-md text-base font-bold text-primary hover:bg-primary/10" onClick={() => setIsMobileMenuOpen(false)}>
                    🚀 Go to Dashboard
                  </Link>
                  <button onClick={onLogout} className="text-left block px-3 py-2 rounded-md text-base font-medium text-red-500 hover:bg-red-50">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/auth/login"  className="block px-3 py-2 rounded-md text-base font-medium text-subtext-light hover:text-primary hover:bg-gray-200" onClick={() => setIsMobileMenuOpen(false)}>Peek Inside</Link>
                  <Link to="/auth/signup" className="block px-3 py-2 rounded-md text-base font-medium text-subtext-light hover:text-primary hover:bg-gray-200" onClick={() => setIsMobileMenuOpen(false)}>Get Rolling Free!</Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}