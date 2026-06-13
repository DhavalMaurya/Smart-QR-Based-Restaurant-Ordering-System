import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { UserContext } from '@/context/User';

export default function NotFoundPage() {
  const { user } = useContext(UserContext);

  return (
    <div className="min-h-screen bg-background-light flex flex-col items-center justify-center px-6 text-center">
      {/* Animated blobs */}
      <div className="fixed top-0 left-0 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" />
      <div className="fixed bottom-0 right-0 w-72 h-72 bg-primary rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob [animation-delay:2s]" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Big 404 */}
        <div className="select-none">
          <p className="text-[8rem] md:text-[12rem] font-black leading-none text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">
            404
          </p>
        </div>

        {/* Emoji + message */}
        <div className="flex flex-col items-center gap-3">
          <p className="text-4xl">🍽️</p>
          <h1 className="text-2xl md:text-3xl font-bold font-cursive text-text-light">
            This page isn't on the menu!
          </h1>
          <p className="text-subtext-light max-w-md text-base">
            Looks like you wandered into the kitchen. The page you're looking for doesn't exist or may have been moved.
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-4">
          <Link
            to="/"
            className="px-6 py-3 rounded-full font-bold text-white bg-primary hover:bg-primary/90 transition-all hover:scale-105 shadow-md"
          >
            🏠 Back to Home
          </Link>
          {user && (
            <Link
              to="/dashboard/orders"
              className="px-6 py-3 rounded-full font-bold border-2 border-primary text-primary hover:bg-primary/10 transition-all hover:scale-105"
            >
              🚀 Go to Dashboard
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
