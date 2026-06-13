import { useState } from "react";

export default function GuestLoginModal({ onSubmit }) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Please enter your name to continue.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await onSubmit(trimmed);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    /* Non-dismissible full-screen overlay */
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-theme-bg-light rounded-t-2xl p-8 shadow-2xl animate-slide-up">

        {/* Icon */}
        <div className="flex justify-center mb-5">
          <div className="size-16 rounded-full bg-theme-primary/15 flex items-center justify-center">
            <span className="text-3xl">👋</span>
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-theme-text-light text-center font-cursive">
          Welcome!
        </h2>
        <p className="mt-2 text-sm text-theme-text-light/60 text-center">
          What should we call you? Your name will show on the shared table cart
          so your group can see who ordered what.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <input
            id="guest-name-input"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError("");
            }}
            placeholder="Your name (e.g. Mike)"
            maxLength={30}
            autoFocus
            className="w-full px-4 py-3 rounded-xl border border-theme-text-light/20 bg-transparent text-theme-text-light placeholder-theme-text-light/40 focus:border-theme-primary focus:ring-1 focus:ring-theme-primary focus:outline-none text-base transition-colors"
          />

          {error && (
            <p className="text-red-400 text-sm">{error}</p>
          )}

          <button
            id="guest-name-submit"
            type="submit"
            disabled={loading || !name.trim()}
            className="w-full py-3 rounded-xl bg-theme-primary text-white font-bold text-base hover:bg-theme-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {loading ? "Joining..." : "Join Table →"}
          </button>
        </form>
      </div>
    </div>
  );
}
