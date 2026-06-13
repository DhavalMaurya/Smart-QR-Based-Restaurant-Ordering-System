export default function CartFooter({ itemCount = 0, totalAmount = 0, onOrderClick, isTakeaway = false }) {
  // For takeaway, only show when there are items
  if (isTakeaway && itemCount === 0) return null;
  // For dine-in: always show so guests can see the shared cart even before adding anything
  // But only show the "Place Order" button if there are items
  if (!isTakeaway && itemCount === 0) {
    return (
      <footer className="fixed bottom-0 left-0 right-0 z-20 p-4 bg-theme-bg-light/90 backdrop-blur-md border-t border-theme-subtle-light">
        <div className="flex items-center justify-center rounded-xl bg-theme-subtle-light p-3 shadow-lg max-w-3xl mx-auto">
          <p className="text-sm text-theme-text-light/60">
            🛒 Cart is empty — add items to order together
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-20 p-4 bg-theme-bg-light/90 backdrop-blur-md border-t border-theme-subtle-light">
      <div className="flex items-center justify-between rounded-xl bg-theme-subtle-light p-3 shadow-lg max-w-3xl mx-auto">
        <div className="flex-1">
          <p className="text-sm font-medium text-theme-text-light">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in cart
          </p>
          <p className="text-lg font-bold text-theme-primary">
            ₹{totalAmount.toFixed(2)}
          </p>
        </div>
        <button 
          onClick={onOrderClick}
          className="rounded-lg bg-theme-primary px-6 py-3 font-bold text-white shadow-md hover:bg-theme-primary/90 transition-colors"
        >
          Place Order
        </button>
      </div>
    </footer>
  );
}
