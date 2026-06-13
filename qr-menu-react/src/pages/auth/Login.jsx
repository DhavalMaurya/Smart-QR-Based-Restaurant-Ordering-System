import React, { useState, useContext } from "react";
import Button from "@/components/ui/Button";

import { useNavigate } from "react-router-dom";
import { login } from "../../services/apis/Auth";
import { UserContext } from "../../context/User";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setToken } = useContext(UserContext);
  
  const handleOnSubmit = async (e) => {
    e.preventDefault();
    if (email === "" || password === "") {
      return console.log("Missing field");
    }
    
    setLoading(true);
    const response = await login({ email, password });
    setLoading(false);
    
    if (response?.success) {
      setToken(response.data.token);
      navigate('/dashboard');
    }
  };

  return (
    <>
      <div className="flex flex-col min-h-screen antialiased font-sans text-(--color-text-light) bg-(--color-background-light)">
        <header className="sticky top-0 z-50 bg-background-light/80 backdrop-blur-sm border-b border-(--color-border-light)">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">
              <div className="shrink-0">
                <a
                  className="text-3xl font-bold text-(--color-primary) font-cursive"
                  href="#">
                  
                  QRMenu
                </a>
              </div>
              <div className="flex items-center space-x-4">
                <span className="text-base text-(--color-subtext-light) hidden sm:inline">
                  New here?
                </span>
                <Button href="#">Create Account</Button>
              </div>
            </div>
          </div>
        </header>

        <main className="grow flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-72 h-72 bg-(--color-accent) rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
          <div className="absolute bottom-20 right-20 w-48 h-48 bg-(--color-playful-blue) rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob [animation-delay:2s]"></div>

          <div className="relative z-10 w-full max-w-md">
            <div className="bg-(--color-surface-light) rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-10 border border-(--color-border-light) transition-all duration-300 ease-out">
              <div className="text-center">
                <h2 className="text-4xl font-bold text-(--color-text-light) font-cursive">
                  Welcome Back!
                </h2>
                <p className="mt-2 text-lg text-(--color-subtext-light)">
                  Let's get you signed in to your cafe.
                </p>
              </div>

              <form
                className="mt-8 space-y-6"
                action="#"
                method="POST"
                onSubmit={(e) => {
                  handleOnSubmit(e);
                }}>
                
                <input type="hidden" name="remember" value="true" />
                <div className="rounded-md -space-y-px">
                  <div>
                    <label htmlFor="email-address" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="email-address"
                      name="email"
                      type="email"
                      autoComplete="email"
                      // required
                      className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-(--color-border-light) placeholder-gray-400 text-(--color-text-light) focus:outline-none focus:ring-(--color-primary) focus:border-(--color-primary) focus:z-10 sm:text-sm"
                      placeholder="Your Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)} />
                    
                  </div>
                  <div className="pt-4">
                    <label htmlFor="password" className="sr-only">
                      Password
                    </label>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      // required
                      className="appearance-none rounded-lg relative block w-full px-4 py-3 border border-(--color-border-light) placeholder-gray-400 text-(--color-text-light) focus:outline-none focus:ring-(--color-primary) focus:border-(--color-primary) focus:z-10 sm:text-sm"
                      placeholder="Your Password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)} />
                    
                  </div>
                </div>

                <div className="flex items-center justify-end">
                  <div className="text-sm">
                    <a
                      href="#"
                      className="font-medium text-(--color-primary) hover:text-orange-400">
                      
                      Forgot your password?
                    </a>
                  </div>
                </div>

                <div>
                  {loading ?
                  <Button disabled type="submit" className="w-full">
                      loading....
                    </Button> :

                  <Button type="submit" className="w-full">
                      Sign Up
                    </Button>
                  }
                </div>
              </form> 

              <div className="mt-6">
                <p className="text-center text-sm text-(--color-subtext-light)">
                  Don't have an account?{" "}
                  <a
                    href="/auth/signup"
                    className="font-bold text-(--color-primary) hover:text-orange-400">
                    
                    Sign up for free!
                  </a>
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </>);

}