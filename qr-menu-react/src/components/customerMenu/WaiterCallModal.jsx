import { useState } from "react";

export default function WaiterCallModal({ tableNumber, onConfirm, onClose }) {
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleConfirm = async () => {
    setIsSending(true);
    await onConfirm();
    setIsSending(false);
    setSent(true);

    // Auto-close after success
    setTimeout(() => onClose(), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-sm px-4"
      onClick={(e) => { if (e.target === e.currentTarget && !sent) onClose(); }}
    >
      <div className="w-full max-w-sm bg-theme-bg-light rounded-3xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
        {sent ? (
          /* ─── Success state ─── */
          <div className="flex flex-col items-center justify-center gap-3 px-6 py-10 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-3xl animate-bounce">
              🔔
            </div>
            <p className="font-bold text-xl text-theme-text-light">Waiter called!</p>
            <p className="text-sm text-theme-text-light/60">
              Someone will be with you at{" "}
              <span className="font-semibold">
                {tableNumber === "Takeaway" ? "your counter" : `Table ${tableNumber}`}
              </span>{" "}
              shortly.
            </p>
          </div>
        ) : (
          /* ─── Confirmation state ─── */
          <>
            {/* Icon strip */}
            <div className="w-full bg-theme-primary/10 flex items-center justify-center py-8">
              <span className="text-6xl">🛎️</span>
            </div>

            <div className="px-6 pt-5 pb-6">
              <h2 className="text-xl font-bold text-theme-text-light">Call a Waiter?</h2>
              <p className="mt-2 text-sm text-theme-text-light/60 leading-relaxed">
                A waiter will be notified to come to{" "}
                <span className="font-semibold text-theme-text-light">
                  {tableNumber === "Takeaway" ? "your counter" : `Table ${tableNumber}`}
                </span>.{" "}
                Only tap confirm if you actually need assistance.
              </p>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={onClose}
                  className="flex-1 py-3 rounded-2xl border-2 border-theme-subtle-light font-bold text-theme-text-light/70 hover:border-theme-primary/40 hover:text-theme-text-light transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={isSending}
                  className="flex-1 py-3 rounded-2xl bg-theme-primary text-white font-bold shadow-md hover:opacity-90 active:scale-95 transition-all disabled:opacity-60"
                >
                  {isSending ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Calling…
                    </span>
                  ) : (
                    "Yes, Call Waiter"
                  )}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
