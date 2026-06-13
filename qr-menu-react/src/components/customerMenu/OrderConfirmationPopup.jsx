import { useState, useEffect } from "react";

export default function OrderConfirmationPopup({ cartItems, tableNumber, totalAmount, onGoBack, onConfirm, onUpdateItemDescription }) {
  const [descriptions, setDescriptions] = useState({});

  useEffect(() => {
    const initialDesc = {};
    cartItems.forEach(item => {
      if (item.description) initialDesc[item.id] = item.description;
    });
    setDescriptions(initialDesc);
  }, [cartItems]);

  const handleDescriptionChange = (id, val) => {
    setDescriptions(prev => ({ ...prev, [id]: val }));
  };

  return (
    /* Full-screen overlay with dark backdrop */
    <div className="fixed inset-0 z-50 flex flex-col justify-end">
      {/* Dark backdrop — clicking it goes back */}
      <div
        className="absolute inset-0 bg-black/40"
        onClick={onGoBack}
      />

      {/* Bottom sheet panel */}
      <div className="relative flex flex-col rounded-t-xl bg-theme-bg-light animate-slide-up">

        {/* Drag handle indicator */}
        <div className="flex h-8 w-full items-center justify-center pt-2">
          <div className="h-1.5 w-10 rounded-full bg-theme-text-light/20" />
        </div>

        {/* Header */}
        <div className="px-6 pb-4 pt-2">
          <h2 className="text-2xl font-bold text-theme-text-light">Confirm Order</h2>
          <p className="mt-1 text-base text-theme-text-light/60">
            Review your items before sending to the kitchen.
          </p>
        </div>

        {/* Cart Items List */}
        <div className="flex flex-col gap-4 px-6">
          {cartItems.map((item) => (
            <div key={item.id} className="flex flex-col border-b border-theme-text-light/10 pb-4 last:border-0 last:pb-0">
              <div className="flex items-start justify-between">
                <div className="flex flex-col">
                  <p className="font-medium text-theme-text-light">{item.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <p className="text-sm text-theme-text-light/60">Quantity: {item.quantity}</p>
                    {item.guestUser && (
                      <span className="flex items-center gap-1 rounded-full bg-[#dcfce7] px-2 py-0.5 text-[10px] font-bold text-[#16a34a]">
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                        </svg>
                        {item.guestUser}
                      </span>
                    )}
                  </div>
                </div>
                <p className="shrink-0 font-medium text-theme-text-light">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
              <input 
                type="text" 
                value={descriptions[item.id] || ''} 
                onChange={(e) => handleDescriptionChange(item.id, e.target.value)}
                placeholder="Any special requests? (e.g. less salt, extra spicy)" 
                className="mt-2 w-full text-sm rounded-md border border-theme-text-light/20 bg-transparent px-3 py-1.5 placeholder-theme-text-light/40 focus:border-theme-primary focus:outline-none focus:ring-1 focus:ring-theme-primary transition-colors"
              />
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-6 h-px bg-theme-text-light/10" />

        {/* Summary: Table Number + Total */}
        <div className="flex flex-col gap-4 px-6">
          <div className="flex justify-between">
            <p className="text-theme-text-light/60">Table Number</p>
            <p className="font-medium text-theme-text-light">{tableNumber}</p>
          </div>
          <div className="flex justify-between">
            <p className="font-bold text-theme-text-light">Total</p>
            <p className="font-bold text-theme-text-light">${totalAmount.toFixed(2)}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-4 px-6 py-6">
          {tableNumber === 'Takeaway' && (
            <div className="flex flex-col gap-1 mb-2">
              <label htmlFor="customerName" className="text-sm font-medium text-theme-text-light">Your Name for the Order</label>
              <input 
                id="customerName"
                type="text" 
                placeholder="e.g. John Doe" 
                className="w-full text-sm rounded-md border border-theme-text-light/20 bg-transparent px-3 py-2 focus:border-theme-primary focus:outline-none focus:ring-1 focus:ring-theme-primary transition-colors"
                onChange={(e) => {
                  document.getElementById('customerNameValue').value = e.target.value;
                }}
              />
              <input type="hidden" id="customerNameValue" value="" />
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={onGoBack}
              className="flex h-12 items-center justify-center rounded-lg bg-theme-primary/20 text-theme-text-light font-bold hover:bg-theme-primary/30 transition-colors"
            >
              Go Back
            </button>
            <button
              onClick={() => {
                const nameInput = document.getElementById('customerNameValue');
                const customerName = nameInput ? nameInput.value : '';
                onConfirm(customerName, descriptions);
              }}
              className="flex h-12 items-center justify-center rounded-lg bg-theme-primary text-white font-bold hover:bg-theme-primary/90 transition-colors"
            >
              Confirm
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
