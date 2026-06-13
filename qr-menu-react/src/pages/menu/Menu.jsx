import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Header from "@/components/customerMenu/Header";
import CategoryTabs from "@/components/customerMenu/CategoryTabs";
import MenuItem from "@/components/customerMenu/MenuItem";
import CartFooter from "@/components/customerMenu/CartFooter";
import OrderConfirmationPopup from "@/components/customerMenu/OrderConfirmationPopup";
import WaiterCallModal from "@/components/customerMenu/WaiterCallModal";
import OrderHistoryPage from "./OrderHistory";
import { fetchPublicMenu, fetchPublicRestaurant, mapMenuItems, extractCategories } from "@/services/apis/CustomerMenu";
import { placeOrder, fetchPastOrders } from "../../services/apis/Order";
import { CartProvider, useCart } from "@/context/CartContext";
import { useGuestIdentity } from "@/hooks/useGuestIdentity";

export default function CustomerMenuPage() {
  const { restaurantId, tableNumber: paramTableNumber } = useParams();
  // If the route is /menu/:restaurantId/takeaway, tableNumber will be undefined from useParams.
  // We can also check if the path ends with /takeaway
  const isTakeawayRoute = window.location.pathname.endsWith('/takeaway');
  const tableNumber = isTakeawayRoute ? "Takeaway" : paramTableNumber;

  return (
    <CartProvider restaurantId={restaurantId} tableNumber={tableNumber}>
      <MenuContent restaurantId={restaurantId} tableNumber={tableNumber} />
    </CartProvider>
  );
}

function MenuContent({ restaurantId, tableNumber }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showOrderPopup, setShowOrderPopup] = useState(false);
  const [showOrderHistory, setShowOrderHistory] = useState(false);
  const [showWaiterModal, setShowWaiterModal] = useState(false);
  const [placedOrderCount, setPlacedOrderCount] = useState(0);

  // Menu data state
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState(["All"]);
  const [restaurantBranding, setRestaurantBranding] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Returning customer state
  const [pastOrders, setPastOrders] = useState([]);
  const [isReturningCustomer, setIsReturningCustomer] = useState(false);
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(true);

  const { guestId, guestName, updateGuestName } = useGuestIdentity();

  // Cart state via WebSocket Context
  const { 
    cartItems: cart, 
    cartCount, 
    cartTotal, 
    cartId, 
    tableSessionId,
    addToCart, 
    decreaseQuantity, 
    removeFromCart, 
    clearCart,
    getCartQuantity,
    isOrderingDisabled,
    isConnecting,
    callWaiter,
  } = useCart();

  // Helper — find cart item by menuItemId to surface who added it
  const getCartItem = (menuItemId) => cart.find((ci) => ci.id === menuItemId) ?? null;

  // Fetch menu and restaurant info on mount
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        const [menuResult, restaurantResult] = await Promise.all([
          fetchPublicMenu(restaurantId),
          fetchPublicRestaurant(restaurantId)
        ]);

        if (menuResult?.data) {
          const items = mapMenuItems(menuResult.data);
          setMenuItems(items);
          if (items.length > 0) {
            setCategories(extractCategories(items));
          }
        }

        if (restaurantResult?.success && restaurantResult.data) {
          setRestaurantBranding(restaurantResult.data);
        }
      } catch (error) {
        console.error("Failed to load menu data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, [restaurantId]);

  // Fetch past orders once guestId is ready
  useEffect(() => {
    if (!guestId || !restaurantId) return;
    const loadPastOrders = async () => {
      const result = await fetchPastOrders(restaurantId, guestId);
      const orders = result?.data?.data || [];
      setPastOrders(orders);
      if (orders.length > 0) {
        setIsReturningCustomer(true);
      }
    };
    loadPastOrders();
  }, [guestId, restaurantId]);

  // Apply custom branding if available
  const dynamicTheme = {};
  if (restaurantBranding?.primaryColor) {
    dynamicTheme["--theme-primary"] = restaurantBranding.primaryColor;
  }
  if (restaurantBranding?.secondaryColor) {
    dynamicTheme["--theme-subtle-light"] = restaurantBranding.secondaryColor;
  }
  if (restaurantBranding?.backgroundColor) {
    dynamicTheme["--theme-bg-light"] = restaurantBranding.backgroundColor;
  }

  // ─── Cart handlers (via WebSocket Context) ───

  const handleAddToCart = (item) => {
    addToCart(item);
  };

  const handleIncrement = (itemId) => {
    const item = menuItems.find(i => i.id === itemId);
    if (item) addToCart(item);
  };

  const handleDecrement = (itemId) => {
    const item = menuItems.find(i => i.id === itemId);
    if (item) decreaseQuantity(item);
  };

  const handleUpdateDescription = (itemId, description) => {
    // Currently, backend STOMP actions don't natively update descriptions alone.
    // Ideally, a /app/cart.updateDescription message should be implemented.
    // We leave this as a no-op or surface a toast until backend supports description updates over STOMP.
    console.warn("Description update over pure STOMP cart sync is not yet implemented on the backend.", itemId, description);
  };

  // ─── Filtering ───

  const filteredItems = menuItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (selectedCategory === "All") return true;
    if (selectedCategory === "Veg") return item.type === "veg";
    if (selectedCategory === "Non-Veg") return item.type === "non-veg";
    return item.category === selectedCategory;
  });

  const renderItems = () => {
    if (selectedCategory !== "All" && selectedCategory !== "Veg" && selectedCategory !== "Non-Veg") {
      return (
        <section className="mb-8">
          <h2 className="text-2xl font-bold mb-4 ml-4 font-cursive text-theme-text-light">{selectedCategory}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 md:gap-4 md:px-4">
            {filteredItems.map((item) => (
              <MenuItem
                key={item.id}
                item={item}
                quantity={getCartQuantity(item.id)}
                addedBy={getCartItem(item.id)?.guestUser ?? null}
                onAdd={handleAddToCart}
                onIncrement={handleIncrement}
                onDecrement={handleDecrement}
                isConnecting={isConnecting}
              />
            ))}
          </div>
        </section>
      );
    }

    const grouped = filteredItems.reduce((acc, item) => {
      acc[item.category] = acc[item.category] || [];
      acc[item.category].push(item);
      return acc;
    }, {});

    return Object.entries(grouped).map(([categoryName, items]) => (
      <section key={categoryName} className="mb-8">
        <h2 className="text-2xl font-bold mb-4 ml-4 font-cursive text-theme-text-light">{categoryName}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 md:gap-4 md:px-4">
          {items.map((item) => (
            <MenuItem
              key={item.id}
              item={item}
              quantity={getCartQuantity(item.id)}
              addedBy={getCartItem(item.id)?.guestUser ?? null}
              onAdd={handleAddToCart}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              isConnecting={isConnecting}
            />
          ))}
        </div>
      </section>
    ));
  };

  const handleConfirmOrder = async (customerName, descriptions) => {
    try {
      if (tableNumber === 'Takeaway') {
        if (!customerName || customerName.trim() === '') {
          toast.error("Please provide a name for the order");
          return;
        }
        // Save guest name for returning customer recognition
        updateGuestName(customerName);
        const takeawayItems = cart.map(item => ({
          menuItemId: item.id,
          quantity: item.quantity,
          description: descriptions?.[item.id] || item.description || ''
        }));
        await import('../../services/apis/Order').then(({ placeTakeawayOrder }) => 
          placeTakeawayOrder(restaurantId, customerName, takeawayItems, guestId)
        );
        clearCart();
      } else {
        const items = cart.map(item => ({
          cartItemId: item.cartItemId,
          description: descriptions?.[item.id] || item.description || ''
        }));
        await placeOrder(cartId, restaurantId, tableNumber, items, guestId);
      }
      
      setShowOrderPopup(false);
      setPlacedOrderCount(prev => prev + 1);
      // After placing, re-mark as returning customer
      setIsReturningCustomer(true);
      toast.success("Order confirmed! 🎉");
    } catch (error) {
      // Error is handled in placeOrder service
    }
  };

  // If order history is open, render full page instead
  if (showOrderHistory) {
    return (
      <OrderHistoryPage
        sessionId={tableSessionId}
        tableNumber={tableNumber}
        onGoBack={() => setShowOrderHistory(false)}
        dynamicTheme={dynamicTheme}
        pastOrders={pastOrders}
        guestName={guestName}
      />
    );
  }

  return (
    <div style={dynamicTheme} className="relative min-h-screen bg-theme-bg-light font-display text-theme-text-light font-sans">

      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        cartCount={cartCount}
        tableNumber={tableNumber || "Takeaway"}
        onOrderHistoryClick={() => setShowOrderHistory(true)}
        onCallWaiter={tableNumber !== 'Takeaway' ? () => setShowWaiterModal(true) : undefined}
        orderCount={placedOrderCount}
        restaurantName={restaurantBranding?.restaurantName || "Restaurant Menu"}
        bannerUrl={restaurantBranding?.bannerUrl}
        logoUrl={restaurantBranding?.logoUrl}
      />

      {/* Welcome Back Banner */}
      {isReturningCustomer && showWelcomeBanner && guestName && (
        <div className="mx-4 mt-3 flex items-center justify-between gap-3 rounded-2xl bg-theme-primary/10 border border-theme-primary/20 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl">👋</span>
            <div>
              <p className="font-bold text-theme-text-light text-sm">Welcome back, {guestName}!</p>
              <p className="text-xs text-theme-text-light/60">Ready for your usual?</p>
            </div>
          </div>
          <button
            onClick={() => setShowWelcomeBanner(false)}
            className="text-theme-text-light/40 hover:text-theme-text-light/70 transition-colors text-lg leading-none"
            aria-label="Dismiss"
          >
            ✕
          </button>
        </div>
      )}

      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="pb-32 pt-6 max-w-7xl mx-auto">
        {isLoading ? (
          <div className="text-center mt-12 text-theme-text-light/70">
            <p>Loading menu...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="text-center mt-12 text-theme-text-light/70">
            <p>No dishes found matching your criteria.</p>
          </div>
        ) : (
          renderItems()
        )}
      </main>

      <CartFooter
        itemCount={cartCount}
        totalAmount={cartTotal}
        onOrderClick={() => setShowOrderPopup(true)}
        isTakeaway={tableNumber === 'Takeaway'}
      />

      {showOrderPopup && (
        <OrderConfirmationPopup
          cartItems={cart.map(cartItem => ({
            ...cartItem,
            name: menuItems.find(m => m.id === cartItem.id)?.name || 'Unknown Item'
          }))}
          tableNumber={tableNumber || "Takeaway"}
          totalAmount={cartTotal}
          onGoBack={() => setShowOrderPopup(false)}
          onConfirm={handleConfirmOrder}
          onUpdateItemDescription={handleUpdateDescription}
        />
      )}

      {showWaiterModal && (
        <WaiterCallModal
          tableNumber={tableNumber}
          onConfirm={() => callWaiter(guestName)}
          onClose={() => setShowWaiterModal(false)}
        />
      )}
    </div>
  );
}
