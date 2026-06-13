import { useState, useEffect } from 'react';
import { apiConnecter } from '@/services/axios';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8081';

// Simple timeAgo helper
const timeAgo = (date) => {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  let interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + ' days ago';
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + ' hrs ago';
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' mins ago';
  return Math.floor(seconds) + ' secs ago';
};

const STATUS_CONFIG = {
  PLACED:    { label: 'Placed',    bg: 'bg-yellow-100',  text: 'text-yellow-800', icon: '🕐' },
  PREPARING: { label: 'Preparing', bg: 'bg-blue-100',    text: 'text-blue-700',   icon: '👨‍🍳' },
  READY:     { label: 'Ready!',    bg: 'bg-green-100',   text: 'text-green-700',  icon: '✅' },
  COMPLETED: { label: 'Completed', bg: 'bg-green-50',    text: 'text-green-600',  icon: '🎉' },
  CANCELLED: { label: 'Cancelled', bg: 'bg-red-100',     text: 'text-red-700',    icon: '❌' },
};

function OrderCard({ order }) {
  const statusCfg = STATUS_CONFIG[order.status] || STATUS_CONFIG.PLACED;
  const total = Number(order.totalAmount || 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-theme-subtle-light overflow-hidden">
      {/* Card header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-theme-subtle-light bg-theme-subtle-light/50">
        <div className="flex items-center gap-2">
          <span className="font-bold text-theme-primary text-sm">#{order.orderId}</span>
          {order.customerName && (
            <span className="text-xs bg-theme-primary/10 text-theme-primary px-2 py-0.5 rounded-full font-medium">
              {order.customerName}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusCfg.bg} ${statusCfg.text}`}>
            {statusCfg.icon} {statusCfg.label}
          </span>
          <span className="text-xs text-theme-text-light/50">{timeAgo(order.createdAt)}</span>
        </div>
      </div>

      {/* Items list */}
      <div className="divide-y divide-theme-subtle-light">
        {(order.items || []).map((item) => (
          <div key={item.id} className="flex items-center justify-between px-4 py-3">
            <div className="flex-1">
              <p className="font-medium text-sm">{item.itemName}</p>
              {item.description && (
                <p className="text-xs text-theme-text-light/50 mt-0.5 italic">"{item.description}"</p>
              )}
            </div>
            <div className="flex items-center gap-4 shrink-0 ml-3">
              <span className="text-xs text-theme-text-light/60">×{item.quantity}</span>
              <span className="text-sm font-semibold text-theme-primary">₹{Number(item.totalAmount).toFixed(0)}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Card footer */}
      <div className="flex items-center justify-between px-4 py-3 bg-theme-subtle-light/30 border-t border-theme-subtle-light">
        <span className="text-sm text-theme-text-light/60">{(order.items || []).length} item(s)</span>
        <span className="font-bold text-theme-primary">₹{total.toFixed(0)}</span>
      </div>
    </div>
  );
}

export default function OrderHistoryPage({ sessionId, tableNumber, onGoBack, dynamicTheme, pastOrders = [], guestName }) {
  const [activeTab, setActiveTab] = useState('current');
  const [currentOrders, setCurrentOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!sessionId) {
      setIsLoading(false);
      return;
    }
    const fetchOrders = async () => {
      try {
        const response = await apiConnecter('GET', `${apiUrl}/orders/public/session/${sessionId}`);
        if (response?.data?.success) {
          setCurrentOrders(response.data.data || []);
        }
      } catch (err) {
        console.error('Failed to fetch session orders:', err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrders();
  }, [sessionId]);

  const currentTotal = currentOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  const pastTotal = pastOrders.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);

  const hasPastOrders = pastOrders.length > 0;

  return (
    <div style={dynamicTheme} className="min-h-screen bg-theme-bg-light font-display text-theme-text-light font-sans">

      {/* Sticky Header */}
      <header className="sticky top-0 z-10 bg-theme-bg-light/90 backdrop-blur-sm border-b border-theme-subtle-light">
        <div className="flex items-center gap-3 p-4">
          <button
            onClick={onGoBack}
            className="p-2 rounded-full hover:bg-theme-primary/10 transition-colors text-theme-text-light"
            aria-label="Go back to menu"
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h1 className="font-bold text-xl">Your Orders</h1>
            <p className="text-sm text-theme-text-light/60">
              {tableNumber === 'Takeaway' ? 'Takeaway' : `Table ${tableNumber}`}
            </p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex px-4 pb-0 gap-1">
          <button
            onClick={() => setActiveTab('current')}
            className={`flex-1 py-2.5 text-sm font-bold rounded-t-lg transition-colors ${
              activeTab === 'current'
                ? 'bg-white border-t border-l border-r border-theme-subtle-light text-theme-primary'
                : 'text-theme-text-light/50 hover:text-theme-text-light/70'
            }`}
          >
            Current Session
            {currentOrders.length > 0 && (
              <span className="ml-1.5 inline-flex items-center justify-center w-5 h-5 text-xs bg-theme-primary text-white rounded-full">
                {currentOrders.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('past')}
            className={`flex-1 py-2.5 text-sm font-bold rounded-t-lg transition-colors ${
              activeTab === 'past'
                ? 'bg-white border-t border-l border-r border-theme-subtle-light text-theme-primary'
                : 'text-theme-text-light/50 hover:text-theme-text-light/70'
            }`}
          >
            Past Orders
            {hasPastOrders && (
              <span className="ml-1.5 inline-flex items-center justify-center w-5 h-5 text-xs bg-theme-primary/20 text-theme-primary rounded-full">
                {pastOrders.length}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-6 pb-24">

        {/* ─── Current Session Tab ─── */}
        {activeTab === 'current' && (
          <>
            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-24 gap-3">
                <div className="w-8 h-8 border-4 border-theme-primary border-t-transparent rounded-full animate-spin" />
                <p className="text-theme-text-light/60 text-sm">Loading orders...</p>
              </div>
            ) : !sessionId ? (
              <div className="flex flex-col items-center justify-center py-24 text-center gap-3">
                <span className="text-5xl">🪑</span>
                <p className="font-semibold text-lg">No session yet</p>
                <p className="text-theme-text-light/60 text-sm">Join the table first to see your orders.</p>
              </div>
            ) : currentOrders.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center gap-3">
                <span className="text-5xl">🍽️</span>
                <p className="font-semibold text-lg">No orders yet</p>
                <p className="text-theme-text-light/60 text-sm">Your placed orders will appear here.</p>
                <button
                  onClick={onGoBack}
                  className="mt-4 px-6 py-2.5 rounded-full bg-theme-primary text-white font-bold shadow hover:bg-theme-primary/90 transition-colors"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-4">
                  {currentOrders.map((order) => <OrderCard key={order.orderId} order={order} />)}
                </div>

                {/* Grand total */}
                <div className="mt-6 bg-theme-primary/5 border border-theme-primary/20 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg text-theme-text-light">Session Total</p>
                    <p className="text-xs text-theme-text-light/60">{currentOrders.length} order(s) this session</p>
                  </div>
                  <p className="text-2xl font-bold text-theme-primary">₹{currentTotal.toFixed(0)}</p>
                </div>
              </>
            )}
          </>
        )}

        {/* ─── Past Orders Tab ─── */}
        {activeTab === 'past' && (
          <>
            {hasPastOrders ? (
              <>
                {/* Welcome back banner in past orders tab */}
                {guestName && (
                  <div className="mb-4 flex items-center gap-3 rounded-2xl bg-theme-primary/10 border border-theme-primary/20 px-4 py-3">
                    <span className="text-xl">🕐</span>
                    <div>
                      <p className="font-bold text-sm text-theme-text-light">Your order history, {guestName}</p>
                      <p className="text-xs text-theme-text-light/60">Showing all your previous visits to this restaurant</p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col gap-4">
                  {pastOrders.map((order) => <OrderCard key={order.orderId} order={order} />)}
                </div>

                {/* Past total */}
                <div className="mt-6 bg-theme-primary/5 border border-theme-primary/20 rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-bold text-lg text-theme-text-light">Lifetime Spent</p>
                    <p className="text-xs text-theme-text-light/60">{pastOrders.length} order(s) total</p>
                  </div>
                  <p className="text-2xl font-bold text-theme-primary">₹{pastTotal.toFixed(0)}</p>
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center gap-3">
                <span className="text-5xl">📋</span>
                <p className="font-semibold text-lg">No past orders</p>
                <p className="text-theme-text-light/60 text-sm">Once you place an order, it will appear here on your next visit.</p>
                <button
                  onClick={onGoBack}
                  className="mt-4 px-6 py-2.5 rounded-full bg-theme-primary text-white font-bold shadow hover:bg-theme-primary/90 transition-colors"
                >
                  Order Something
                </button>
              </div>
            )}
          </>
        )}

      </main>
    </div>
  );
}
