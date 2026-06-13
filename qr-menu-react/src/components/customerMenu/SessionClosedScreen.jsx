/**
 * SessionClosedScreen
 * 
 * Shown when the restaurant owner closes the table session after generating the bill.
 * This is a full-screen overlay that completely replaces the menu UI, preventing
 * customers from accidentally starting a new session after paying.
 * 
 * The guest's identity (name/UUID) is preserved in localStorage so they won't
 * need to enter their name again on their next visit.
 */
export default function SessionClosedScreen({ guestName }) {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-theme-bg-light font-display text-theme-text-light px-6 text-center">
      
      {/* Animated check circle */}
      <div className="relative mb-8">
        <div className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center animate-bounce-slow">
          <svg
            className="w-14 h-14 text-green-500"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        {/* Pulsing ring */}
        <div className="absolute inset-0 rounded-full border-4 border-green-300 animate-ping opacity-30" />
      </div>

      {/* Thank you message */}
      <h1 className="text-3xl font-bold mb-2">
        Thank You{guestName ? `, ${guestName}` : ''}! 🙏
      </h1>
      <p className="text-theme-text-light/60 text-base max-w-xs leading-relaxed mb-8">
        Your table session has been closed by the restaurant. We hope you enjoyed your meal!
      </p>

      {/* Divider */}
      <div className="w-16 h-1 rounded-full bg-theme-primary/30 mb-8" />

      {/* Bill paid badge */}
      <div className="flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 text-sm font-semibold px-5 py-2.5 rounded-full mb-6">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        Bill has been settled
      </div>

      {/* Visit again message */}
      <p className="text-xs text-theme-text-light/40">
        Visit us again soon! Your preferences are saved for next time 😊
      </p>
    </div>
  );
}
