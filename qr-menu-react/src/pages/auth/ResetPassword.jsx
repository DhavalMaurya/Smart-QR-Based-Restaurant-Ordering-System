import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Button from '@/components/ui/Button';
import { resetPassword } from '../../services/apis/Auth';
import { toast } from 'react-toastify';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      toast.error("Invalid or missing password reset token.");
      return;
    }
    
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setLoading(true);
    const response = await resetPassword({ token, password });
    setLoading(false);

    if (response?.success) {
      navigate('/auth/login');
    }
  };

  return (
    <>
      <div className="flex flex-col min-h-screen antialiased font-sans text-text-light bg-background-light">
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

        <main className="grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="relative z-10 w-full max-w-md">
            <div className="bg-surface-light rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-10 border border-border-light transition-all duration-300 ease-out">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-text-light font-cursive">
                  Reset Password
                </h2>
                <p className="mt-4 text-lg text-subtext-light">
                  Enter your new password below.
                </p>
              </div>

              {!token ? (
                <div className="mt-8 text-center text-red-500">
                  <p>Missing reset token. Please check your email link again.</p>
                </div>
              ) : (
                <form className="mt-8 space-y-6" onSubmit={handleOnSubmit}>
                  <div className="rounded-md space-y-4">
                    <div>
                      <label htmlFor="password" className="sr-only">
                        New Password
                      </label>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                        placeholder="New Password" />
                    </div>
                    <div>
                      <label htmlFor="confirm-password" className="sr-only">
                        Confirm Password
                      </label>
                      <input
                        id="confirm-password"
                        name="confirm-password"
                        type="password"
                        required
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                        placeholder="Confirm Password" />
                    </div>
                  </div>

                  <div>
                    <Button
                      type="submit"
                      disabled={loading}
                      className="group relative w-full flex justify-center text-lg">
                      {loading ? "Resetting..." : "Reset Password"}
                    </Button>
                  </div>
                </form>
              )}

              <div className="mt-6">
                <p className="text-center text-sm text-subtext-light">
                  <a
                    href="/auth/login"
                    className="font-bold text-primary hover:text-orange-400">
                    Back to Log In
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
