import React, { createContext, useContext, useEffect, useState, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';
import { joinTableSession } from '@/services/apis/TableSession';
import GuestLoginModal from '@/components/customerMenu/GuestLoginModal';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

/**
 * Reads guest identity from localStorage, scoped to a specific restaurant.
 * Key: guest_identity_{restaurantId}  →  { guestId, guestName }
 * This is PERMANENT — it is NEVER cleared, not even when a session closes.
 * It represents the guest as a person, not as a session participant.
 */
const IDENTITY_KEY = (restaurantId) => `guest_identity_${restaurantId}`;

const getStoredGuest = (restaurantId) => {
  try {
    const raw = localStorage.getItem(IDENTITY_KEY(restaurantId));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const saveGuest = (restaurantId, guestId, guestName) => {
  // Store permanently — no expiry, never removed on session close
  localStorage.setItem(IDENTITY_KEY(restaurantId), JSON.stringify({ guestId, guestName }));
};

export const CartProvider = ({ children, restaurantId, tableNumber }) => {
  const [cartItems, setCartItems]           = useState([]);
  const [cartId, setCartId]                 = useState(null);
  const [guestId, setGuestId]               = useState(null);   // UUID for this guest
  const [tableSessionId, setTableSessionId] = useState(null);
  const [isOrderingDisabled, setIsOrderingDisabled] = useState(false);
  const [isConnecting, setIsConnecting]     = useState(true);
  // null → still checking; false → modal visible; true → fully joined
  const [guestReady, setGuestReady]         = useState(null);

  const stompClient      = useRef(null);
  const cartSubRef       = useRef(null);
  const tableStatusRef   = useRef(null);
  const joinInProgress   = useRef(false); // Guard against double session creation

  // ─── Step 1: Check for stored guest on mount ─────────────────────────────
  useEffect(() => {
    if (!restaurantId || !tableNumber) return;

    // For takeaway there's no table, so skip guest session flow
    if (tableNumber === 'Takeaway') {
      setGuestReady(false); // will show modal but we can skip — or handle separately
      setIsConnecting(false);
      return;
    }

    const stored = getStoredGuest(restaurantId);
    if (stored?.guestId && stored?.guestName) {
      // Already have identity → auto-join session directly
      joinSession(stored.guestId, stored.guestName);
    } else {
      // No identity found → show name prompt
      setGuestReady(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [restaurantId, tableNumber]);

  // ─── Step 2: Called when user submits their name in the modal ────────────
  const handleGuestNameSubmit = async (guestName) => {
    const newGuestId = uuidv4();
    saveGuest(restaurantId, newGuestId, guestName);
    await joinSession(newGuestId, guestName);
  };

  // ─── Step 3: Hit /session/join → get cartId, then activate WebSocket ─────
  const joinSession = async (guestId, guestName) => {
    // Strict Mode guard: prevent two simultaneous join calls
    if (joinInProgress.current) return;
    joinInProgress.current = true;

    try {
      setIsConnecting(true);
      const apiResponse = await joinTableSession({
        restaurantId: Number(restaurantId),
        tableNumber,
        guestId,
        guestName,
      });

      const sessionData = apiResponse?.data; // TableSessionDto
      if (!sessionData?.cartId) {
        throw new Error('No cartId returned from session join');
      }

      setCartId(sessionData.cartId);
      setTableSessionId(sessionData.tableSessionId);
      setGuestId(guestId);   // ← store so STOMP payloads can include it
      setGuestReady(true);
    } catch (err) {
      console.error('Failed to join table session:', err);
      toast.error('Could not join table session. Please refresh and try again.');
      setIsConnecting(false);
      joinInProgress.current = false; // allow retry on error
    }
  };

  // ─── Step 4: Connect WebSocket ONLY after cartId is resolved ─────────────
  useEffect(() => {
    if (!cartId) return;

    // Tear down any previous connection first
    if (stompClient.current?.active) {
      stompClient.current.deactivate();
    }

    const socketUrl = import.meta.env.VITE_API_URL || 'http://localhost:8081';

    const client = new Client({
      webSocketFactory: () => new SockJS(`${socketUrl}/ws`),
      reconnectDelay: 5000,
      onConnect: () => {
        setIsConnecting(false);
        console.log(`[WS] Connected — subscribing to cart ${cartId}`);

        // 4a. Subscribe to shared cart updates
        cartSubRef.current = client.subscribe(`/topic/cart/${cartId}`, (message) => {
          if (!message.body) return;
          const data = JSON.parse(message.body);
          // Map backend CartResponseDto → frontend shape
          if (Array.isArray(data.items)) {
            const mapped = data.items.map((item) => ({
              id: item.menuItemId,
              cartItemId: item.cartItemId,
              name: item.name,
              price: item.price,
              quantity: item.quantity,
              totalAmount: item.totalAmount,
              guestUser: item.guestUser,   // ← who first added this item
              description: '',
            }));
            setCartItems(mapped);
          }
        });

        // 4b. Subscribe to table status events
        tableStatusRef.current = client.subscribe(
          `/topic/table/${tableNumber}/status`,
          (message) => {
            if (!message.body) return;
            if (message.body === 'TABLE_CLEARED') {
              setCartItems([]);
              setIsOrderingDisabled(false);
              toast.info('Table has been cleared by staff.');
            } else if (message.body === 'ORDER_IN_PROGRESS') {
              setIsOrderingDisabled(true);
              toast.info('Your order is being processed…');
            }
          }
        );

        // 4c. Subscribe to session close events
        if (tableSessionId) {
          client.subscribe(`/topic/session/${tableSessionId}/close`, (message) => {
            if (message.body === 'CLOSED') {
              // ✅ Do NOT touch localStorage — guest identity (name/UUID) is permanent
              // Redirect away from the menu URL completely.
              // This prevents the customer from refreshing and accidentally rejoining.
              const stored = getStoredGuest(restaurantId);
              const name = stored?.guestName ? encodeURIComponent(stored.guestName) : '';
              window.location.replace(`/session-ended?name=${name}`);
            }
          });
        }
      },
      onStompError: (frame) => {
        console.error('[WS] STOMP error:', frame.headers['message']);
      },
      onWebSocketError: (err) => {
        console.error('[WS] Connection error:', err);
      },
    });

    client.activate();
    stompClient.current = client;

    return () => {
      cartSubRef.current?.unsubscribe();
      tableStatusRef.current?.unsubscribe();
      stompClient.current?.deactivate();
    };
  }, [cartId, tableNumber, tableSessionId, restaurantId]);

  // ─── Cart Actions ─────────────────────────────────────────────────────────

  const publish = (destination, body) => {
    if (isOrderingDisabled) {
      toast.info('Please wait — order is being processed.');
      return;
    }
    // If STOMP is connected, publish immediately
    if (stompClient.current?.connected) {
      stompClient.current.publish({ destination, body: JSON.stringify(body) });
      return;
    }
    // Still connecting — retry once after a short delay instead of showing error
    if (stompClient.current?.active) {
      const retryTimer = setTimeout(() => {
        if (stompClient.current?.connected) {
          stompClient.current.publish({ destination, body: JSON.stringify(body) });
        } else {
          toast.error('Connection failed. Please refresh the page.');
        }
      }, 2000);
      return () => clearTimeout(retryTimer);
    }
    // Client not set up at all
    toast.error('Not connected. Please refresh the page.');
  };

  const addToCart = (menuItem) => {
    if (tableNumber === 'Takeaway') {
      setCartItems(prev => {
        const exists = prev.find(i => i.id === menuItem.id);
        if (exists) {
          return prev.map(i => i.id === menuItem.id ? { ...i, quantity: i.quantity + 1, totalAmount: (i.quantity + 1) * i.price } : i);
        }
        return [...prev, {
          id: menuItem.id,
          name: menuItem.name,
          price: menuItem.price,
          quantity: 1,
          totalAmount: menuItem.price,
          description: ''
        }];
      });
      return;
    }
    publish('/app/cart.add', { menuCartId: cartId, menuItemId: menuItem.id, quantity: 1, guestUserUid: guestId });
  };

  const decreaseQuantity = (menuItem) => {
    if (tableNumber === 'Takeaway') {
      setCartItems(prev => {
        const item = prev.find(i => i.id === menuItem.id);
        if (!item) return prev;
        if (item.quantity === 1) {
          return prev.filter(i => i.id !== menuItem.id);
        }
        return prev.map(i => i.id === menuItem.id ? { ...i, quantity: i.quantity - 1, totalAmount: (i.quantity - 1) * i.price } : i);
      });
      return;
    }
    const item = cartItems.find((ci) => ci.id === menuItem.id);
    if (!item?.cartItemId) return;
    publish('/app/cart.decrease', { cartId, cartItemId: item.cartItemId });
  };

  const removeFromCart = (menuItem) => {
    if (tableNumber === 'Takeaway') {
      setCartItems(prev => prev.filter(i => i.id !== menuItem.id));
      return;
    }
    const item = cartItems.find((ci) => ci.id === menuItem.id);
    if (!item?.cartItemId) return;
    publish('/app/cart.remove', { cartId, cartItemId: item.cartItemId });
  };

  const clearCart = () => {
    if (tableNumber === 'Takeaway') {
      setCartItems([]);
    }
  };

  // Send a waiter call notification to the restaurant via WebSocket
  const callWaiter = (guestName) => {
    if (!stompClient.current?.connected) {
      toast.error('Not connected. Please refresh the page.');
      return;
    }
    stompClient.current.publish({
      destination: '/app/waiter.call',
      body: JSON.stringify({
        restaurantId: Number(restaurantId),
        tableNumber,
        guestName: guestName || 'Guest',
      }),
    });
  };

  // ─── Derived values ───────────────────────────────────────────────────────
  const cartCount      = cartItems.reduce((s, i) => s + i.quantity, 0);
  const cartTotal      = cartItems.reduce((s, i) => s + i.price * i.quantity, 0);
  const getCartQuantity = (menuItemId) =>
    cartItems.find((ci) => ci.id === menuItemId)?.quantity ?? 0;

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <CartContext.Provider value={{
      cartItems,
      cartCount,
      cartTotal,
      cartId,
      tableSessionId,
      isOrderingDisabled,
      isConnecting,
      getCartQuantity,
      addToCart,
      decreaseQuantity,
      removeFromCart,
      clearCart,
      callWaiter,
    }}>
      {/* Show name prompt if guest identity not yet established */}
      {guestReady === false && tableNumber !== 'Takeaway' && (
        <GuestLoginModal onSubmit={handleGuestNameSubmit} />
      )}
      {children}
    </CartContext.Provider>
  );
};
