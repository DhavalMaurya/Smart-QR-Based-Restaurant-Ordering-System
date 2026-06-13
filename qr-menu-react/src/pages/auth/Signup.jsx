import React, { useState } from "react";
import Button from "@/components/ui/Button";
import { signUp } from "../../services/apis/Auth";

export default function SignUpPage() {
  const [email, setEmail] = useState("");
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [isFormSubmit, setIsFormSubmit] = useState(false);

  const handleOnSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const data = {
      username: userName,
      email,
      password
    };
    
    const response = await signUp(data);
    setLoading(false);
    if (response?.success) {
      setIsFormSubmit(true);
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
                  href="#">
                  QRMenu
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-base text-(--color-subtext-light) hidden sm:inline">
                  Already have an account?
                </span>
                <Button href="/login">Sign In</Button>
              </div>
            </div>
          </div>
        </header>

        {isFormSubmit ? (
          <main className="grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="relative z-10 w-full max-w-md">
              <div className="bg-surface-light rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-10 border border-border-light transition-all duration-300 ease-out">
                <div className="text-center">
                  <h2 className="text-4xl font-bold text-text-light font-cursive">
                    Check Your Inbox!
                  </h2>
                  <p className="mt-4 text-lg text-subtext-light">
                    We&apos;ve sent a verification link to your email address. Please
                    click the link to activate your account.
                  </p>
                </div>
                <div className="mt-6">
                  <p className="text-center text-sm text-subtext-light">
                    Clicked the link?{" "}
                    <a
                      href="/login"
                      className="font-bold text-primary hover:text-orange-400">
                      Sign In
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </main>
        ) : (
          <main className="grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-72 h-72 bg-accent rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
            <div className="absolute bottom-20 right-20 w-48 h-48 bg-playful-blue rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob [animation-delay:2s]"></div>

            <div className="relative z-10 w-full max-w-md">
              <div className="bg-surface-light rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-10 border border-border-light transition-all duration-300 ease-out">
                <div className="text-center">
                  <h2 className="text-4xl font-bold text-text-light font-cursive">
                    Create Your Account
                  </h2>
                  <p className="mt-2 text-lg text-subtext-light">
                    Get started with your free account today!
                  </p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleOnSubmit}>
                  <div className="rounded-md space-y-4">
                    <div>
                      <label htmlFor="user-name" className="sr-only">
                        Username
                      </label>
                      <input
                        id="user-name"
                        name="userName"
                        type="text"
                        autoComplete="name"
                        required
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                        placeholder="Your Username"
                      />
                    </div>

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
                        placeholder="Your Email Address"
                      />
                    </div>

                    <div>
                      <label htmlFor="password" className="sr-only">
                        Password
                      </label>
                      <input
                        id="password"
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-border-light placeholder-gray-400 text-text-light focus:outline-none focus:ring-primary focus:border-primary focus:z-10 sm:text-sm"
                        placeholder="Create a Password"
                      />
                    </div>
                  </div>

                  <div className="pt-2">
                    <Button disabled={loading} type="submit" className="w-full justify-center">
                      {loading ? "Creating Account..." : "Create Account"}
                    </Button>
                  </div>
                </form>

                <div className="mt-6">
                  <p className="text-center text-sm text-subtext-light">
                    Already have an account?{" "}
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
        )}
      </div>
    </>
  );
}