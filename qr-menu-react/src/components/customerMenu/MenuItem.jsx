export default function MenuItem({ item, quantity = 0, onAdd, onIncrement, onDecrement, isConnecting = false, addedBy = null }) {
  const isVeg = item.type === "veg";

  const vegIndicatorStyle = {
    border: "2px solid #4CAF50",
    width: "16px",
    height: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const vegDotStyle = {
    backgroundColor: "#4CAF50",
    width: "8px",
    height: "8px",
    borderRadius: "50%",
  };

  const nonVegIndicatorStyle = {
    border: "2px solid #f44336",
    width: "16px",
    height: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const nonVegTriangleStyle = {
    width: "0",
    height: "0",
    borderLeft: "6px solid transparent",
    borderRight: "6px solid transparent",
    borderBottom: "9px solid #f44336",
  };

  return (
    <div className="flex items-start gap-4 p-4 border-b border-theme-subtle-light last:border-0">
      <img
        alt={item.name}
        className="h-28 w-28 rounded-xl object-cover shrink-0"
        src={item.image}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          {/* Veg/Non-Veg Indicator */}
          {isVeg ? (
            <div style={vegIndicatorStyle}>
              <div style={vegDotStyle}></div>
            </div>
          ) : (
            <div style={nonVegIndicatorStyle}>
              <div style={nonVegTriangleStyle}></div>
            </div>
          )}
          <h3 className="font-bold text-lg truncate">{item.name}</h3>
        </div>
        <p className="text-sm text-theme-text-light/70 mb-2 line-clamp-2">
          {item.description}
        </p>

        {/* Who added this item — shown only when it's in the cart */}
        {quantity > 0 && addedBy && (
          <div className="flex items-center gap-1 mb-2">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '11px',
                fontWeight: '600',
                color: '#16a34a',
                backgroundColor: '#dcfce7',
                borderRadius: '999px',
                padding: '2px 8px',
              }}
            >
              {/* person icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
              </svg>
              {addedBy}
            </span>
          </div>
        )}
        <div className="flex items-center justify-between mt-auto">
          <span className="font-bold text-base">${item.price.toFixed(2)}</span>

          {quantity === 0 ? (
            <button
              onClick={() => onAdd(item)}
              disabled={isConnecting}
              className="rounded-lg bg-theme-primary/20 px-4 py-1.5 text-sm font-bold text-theme-primary hover:bg-theme-primary/30 transition-colors disabled:opacity-50 disabled:cursor-wait"
            >
              {isConnecting ? (
                <span className="flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-theme-primary animate-pulse" />
                  Wait
                </span>
              ) : 'Add'}
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onDecrement(item.id)}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-theme-primary/20 text-theme-primary font-bold text-sm hover:bg-theme-primary/30 transition-colors"
              >
                −
              </button>
              <span className="w-5 text-center font-bold text-sm">{quantity}</span>
              <button
                onClick={() => onIncrement(item.id)}
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-theme-primary text-white font-bold text-sm hover:bg-theme-primary/90 transition-colors"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
