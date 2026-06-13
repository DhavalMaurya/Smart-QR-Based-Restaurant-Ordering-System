export default function Header({ 
  searchTerm, 
  onSearchChange, 
  cartCount = 0, 
  tableNumber = "Takeaway", 
  onOrderHistoryClick,
  onCallWaiter,
  orderCount = 0,
  restaurantName = "QR Menu",
  bannerUrl,
  logoUrl
}) {
  return (
    <>
      {/* Banner Section (Not sticky so it scrolls away) */}
      {bannerUrl && (
        <div className="w-full h-32 md:h-48 relative">
          <img src={bannerUrl} alt="Restaurant Banner" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        </div>
      )}

      {/* Main Header Area */}
      <header className={`sticky top-0 z-10 bg-theme-bg-light/95 backdrop-blur-md p-4 ${bannerUrl ? '-mt-4 rounded-t-2xl shadow-[0_-8px_16px_rgba(0,0,0,0.1)] relative' : ''}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt="Logo" className={`rounded-full object-cover bg-white border-2 border-white shadow-sm ${bannerUrl ? 'w-16 h-16 -mt-8' : 'w-10 h-10'}`} />
            ) : (
              <div className={`rounded-full bg-theme-primary flex items-center justify-center text-white font-bold text-lg border-2 border-white shadow-sm ${bannerUrl ? 'w-16 h-16 -mt-8' : 'w-10 h-10'}`}>
                {restaurantName.charAt(0).toUpperCase()}
              </div>
            )}
            <div className={bannerUrl && logoUrl ? 'mt-1' : ''}>
              <h1 className="font-bold text-lg line-clamp-1">{restaurantName}</h1>
              <p className="text-sm text-theme-text-light/70">
                {tableNumber === "Takeaway" ? "Takeaway Order" : `Table ${tableNumber}`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Call Waiter bell — only for dine-in tables */}
            {tableNumber !== "Takeaway" && onCallWaiter && (
              <button
                onClick={onCallWaiter}
                className="relative rounded-full p-2 hover:bg-theme-primary/20 transition-colors shrink-0 group"
                title="Call a waiter"
                aria-label="Call a waiter"
              >
                {/* Bell icon */}
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" height="24" viewBox="0 0 256 256" width="24">
                  <path d="M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88a40,40,0,0,0,80,0h40a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-24-24h48A24,24,0,0,1,128,216Z"/>
                </svg>
                {/* Pulse dot */}
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-theme-primary">
                  <span className="absolute inset-0 rounded-full bg-theme-primary animate-ping opacity-75" />
                </span>
              </button>
            )}

            {/* Orders icon — navigates to Order History */}
            <button
              onClick={onOrderHistoryClick}
              className="relative rounded-full p-2 hover:bg-theme-primary/20 transition-colors shrink-0"
              title="View your orders"
            >
              <svg fill="currentColor" height="24" viewBox="0 0 256 256" width="24" xmlns="http://www.w3.org/2000/svg">
                <path d="M216,48H40a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V160H208v32a8,8,0,0,0,16,0V56A8,8,0,0,0,216,48Zm0,96H48V64H216ZM96,128a12,12,0,1,1-12-12A12,12,0,0,1,96,128Zm80,0a12,12,0,1,1-12-12A12,12,0,0,1,176,128Z"></path>
              </svg>
              {orderCount > 0 && (
                <span className="absolute top-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-theme-primary text-xs font-bold text-white">
                  {orderCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <div className="mt-4 relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <svg className="h-5 w-5 text-theme-text-light/50" fill="currentColor" height="20" viewBox="0 0 256 256" width="20" xmlns="http://www.w3.org/2000/svg">
              <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
            </svg>
          </div>
          <input
            className="w-full rounded-lg border-0 bg-theme-subtle-light py-2.5 pl-10 pr-4 text-theme-text-light placeholder:text-theme-text-light/50 focus:ring-2 focus:ring-theme-primary"
            placeholder="Search for dishes..."
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </header>
    </>
  );
}
