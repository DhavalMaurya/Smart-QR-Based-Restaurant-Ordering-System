import { useState, useEffect, useContext, useMemo } from 'react';
import Card from '@/components/ui/Card';
import OrderStatusSelect from '@/components/ui/OrderStatusSelect';
import { getActiveOrders, getOrderHistory } from '@/services/apis/Order';
import { UserContext } from '@/context/User';
import SockJS from 'sockjs-client';
import { Stomp } from '@stomp/stompjs';
import { toast } from 'react-toastify';

// ─── Helpers ────────────────────────────────────────────────────────────────

const fmt = (n) => `₹${Number(n || 0).toFixed(0)}`;
const fmtDate = (dt) => {
  if (!dt) return '—';
  return new Date(dt).toLocaleString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
};

const STATUS_STYLES = {
  PLACED:    'bg-amber-100 text-amber-800',
  PREPARING: 'bg-blue-100 text-blue-700',
  READY:     'bg-green-100 text-green-700',
  COMPLETED: 'bg-emerald-50 text-emerald-600',
  CANCELLED: 'bg-red-100 text-red-700',
};

const STATUS_ICONS = {
  PLACED: '🕐', PREPARING: '👨‍🍳', READY: '✅', COMPLETED: '🎉', CANCELLED: '❌',
};

const QUICK_RANGES = [
  { label: 'Today',       days: 0 },
  { label: 'Last 7 days', days: 7 },
  { label: 'Last 30 days',days: 30 },
  { label: 'All time',    days: null },
];

function toISODate(d) {
  return d.toISOString().split('T')[0];
}


// ─── Main Component ───────────────────────────────────────────────────────────

export default function OrdersPage() {
  const { user } = useContext(UserContext);
  const [activeTab, setActiveTab]     = useState('live');

  // Live orders state
  const [liveOrders, setLiveOrders]   = useState([]);
  const [liveLoading, setLiveLoading] = useState(true);

  // History state
  const [history, setHistory]         = useState([]);
  const [histLoading, setHistLoading] = useState(false);
  const [dateFrom, setDateFrom]       = useState('');
  const [dateTo, setDateTo]           = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchTerm, setSearchTerm]   = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;

  const restaurantId = user?.restaurant?.id;

  // ─── Live orders setup ──────────────────────────────────────────────────
  useEffect(() => {
    if (!restaurantId) return;

    const fetchActive = async () => {
      try {
        const res = await getActiveOrders(restaurantId);
        setLiveOrders(res.data?.data || []);
      } catch {
        toast.error('Failed to load active orders.');
      } finally {
        setLiveLoading(false);
      }
    };
    fetchActive();

    const socket = new SockJS(`${import.meta.env.VITE_API_URL || 'http://localhost:8081'}/ws`);
    const stomp  = Stomp.over(socket);
    stomp.debug  = () => {};

    stomp.connect({}, () => {
      stomp.subscribe(`/topic/restaurant/${restaurantId}/orders`, (msg) => {
        const incoming = JSON.parse(msg.body);
        setLiveOrders(prev => {
          const exists = prev.some(o => o.orderId === incoming.orderId);
          if (!exists) {
            setTimeout(() => {
              const audio = new Audio('/notification.mp3');
              audio.play().catch(() => {});
              toast.info(`New Order from ${incoming.tableNumber === 'Takeaway' ? 'Takeaway' : `Table ${incoming.tableNumber}`}!`);
            }, 0);
            return [incoming, ...prev];
          }
          return prev.map(o => o.orderId === incoming.orderId ? incoming : o);
        });
      });

      // Waiter call notification
      stomp.subscribe(`/topic/restaurant/${restaurantId}/waiter-call`, (msg) => {
        const call = JSON.parse(msg.body);
        const audio = new Audio('/notification.mp3');
        audio.play().catch(() => {});
        toast(
          <div className="flex items-center gap-3">
            <span className="text-2xl">🛎️</span>
            <div>
              <p className="font-bold text-sm">Waiter Requested!</p>
              <p className="text-xs text-gray-600">
                {call.guestName ? `${call.guestName} at ` : ''} Table {call.tableNumber} needs assistance
              </p>
            </div>
          </div>,
          { autoClose: 10000, position: 'top-right' }
        );
      });
    });

    return () => { if (stomp) stomp.disconnect(); };
  }, [restaurantId]);

  // ─── History fetch ───────────────────────────────────────────────────────
  const fetchHistory = async (from, to) => {
    if (!restaurantId) return;
    setHistLoading(true);
    const res = await getOrderHistory(restaurantId, from || undefined, to || undefined);
    setHistory(res.data?.data || []);
    setHistLoading(false);
    setCurrentPage(1);
  };

  useEffect(() => {
    if (activeTab === 'history') {
      fetchHistory(dateFrom, dateTo);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, restaurantId]);

  const applyQuickRange = (days) => {
    if (days === null) {
      setDateFrom(''); setDateTo('');
      fetchHistory('', '');
    } else {
      const to   = new Date();
      const from = new Date();
      from.setDate(from.getDate() - days);
      const f = toISODate(from);
      const t = toISODate(to);
      setDateFrom(f); setDateTo(t);
      fetchHistory(f, t);
    }
  };

  // ─── Filtered & paginated history ───────────────────────────────────────
  const filteredHistory = useMemo(() => {
    return history.filter(o => {
      const matchStatus = statusFilter === 'ALL' || o.status === statusFilter;
      const q = searchTerm.toLowerCase();
      const matchSearch = !q
        || String(o.orderId).includes(q)
        || (o.tableNumber || '').toLowerCase().includes(q)
        || (o.customerName || '').toLowerCase().includes(q)
        || (o.itemsSummary || '').toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [history, statusFilter, searchTerm]);

  const totalPages  = Math.max(1, Math.ceil(filteredHistory.length / PAGE_SIZE));
  const pagedOrders = filteredHistory.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  // ─── Guard ───────────────────────────────────────────────────────────────
  if (!user?.restaurant) {
    return <div className="p-8 text-center text-(--color-subtext-light)">Please create a restaurant profile first.</div>;
  }

  // ─── Tab styles ──────────────────────────────────────────────────────────
  const tabBtn = (tab) => `px-5 py-2.5 rounded-full text-sm font-bold transition-all ${
    activeTab === tab
      ? 'bg-(--color-primary) text-white shadow-md'
      : 'bg-(--color-background-light) text-(--color-subtext-light) hover:text-(--color-text-light)'
  }`;

  const thStyles = 'p-4 text-left text-xs font-bold uppercase tracking-wider text-(--color-subtext-light)';
  const tdStyles = 'p-4 text-sm';

  return (
    <section className="space-y-6">

      {/* Header + Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-cursive">Orders</h1>
          <p className="mt-1 text-(--color-subtext-light)">Track live orders and explore your full order history.</p>
        </div>
        <div className="flex gap-2 bg-white border border-(--color-border-light) rounded-full p-1 shadow-sm w-fit">
          <button className={tabBtn('live')}    onClick={() => setActiveTab('live')}>🔴 Live Orders</button>
          <button className={tabBtn('history')} onClick={() => setActiveTab('history')}>📋 History</button>
        </div>
      </div>

      {/* ══════════════════ LIVE TAB ══════════════════ */}
      {activeTab === 'live' && (
        <Card className="p-0 sm:p-4 overflow-hidden">
          {liveLoading ? (
            <div className="p-12 text-center text-(--color-subtext-light)">
              <div className="w-8 h-8 border-4 border-(--color-primary) border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              Loading orders…
            </div>
          ) : liveOrders.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-4xl mb-3">🍽️</p>
              <p className="font-semibold text-(--color-text-light)">No active orders</p>
              <p className="text-sm text-(--color-subtext-light) mt-1">New orders will appear here in real-time.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px]">
                <thead className="bg-gray-50 border-b border-(--color-border-light)">
                  <tr>
                    <th className={thStyles}>Order</th>
                    <th className={thStyles}>Table / Customer</th>
                    <th className={thStyles}>Items</th>
                    <th className={thStyles}>Total</th>
                    <th className={thStyles}>Time</th>
                    <th className={thStyles}>Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-(--color-border-light)">
                  {liveOrders.map(order => (
                    <tr key={order.orderId} className="hover:bg-gray-50 transition-colors">
                      <td className={`${tdStyles} font-bold text-(--color-primary)`}>#{order.orderId}</td>
                      <td className={tdStyles}>
                        {order.orderType === 'TAKEAWAY' ? (
                          <span className="flex items-center gap-1.5">
                            <span className="text-base">🛍️</span>
                            <span>{order.customerName || 'Takeaway'}</span>
                          </span>
                        ) : `Table ${order.tableNumber}`}
                      </td>
                      <td className={`${tdStyles} max-w-[220px] truncate text-(--color-subtext-light)`}>{order.itemsSummary}</td>
                      <td className={`${tdStyles} font-bold`}>{fmt(order.totalAmount)}</td>
                      <td className={`${tdStyles} text-(--color-subtext-light) text-xs`}>{fmtDate(order.createdAt)}</td>
                      <td className={tdStyles}>
                        <OrderStatusSelect
                          orderId={order.orderId}
                          currentStatus={order.status}
                          onStatusChange={(id, newStatus) =>
                            setLiveOrders(prev => prev.map(o => o.orderId === id ? { ...o, status: newStatus } : o))
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      )}

      {/* ══════════════════ HISTORY TAB ══════════════════ */}
      {activeTab === 'history' && (
        <>
          {/* Filters */}
          <Card className="p-5">
            <div className="flex flex-wrap gap-3 items-end">
              {/* Quick ranges */}
              <div className="flex gap-2 flex-wrap">
                {QUICK_RANGES.map(r => (
                  <button
                    key={r.label}
                    onClick={() => applyQuickRange(r.days)}
                    className="text-xs px-3 py-1.5 rounded-full border border-(--color-border-light) font-semibold hover:border-(--color-primary) hover:text-(--color-primary) transition-colors"
                  >
                    {r.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 items-center flex-wrap ml-auto">
                {/* Custom date range */}
                <input
                  type="date"
                  value={dateFrom}
                  max={dateTo || undefined}
                  onChange={e => setDateFrom(e.target.value)}
                  className="text-sm border border-(--color-border-light) rounded-lg px-3 py-1.5 focus:outline-none focus:border-(--color-primary)"
                />
                <span className="text-(--color-subtext-light) text-sm">to</span>
                <input
                  type="date"
                  value={dateTo}
                  min={dateFrom || undefined}
                  onChange={e => setDateTo(e.target.value)}
                  className="text-sm border border-(--color-border-light) rounded-lg px-3 py-1.5 focus:outline-none focus:border-(--color-primary)"
                />
                <button
                  onClick={() => fetchHistory(dateFrom, dateTo)}
                  className="px-4 py-1.5 bg-(--color-primary) text-white text-sm font-bold rounded-lg hover:opacity-90 transition-opacity"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Search + status filter */}
            <div className="flex flex-wrap gap-3 mt-4">
              <input
                type="text"
                placeholder="Search by order ID, table, customer, item…"
                value={searchTerm}
                onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="flex-1 min-w-[200px] text-sm border border-(--color-border-light) rounded-lg px-3 py-2 focus:outline-none focus:border-(--color-primary)"
              />
              <select
                value={statusFilter}
                onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                className="text-sm border border-(--color-border-light) rounded-lg px-3 py-2 focus:outline-none focus:border-(--color-primary) bg-white"
              >
                <option value="ALL">All Statuses</option>
                <option value="PLACED">Placed</option>
                <option value="PREPARING">Preparing</option>
                <option value="READY">Ready</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
          </Card>

          {/* Order History Table */}
          <Card className="p-0 overflow-hidden">
            {histLoading ? (
              <div className="p-12 text-center text-(--color-subtext-light)">
                <div className="w-8 h-8 border-4 border-(--color-primary) border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                Loading history…
              </div>
            ) : filteredHistory.length === 0 ? (
              <div className="p-12 text-center">
                <p className="text-4xl mb-3">📋</p>
                <p className="font-semibold text-(--color-text-light)">No orders found</p>
                <p className="text-sm text-(--color-subtext-light) mt-1">Try adjusting your date range or search term.</p>
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[760px]">
                    <thead className="bg-gray-50 border-b border-(--color-border-light)">
                      <tr>
                        <th className={thStyles}>Order</th>
                        <th className={thStyles}>Table / Customer</th>
                        <th className={thStyles}>Type</th>
                        <th className={thStyles}>Items</th>
                        <th className={thStyles}>Total</th>
                        <th className={thStyles}>Date</th>
                        <th className={thStyles}>Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-(--color-border-light)">
                      {pagedOrders.map(order => (
                        <tr key={order.orderId} className="hover:bg-gray-50 transition-colors">
                          <td className={`${tdStyles} font-bold text-(--color-primary)`}>#{order.orderId}</td>
                          <td className={tdStyles}>
                            {order.orderType === 'TAKEAWAY' ? (
                              <span className="flex items-center gap-1.5">
                                <span>🛍️</span>
                                <span>{order.customerName || 'Takeaway'}</span>
                              </span>
                            ) : `Table ${order.tableNumber}`}
                          </td>
                          <td className={tdStyles}>
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${order.orderType === 'TAKEAWAY' ? 'bg-blue-50 text-blue-700' : 'bg-orange-50 text-orange-700'}`}>
                              {order.orderType === 'TAKEAWAY' ? 'Takeaway' : 'Dine-in'}
                            </span>
                          </td>
                          <td className={`${tdStyles} max-w-[200px] truncate text-(--color-subtext-light)`}>{order.itemsSummary}</td>
                          <td className={`${tdStyles} font-bold`}>{fmt(order.totalAmount)}</td>
                          <td className={`${tdStyles} text-xs text-(--color-subtext-light) whitespace-nowrap`}>{fmtDate(order.createdAt)}</td>
                          <td className={tdStyles}>
                            <span className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full ${STATUS_STYLES[order.status] || 'bg-gray-100 text-gray-700'}`}>
                              {STATUS_ICONS[order.status]} {order.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between px-5 py-3 border-t border-(--color-border-light) bg-gray-50">
                    <p className="text-xs text-(--color-subtext-light)">
                      Showing {(currentPage - 1) * PAGE_SIZE + 1}–{Math.min(currentPage * PAGE_SIZE, filteredHistory.length)} of {filteredHistory.length} orders
                    </p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="px-3 py-1 rounded-lg border border-(--color-border-light) text-sm font-medium disabled:opacity-40 hover:border-(--color-primary) hover:text-(--color-primary) transition-colors"
                      >
                        ← Prev
                      </button>
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        const page = Math.min(Math.max(currentPage - 2 + i, 1), totalPages - Math.min(5, totalPages) + i + 1);
                        return (
                          <button
                            key={page}
                            onClick={() => setCurrentPage(page)}
                            className={`px-3 py-1 rounded-lg border text-sm font-medium transition-colors ${currentPage === page ? 'bg-(--color-primary) text-white border-(--color-primary)' : 'border-(--color-border-light) hover:border-(--color-primary) hover:text-(--color-primary)'}`}
                          >
                            {page}
                          </button>
                        );
                      })}
                      <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 rounded-lg border border-(--color-border-light) text-sm font-medium disabled:opacity-40 hover:border-(--color-primary) hover:text-(--color-primary) transition-colors"
                      >
                        Next →
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </Card>
        </>
      )}
    </section>
  );
}