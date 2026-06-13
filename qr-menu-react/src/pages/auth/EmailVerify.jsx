import React, { useState } from "react";
import Button from "@/components/ui/Button";
import { useSearchParams, useNavigate } from "react-router-dom";
import { verifyEmail } from "../../services/apis/Auth";
import { toast } from "react-toastify";

export default function VerifyAccountPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const navigate = useNavigate();

  const [isVerify, setIsVerify] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleOnClick = async () => {
    if (!token) {
      return toast.error("Token not found");
    }
    
    setLoading(true);
    const response = await verifyEmail(token);
    setLoading(false);
    
    if (response?.success) {
      setIsVerify(true);
      setTimeout(() => {
        navigate("/auth/login");
      }, 1500); // short delay to show success toast/state before redirecting
    }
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
            <div className="bg-surface-light rounded-3xl shadow-(0_10px_30px_rgba(0,0,0,0.08)) p-10 border border-border-light transition-all duration-300 ease-out">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-text-light font-cursive">
                  Verify Your Email
                </h2>
                <p className="mt-4 text-lg text-subtext-light">
                  Click the button below to complete your account verification.
                </p>
              </div>

              {/* Simplified form/button area with no logic */}
              <div className="mt-8 space-y-6">
                <div>
                  <Button
                    type="button" // Changed to "button" since there's no form submission
                    className="group relative w-full flex justify-center text-lg"
                    onClick={handleOnClick}>
                    
                    {isVerify ? "Email verfied , Go to home " : "Verify Email"}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>);

}