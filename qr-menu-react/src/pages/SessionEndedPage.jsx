import { useEffect, useState } from 'react';

/**
 * SessionEndedPage
 *
 * Customers are redirected here when the restaurant owner closes their table session.
 * This page lives at a completely different URL (/session-ended) so refreshing
 * never tries to rejoin the menu session.
 *
 * The guest name is passed as a URL query param: /session-ended?name=Dhaval
 */
export default function SessionEndedPage() {
  const [guestName, setGuestName] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const name = params.get('name');
    if (name) setGuestName(decodeURIComponent(name));
    // Trigger entrance animation after mount
    requestAnimationFrame(() => setShow(true));
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: 'linear-gradient(135deg, #f6f8f7 0%, #e8f5ee 100%)' }}
    >
      {/* Animated card */}
      <div
        className="w-full max-w-sm"
        style={{
          opacity: show ? 1 : 0,
          transform: show ? 'translateY(0)' : 'translateY(24px)',
          transition: 'opacity 0.5s ease, transform 0.5s ease',
        }}
      >
        {/* Icon */}
        <div className="relative w-28 h-28 mx-auto mb-8">
          <div
            className="w-28 h-28 rounded-full bg-green-100 flex items-center justify-center"
            style={{ animation: 'bounceSlow 2s ease-in-out infinite' }}
          >
            <svg
              className="w-14 h-14 text-green-500"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          {/* Pulse ring */}
          <div
            className="absolute inset-0 rounded-full border-4 border-green-300 opacity-30"
            style={{ animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite' }}
          />
        </div>

        {/* Thank you heading */}
        <h1
          className="text-3xl font-bold mb-3"
          style={{ fontFamily: "'Fredoka', sans-serif", color: '#122017' }}
        >
          Thank You{guestName ? `, ${guestName}` : ''}! 🙏
        </h1>

        <p className="text-base mb-8" style={{ color: '#7f8c8d', lineHeight: 1.6 }}>
          Your table session has been closed by the restaurant.
          <br />
          We hope you enjoyed your meal!
        </p>

        {/* Bill settled badge */}
        <div
          className="inline-flex items-center gap-2 mb-8 px-5 py-2.5 rounded-full text-sm font-semibold"
          style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', color: '#15803d' }}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
            />
          </svg>
          Bill has been settled
        </div>

        {/* Divider */}
        <div className="w-16 h-1 rounded-full mx-auto mb-6" style={{ background: '#38e07b50' }} />

        <p className="text-xs" style={{ color: '#b0bec5' }}>
          Visit us again soon! Your preferences are saved for next time 😊
        </p>
      </div>

      {/* Keyframe styles */}
      <style>{`
        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-12px); }
        }
        @keyframes ping {
          75%, 100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
