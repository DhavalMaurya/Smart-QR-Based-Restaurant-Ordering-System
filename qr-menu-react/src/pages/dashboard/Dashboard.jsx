import { useContext, useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import Card from "@/components/ui/Card";
import StatCard from "@/components/dashboard/StatCard";
import Button from "@/components/ui/Button";
import { UserContext } from "../../context/User";
import { getDashboardStats } from "@/services/apis/Dashboard";
import { getOrderHistory } from "@/services/apis/Order";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const fmt = (n) => `₹${Number(n || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}`;
const fmtDate = (dt) =>
  dt ? new Date(dt).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }) : "—";

function timeAgo(dt) {
  if (!dt) return "";
  const secs = Math.floor((new Date() - new Date(dt)) / 1000);
  if (secs < 60) return `${secs}s ago`;
  if (secs < 3600) return `${Math.floor(secs / 60)}m ago`;
  if (secs < 86400) return `${Math.floor(secs / 3600)}h ago`;
  return `${Math.floor(secs / 86400)}d ago`;
}

const STATUS_STYLES = {
  PLACED:    "bg-amber-100 text-amber-800",
  PREPARING: "bg-blue-100 text-blue-700",
  READY:     "bg-green-100 text-green-700",
  COMPLETED: "bg-emerald-50 text-emerald-600",
  CANCELLED: "bg-red-100 text-red-700",
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const { user, isAuthLoading } = useContext(UserContext);

  // Today's stats (from existing endpoint)
  const [statsData, setStatsData] = useState({
    todaysRevenue: 0, todaysOrders: 0, pendingOrders: 0, activeTables: 0,
  });

  // All-time order history for analytics
  const [allOrders, setAllOrders] = useState([]);
  const [histLoading, setHistLoading] = useState(true);

  const restaurantId = user?.restaurant?.id;

  useEffect(() => {
    if (!restaurantId) return;

    // Load today's stats
    getDashboardStats(restaurantId)
      .then((res) => { if (res?.success) setStatsData(res.data); })
      .catch(console.error);

    // Load full history for analytics
    getOrderHistory(restaurantId).then((res) => {
      setAllOrders(res?.data?.data || []);
      setHistLoading(false);
    });
  }, [restaurantId]);

  // ─── Derived analytics ───────────────────────────────────────────────────
  const analytics = useMemo(() => {
    const completed = allOrders.filter(o => o.status === "COMPLETED");
    const totalRevenue = completed.reduce((s, o) => s + Number(o.totalAmount || 0), 0);
    const avgOrder = completed.length ? totalRevenue / completed.length : 0;
    const dineIn   = allOrders.filter(o => o.orderType !== "TAKEAWAY").length;
    const takeaway = allOrders.filter(o => o.orderType === "TAKEAWAY").length;

    // Most ordered items (all time)
    const itemCounts = {};
    for (const order of allOrders) {
      for (const item of (order.items || [])) {
        itemCounts[item.itemName] = (itemCounts[item.itemName] || 0) + item.quantity;
      }
    }
    const topItems = Object.entries(itemCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, qty]) => ({ name, qty }));
    const maxQty = topItems[0]?.qty || 1;

    // Last 5 orders (recent activity)
    const recentOrders = [...allOrders].slice(0, 5);

    // Status breakdown
    const statusCounts = {};
    for (const o of allOrders) {
      statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
    }

    return { totalRevenue, avgOrder, dineIn, takeaway, topItems, maxQty, recentOrders, statusCounts };
  }, [allOrders]);

  // ─── Guards ──────────────────────────────────────────────────────────────
  if (isAuthLoading) {
    return <div className="flex h-full items-center justify-center text-(--color-subtext-light)">Loading…</div>;
  }

  if (user && !user.restaurant) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] text-center px-4">
        <div className="bg-surface-light rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] p-12 border border-border-light max-w-lg">
          <div className="text-6xl mb-6">🏪</div>
          <h2 className="text-3xl font-bold text-text-light font-cursive mb-4">Welcome to QRMenu!</h2>
          <p className="text-lg text-subtext-light mb-8">
            Set up your restaurant profile to unlock your dashboard and start taking orders.
          </p>
          <Button href="/dashboard/register-restaurant" className="w-full justify-center text-lg py-3">
            Register Your Restaurant
          </Button>
        </div>
      </div>
    );
  }

  const r = user?.restaurant;

  return (
    <section className="space-y-8">

      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-cursive">Analytics</h1>
          <p className="mt-1 text-(--color-subtext-light)">
            Your restaurant's performance at a glance — {r?.restaurantName}
          </p>
        </div>
        <Link
          to="/dashboard/orders"
          className="inline-flex items-center gap-2 px-4 py-2 bg-(--color-primary) text-white rounded-full text-sm font-bold hover:opacity-90 transition-opacity"
        >
          🔴 View Live Orders
        </Link>
      </div>

      {/* ── Today's Stats ── */}
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-(--color-subtext-light) mb-3">Today</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Revenue",        value: fmt(statsData.todaysRevenue),  icon: "💰", iconBgColor: "rgba(255,140,66,0.15)", iconColor: "var(--color-primary)" },
            { title: "Orders",         value: statsData.todaysOrders,         icon: "🧾", iconBgColor: "rgba(168,230,207,0.5)", iconColor: "#078838" },
            { title: "Pending Orders", value: statsData.pendingOrders,        icon: "⏳", iconBgColor: "rgba(255,217,61,0.4)",  iconColor: "#8a6a00" },
            { title: "Active Tables",  value: statsData.activeTables,         icon: "🍽️",iconBgColor: "rgba(112,160,255,0.3)", iconColor: "#2b58b0" },
          ].map(s => (
            <StatCard key={s.title} title={s.title} value={String(s.value)} icon={s.icon} iconBgColor={s.iconBgColor} iconColor={s.iconColor} />
          ))}
        </div>
      </div>

      {/* ── All-time Stats Row ── */}
      {!histLoading && allOrders.length > 0 && (
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-(--color-subtext-light) mb-3">All Time</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Revenue",    value: fmt(analytics.totalRevenue),                             icon: "💵" },
              { label: "Total Orders",     value: allOrders.length,                                        icon: "📦" },
              { label: "Avg Order Value",  value: analytics.avgOrder ? fmt(analytics.avgOrder) : "—",      icon: "🧾" },
              { label: "Cancelled",        value: analytics.statusCounts["CANCELLED"] || 0,                icon: "❌" },
            ].map(s => (
              <div key={s.label} className="bg-white rounded-2xl border border-(--color-border-light) p-5 flex items-start gap-4 shadow-sm">
                <span className="text-2xl mt-0.5">{s.icon}</span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-(--color-subtext-light)">{s.label}</p>
                  <p className="text-2xl font-bold text-(--color-text-light) mt-0.5">{s.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Two-column: Top Items + Recent Orders ── */}
      {!histLoading && allOrders.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Most Ordered Items */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-xl font-bold font-cursive">🏆 Most Ordered Items</h3>
              <span className="text-xs text-(--color-subtext-light)">All time</span>
            </div>
            {analytics.topItems.length === 0 ? (
              <p className="text-sm text-(--color-subtext-light)">No item data yet.</p>
            ) : (
              <div className="space-y-4">
                {analytics.topItems.map((item, i) => (
                  <div key={item.name} className="flex items-center gap-3">
                    <span className="text-sm font-bold w-5 text-(--color-subtext-light)">{i + 1}.</span>
                    <span className="text-sm flex-1 font-medium truncate">{item.name}</span>
                    <div className="flex-1 max-w-[120px] bg-(--color-border-light) rounded-full h-2 overflow-hidden">
                      <div
                        className="h-2 rounded-full bg-(--color-primary) transition-all duration-700"
                        style={{ width: `${(item.qty / analytics.maxQty) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-(--color-primary) w-10 text-right">{item.qty}×</span>
                  </div>
                ))}
              </div>
            )}
          </Card>

          {/* Order Type Breakdown + Recent Orders */}
          <div className="flex flex-col gap-6">
            {/* Dine-in vs Takeaway */}
            <Card className="p-6">
              <h3 className="text-xl font-bold font-cursive mb-4">🍽️ Order Types</h3>
              <div className="flex gap-4">
                <div className="flex-1 text-center p-4 rounded-xl bg-(--color-background-light) border border-(--color-border-light)">
                  <p className="text-3xl font-bold text-(--color-primary)">{analytics.dineIn}</p>
                  <p className="text-sm text-(--color-subtext-light) mt-1 font-medium">Dine-in</p>
                </div>
                <div className="flex-1 text-center p-4 rounded-xl bg-blue-50 border border-blue-100">
                  <p className="text-3xl font-bold text-blue-600">{analytics.takeaway}</p>
                  <p className="text-sm text-blue-500 mt-1 font-medium">Takeaway</p>
                </div>
              </div>
            </Card>

            {/* Recent Orders */}
            <Card className="p-6 flex-1">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold font-cursive">🕐 Recent Orders</h3>
                <Link to="/dashboard/orders" className="text-xs text-(--color-primary) font-bold hover:underline">
                  View All →
                </Link>
              </div>
              <div className="space-y-3">
                {analytics.recentOrders.map(order => (
                  <div key={order.orderId} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xs font-bold text-(--color-primary) shrink-0">#{order.orderId}</span>
                      <span className="text-xs text-(--color-subtext-light) truncate">
                        {order.orderType === "TAKEAWAY" ? `🛍️ ${order.customerName || "Takeaway"}` : `Table ${order.tableNumber}`}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-xs font-bold">₹{Number(order.totalAmount || 0).toFixed(0)}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLES[order.status] || "bg-gray-100 text-gray-600"}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!histLoading && allOrders.length === 0 && (
        <Card className="p-12 text-center">
          <p className="text-4xl mb-3">📊</p>
          <p className="font-semibold text-(--color-text-light)">No data yet</p>
          <p className="text-sm text-(--color-subtext-light) mt-1">Analytics will appear once your first orders come in.</p>
        </Card>
      )}

    </section>
  );
}