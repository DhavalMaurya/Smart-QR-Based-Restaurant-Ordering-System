// components/layout/Footer.tsx
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-surface-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <Link to="/" className="text-3xl font-bold text-primary font-cursive">
              QRMenu
            </Link>
            <p className="mt-3 text-sm text-subtext-light font-sans">
              © 2025 QRMenu. All rights reserved.
            </p>
          </div>
          <div className="flex space-x-6 text-base text-subtext-light font-sans">
            <Link to="/about" className="hover:text-primary transition-colors">
              About Us
            </Link>
            <Link to="/contact" className="hover:text-primary transition-colors">
              Say Hello!
            </Link>
            <Link to="/privacy" className="hover:text-primary transition-colors">
              Privacy Stuff
            </Link>
            <Link to="/terms" className="hover:text-primary transition-colors">
              Our Rules
            </Link>
          </div>
        </div>
      </div>
    </footer>);

}