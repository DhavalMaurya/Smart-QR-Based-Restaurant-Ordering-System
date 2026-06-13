import React, { useState } from 'react';
import Button from '@/components/ui/Button';
import { forgotPassword } from '../../services/apis/Auth';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    await forgotPassword(email);
    setLoading(false);
  };

  return (
    <>
      {/* Main container with the same background as login */}
      <div className="flex flex-col min-h-screen antialiased font-sans text-text-light bg-background-light">
        {/* Simplified Header */}
        <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-sm border-b border-border-light">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="shrink-0">
                <a
                  className="text-3xl font-bold text-primary font-cursive"
                  href="/">
                  
                  QRMenu
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content - Centered */}
        <main className="grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* No animated blobs */}
          <div className="relative z-10 w-full max-w-md">
            {/* Card component */}
            <div className="bg-surface-light rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-10 border border-border-light transition-all duration-300 ease-out">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-text-light font-cursive">
                  Forgot Password?
                </h2>
                <p className="mt-4 text-lg text-subtext-light">
                  No problem! Enter your email below and we'll send you a
                  reset link.
                </p>
              </div>

              {/* Form with logic */}
              <form className="mt-8 space-y-6" onSubmit={handleOnSubmit}>
                <div>
                  <label htmlFor="email-address" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="email-address"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                    placeholder="Your Email Address" />
                  
                </div>

                <div>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full flex justify-center text-lg">
                    {loading ? "Sending..." : "Send Reset Link"}
                  </Button>
                </div>
              </form>

              <div className="mt-6">
                <p className="text-center text-sm text-subtext-light">
                  Remembered your password?{' '}
                  <a
                    href="/auth/login"
                    className="font-bold text-primary hover:text-orange-400">
                    
                    Sign In
                  </a>
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>
  );
}