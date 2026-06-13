import { useContext } from "react";
import Button from "../ui/Button";
import heroVideo from "../../assets/heroVideo1.mp4";
import { UserContext } from "@/context/User";

export default function Hero() {
  const { user } = useContext(UserContext);

  return (
    <section className="py-20 md:py-32 overflow-hidden relative">
      {/* Animated blobs */}
      <div className="absolute top-0 left-0 w-48 h-48 bg-accent rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob [animation-delay:2s]"></div>
      <div className="absolute bottom-1/4 -right-5/6 w-32 h-32 bg-secondary rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob [animation-delay:2s]"></div>
      <div className="absolute top-1/2 left-2/3 w-64 h-64 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob [animation-delay:4s]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-text-light max-w-4xl mx-auto leading-tight animate-bounce-in">
          Whip Up Digital Menus for Your Cozy Cafe in a Jiffy!
        </h1>
        <p className="font-sans mt-8 text-xl md:text-2xl text-subtext-light max-w-3xl mx-auto animate-bounce-in [animation-delay:200ms]">
          Let your customers browse, pick, and order tasty treats right from
          their table — no app fuss, just yum!
        </p>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-bounce-in [animation-delay:400ms]">
          {user ? (
            /* Logged-in owner */
            <>
              <Button href="/dashboard/orders" variant="primary" className="transform hover:scale-105">
                🚀 Go to Dashboard
              </Button>
              <p className="text-base text-subtext-light font-sans">
                Welcome back, <span className="font-bold text-primary">{user.username}</span>!
              </p>
            </>
          ) : (
            /* Not logged in */
            <>
              <Button href="/auth/signup" variant="primary" className="transform hover:scale-105">
                Get Rolling Free!
              </Button>
              <Button href="/auth/login" variant="secondary" className="transform hover:scale-105">
                Peek Inside
              </Button>
            </>
          )}
        </div>

        <p className="mt-8 text-base text-subtext-light font-sans animate-bounce-in [animation-delay:600ms]">
          Loved by charming cafes and bustling food trucks!
        </p>

        <div className="mt-16 relative flex justify-center items-center">
          <video width="1200" height={675} className="rounded-lg shadow-lg" muted autoPlay loop>
            <source src={heroVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}