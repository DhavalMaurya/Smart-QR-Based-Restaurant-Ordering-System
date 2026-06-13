import { useState, useEffect, useContext, useCallback } from 'react';
import Card from '@/components/ui/Card';
import { getActiveSessions, generateBill, closeSession } from '@/services/apis/TableSession';
import { UserContext } from '@/context/User';
import { toast } from 'react-toastify';
import Button from '@/components/ui/Button';

// ─── Constants ────────────────────────────────────────────────────────────────
const IDLE_THRESHOLD_MINS = 30; // Alert if no orders within this many minutes

// ─── Time helpers ─────────────────────────────────────────────────────────────
function minutesSince(isoDate) {
  if (!isoDate) return null;
  return Math.floor((Date.now() - new Date(isoDate).getTime()) / 60000);
}

function formatDuration(isoDate) {
  if (!isoDate) return '—';
  const mins = minutesSince(isoDate);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m ago` : `${h}h ago`;
}

function formatTime(isoDate) {
  if (!isoDate) return '—';
  return new Date(isoDate).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
}

function sessionDuration(isoDate) {
  if (!isoDate) return '—';
  const mins = minutesSince(isoDate);
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

// ─── Idle status ─────────────────────────────────────────────────────────────
function getIdleStatus(session) {
  const orderCount = session.orderCount ?? 0;

  // Never ordered — use session start time
  if (orderCount === 0) {
    const minsSeated = minutesSince(session.createdAt);
    if (minsSeated >= IDLE_THRESHOLD_MINS) return 'idle-noorder';
    return 'seated'; // Recently seated, no orders yet
  }

  // Has ordered — check last order time
  const minsIdle = minutesSince(session.lastOrderAt);
  if (minsIdle >= IDLE_THRESHOLD_MINS) return 'idle-since-order';
  return 'active';
}

const STATUS_CONFIG = {
  'active':          { label: 'Active',       dot: 'bg-green-500',  badge: 'bg-green-100 text-green-700',  icon: '🟢' },
  'seated':          { label: 'Just Seated',  dot: 'bg-blue-400',   badge: 'bg-blue-50 text-blue-600',     icon: '🪑' },
  'idle-noorder':    { label: '⚠️ No Orders',  dot: 'bg-red-500 animate-pulse',  badge: 'bg-red-100 text-red-700',   icon: '⚠️' },
  'idle-since-order':{ label: '⏰ Idle',       dot: 'bg-amber-500 animate-pulse', badge: 'bg-amber-100 text-amber-700', icon: '⏰' },
};

// ─── Table Card ───────────────────────────────────────────────────────────────
function TableCard({ session, onGenerateBill, now }) {
  const status = getIdleStatus(session);
  const cfg    = STATUS_CONFIG[status];
  const guests = session.guestUsers?.map(g => g.displayName).filter(Boolean) || [];
  const isIdle = status === 'idle-noorder' || status === 'idle-since-order';

  return (
    <div className={`relative flex flex-col rounded-2xl border-2 shadow-sm transition-all ${
      isIdle
        ? 'border-red-200 bg-red-50/40'
        : 'border-(--color-border-light) bg-white hover:shadow-md'
    }`}>
      {/* Idle banner */}
      {isIdle && (
        <div className={`rounded-t-2xl px-4 py-2 flex items-center gap-2 text-xs font-bold ${
          status === 'idle-noorder' ? 'bg-red-500 text-white' : 'bg-amber-400 text-amber-900'
        }`}>
          <span className="animate-bounce">🔔</span>
          {status === 'idle-noorder'
            ? `No orders for ${minutesSince(session.createdAt)} min — needs attention!`
            : `No new orders for ${minutesSince(session.lastOrderAt)} min`}
        </div>
      )}

      <div className="p-5 flex flex-col gap-4 flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-2xl font-bold">Table {session.tableNumber}</h3>
            <p className="text-xs text-(--color-subtext-light) mt-0.5">
              Session started at {formatTime(session.createdAt)}
            </p>
          </div>
          <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${cfg.badge}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {cfg.label}
          </span>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          <div className="text-center p-3 rounded-xl bg-(--color-background-light)">
            <p className="text-xl font-bold text-(--color-primary)">{session.orderCount ?? 0}</p>
            <p className="text-[10px] font-bold uppercase tracking-wide text-(--color-subtext-light) mt-0.5">Orders</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-(--color-background-light)">
            <p className="text-xl font-bold text-(--color-primary)">₹{Number(session.totalBill ?? 0).toFixed(0)}</p>
            <p className="text-[10px] font-bold uppercase tracking-wide text-(--color-subtext-light) mt-0.5">Bill</p>
          </div>
          <div className="text-center p-3 rounded-xl bg-(--color-background-light)">
            <p className="text-xl font-bold text-(--color-text-light)">{sessionDuration(session.createdAt)}</p>
            <p className="text-[10px] font-bold uppercase tracking-wide text-(--color-subtext-light) mt-0.5">Seated</p>
          </div>
        </div>

        {/* Guest list */}
        <div className="flex flex-wrap gap-1.5">
          {guests.length > 0 ? guests.map((g, i) => (
            <span key={i} className="flex items-center gap-1.5 text-xs bg-white border border-(--color-border-light) rounded-full px-2.5 py-1 font-medium">
              <span className="w-5 h-5 rounded-full bg-(--color-primary) text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                {g.charAt(0).toUpperCase()}
              </span>
              {g}
            </span>
          )) : (
            <span className="text-xs text-(--color-subtext-light) italic">No guests recorded</span>
          )}
        </div>

        {/* Last order time */}
        <div className="flex items-center justify-between text-xs text-(--color-subtext-light) border-t border-(--color-border-light) pt-3">
          <span>Last order:</span>
          <span className={`font-semibold ${isIdle ? 'text-red-500' : 'text-(--color-text-light)'}`}>
            {session.lastOrderAt ? formatDuration(session.lastOrderAt) : 'No orders yet'}
          </span>
        </div>

        {/* Action */}
        <Button
          onClick={() => onGenerateBill(session.tableSessionId)}
          className="w-full justify-center mt-auto"
        >
          🧾 Generate Bill
        </Button>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function TablesPage() {
  const { user } = useContext(UserContext);
  const [sessions, setSessions]               = useState([]);
  const [isLoading, setIsLoading]             = useState(true);
  const [now, setNow]                         = useState(Date.now());
  const [filterIdle, setFilterIdle]           = useState(false);

  // Bill modal state
  const [selectedSessionId, setSelectedSessionId] = useState(null);
  const [billData, setBillData]               = useState(null);
  const [isBillLoading, setIsBillLoading]     = useState(false);

  // Refresh clock every minute so idle times update live
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(t);
  }, []);

  const fetchSessions = useCallback(async () => {
    if (!user?.restaurant?.id) return;
    try {
      const response = await getActiveSessions(user.restaurant.id);
      setSessions(response.data || []);
    } catch {
      toast.error('Failed to load active tables.');
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => { fetchSessions(); }, [fetchSessions]);

  // Auto-refresh every 2 minutes
  useEffect(() => {
    const t = setInterval(fetchSessions, 120000);
    return () => clearInterval(t);
  }, [fetchSessions]);

  const handleGenerateBill = async (sessionId) => {
    setSelectedSessionId(sessionId);
    setIsBillLoading(true);
    setBillData(null);
    try {
      const response = await generateBill(sessionId);
      setBillData(response.data);
    } catch {
      toast.error('Failed to generate bill.');
      setSelectedSessionId(null);
    } finally {
      setIsBillLoading(false);
    }
  };

  const handleCloseSession = async () => {
    if (!selectedSessionId) return;
    try {
      await closeSession(selectedSessionId);
      toast.success('Table session closed successfully.');
      setSelectedSessionId(null);
      setBillData(null);
      fetchSessions();
    } catch {
      toast.error('Failed to close session.');
    }
  };

  if (!user?.restaurant) {
    return <div className="p-8 text-center text-(--color-subtext-light)">Please create a restaurant profile first.</div>;
  }

  // Compute idle counts for summary banner
  const idleCount = sessions.filter(s => {
    const st = getIdleStatus(s);
    return st === 'idle-noorder' || st === 'idle-since-order';
  }).length;

  const displayed = filterIdle
    ? sessions.filter(s => { const st = getIdleStatus(s); return st === 'idle-noorder' || st === 'idle-since-order'; })
    : sessions;

  return (
    <section className="space-y-6 relative">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold font-cursive">Active Tables</h1>
          <p className="mt-1 text-(--color-subtext-light)">
            {sessions.length} table{sessions.length !== 1 ? 's' : ''} occupied
            {idleCount > 0 && <span className="ml-2 text-red-500 font-semibold">· {idleCount} need attention</span>}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {idleCount > 0 && (
            <button
              onClick={() => setFilterIdle(f => !f)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border-2 transition-colors ${
                filterIdle
                  ? 'bg-red-500 text-white border-red-500'
                  : 'border-red-300 text-red-600 hover:bg-red-50'
              }`}
            >
              ⚠️ {filterIdle ? `Showing ${idleCount} idle` : `${idleCount} Need Attention`}
            </button>
          )}
          <button
            onClick={fetchSessions}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border border-(--color-border-light) hover:border-(--color-primary) hover:text-(--color-primary) transition-colors"
          >
            🔄 Refresh
          </button>
        </div>
      </div>

      {/* Idle alert strip */}
      {idleCount > 0 && (
        <div className="flex items-start gap-3 bg-red-50 border-2 border-red-200 rounded-2xl px-5 py-4">
          <span className="text-2xl mt-0.5 shrink-0">🔔</span>
          <div>
            <p className="font-bold text-red-700">
              {idleCount} table{idleCount > 1 ? 's' : ''} need{idleCount === 1 ? 's' : ''} your attention
            </p>
            <p className="text-sm text-red-600 mt-0.5">
              These tables haven't placed any new orders in over {IDLE_THRESHOLD_MINS} minutes.
              Consider checking on them.
            </p>
          </div>
        </div>
      )}

      {/* Tables Grid */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-10 h-10 border-4 border-(--color-primary) border-t-transparent rounded-full animate-spin" />
          <p className="text-(--color-subtext-light)">Loading tables…</p>
        </div>
      ) : sessions.length === 0 ? (
        <Card className="p-16 text-center">
          <p className="text-5xl mb-4">🍽️</p>
          <p className="text-xl font-bold text-(--color-text-light)">No active tables</p>
          <p className="text-sm text-(--color-subtext-light) mt-2">Tables will appear here when customers scan QR codes.</p>
        </Card>
      ) : displayed.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-4xl mb-3">✅</p>
          <p className="font-semibold text-(--color-text-light)">No idle tables!</p>
          <p className="text-sm text-(--color-subtext-light) mt-1">All tables are actively ordering.</p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {displayed.map(session => (
            <TableCard
              key={session.tableSessionId}
              session={session}
              onGenerateBill={handleGenerateBill}
              now={now}
            />
          ))}
        </div>
      )}

      {/* Bill Modal */}
      {selectedSessionId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-(--color-border-light)">
              <h2 className="text-xl font-bold font-cursive">
                {billData ? `Table ${billData.tableNumber} — Bill` : 'Generating Bill…'}
              </h2>
              <button
                onClick={() => { setSelectedSessionId(null); setBillData(null); }}
                className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-(--color-subtext-light)"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="max-h-[65vh] overflow-y-auto px-6 py-5">
              {isBillLoading || !billData ? (
                <div className="py-16 text-center">
                  <div className="w-8 h-8 border-4 border-(--color-primary) border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  <p className="text-(--color-subtext-light)">Generating bill…</p>
                </div>
              ) : (
                <>
                  {billData.items?.length === 0 ? (
                    <p className="text-center py-8 text-(--color-subtext-light)">No items ordered yet.</p>
                  ) : (
                    <div className="space-y-3">
                      {billData.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between py-2 border-b border-(--color-border-light) last:border-0">
                          <div>
                            <p className="font-medium">{item.itemName}</p>
                            <p className="text-xs text-(--color-subtext-light)">
                              {item.quantity} × ₹{Number(item.price).toFixed(0)}
                            </p>
                          </div>
                          <span className="font-bold">₹{Number(item.totalAmount).toFixed(0)}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Grand Total */}
                  <div className="mt-5 flex items-center justify-between px-4 py-4 bg-(--color-background-light) rounded-xl">
                    <span className="text-lg font-bold">Grand Total</span>
                    <span className="text-2xl font-bold text-(--color-primary)">₹{Number(billData.grandTotal).toFixed(0)}</span>
                  </div>
                </>
              )}
            </div>

            {/* Modal Footer */}
            {billData && (
              <div className="px-6 py-4 border-t border-(--color-border-light) bg-gray-50">
                <Button
                  onClick={handleCloseSession}
                  className="w-full justify-center bg-red-600 hover:bg-red-700 text-white py-3"
                >
                  ✅ Close Table & Complete Session
                </Button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
