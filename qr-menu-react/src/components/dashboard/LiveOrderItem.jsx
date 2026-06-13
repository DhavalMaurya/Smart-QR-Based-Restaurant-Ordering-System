// components/dashboard/LiveOrderItem.tsx
import Button from '@/components/ui/Button';
import OrderStatusSelect from '@/components/ui/OrderStatusSelect';

// Simple timeAgo helper so we don't need date-fns
const formatDistanceToNow = (date) => {
  const seconds = Math.floor((new Date() - date) / 1000);
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + " years ago";
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + " months ago";
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + " days ago";
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + " hours ago";
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + " mins ago";
  return Math.floor(seconds) + " secs ago";
};

const ChevronIcon = () =>
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="20"
  height="20"
  fill="currentColor"
  viewBox="0 0 256 256">
  
    <path
    d="M228.24,118.24l-96,96a6,6,0,0,1-8.48,0l-96-96a6,6,0,0,1,8.48-8.48L128,201.51l91.76-91.75a6,6,0,1,1,8.48,8.48Z"
    transform="rotate(90 128 128)">
  </path>
</svg>;


export default function LiveOrderItem({ order, onStatusChange }) {
  const timeAgo = formatDistanceToNow(new Date(order.createdAt));
  const isTakeaway = order.orderType === 'TAKEAWAY' || order.tableNumber === 'Takeaway';
  
  return (
    <div className="py-4 px-2 grid grid-cols-12 gap-4 items-center">
      {/* Table / Takeaway Info */}
      <div className="col-span-2 flex items-center gap-3">
        <div
          className={`size-10 rounded-full flex items-center justify-center shrink-0 font-bold ${
            isTakeaway 
              ? 'bg-(--color-secondary) text-(--success-green)' 
              : 'bg-(--color-primary-light) text-(--color-primary)'
          }`}>
          {isTakeaway ? '🛍️' : `T${order.tableNumber}`}
        </div>
        <div className="truncate">
          <p className="font-bold truncate">
            {isTakeaway ? (order.customerName || 'Takeaway') : `Table ${order.tableNumber}`}
          </p>
          <p className="text-xs text-(--color-subtext-light) truncate">
            {isTakeaway ? 'Takeaway' : ''} {timeAgo}
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="col-span-4">
        <p className="text-sm text-(--color-subtext-light) truncate" title={order.itemsSummary}>
          {order.itemsSummary}
        </p>
      </div>

      {/* Price */}
      <div className="col-span-2 text-center">
        <p className="font-bold">₹{order.totalAmount}</p>
      </div>

      {/* Status */}
      <div className="col-span-3 flex justify-center">
        <OrderStatusSelect 
          orderId={order.orderId}
          currentStatus={order.status}
          onStatusChange={onStatusChange}
        />
      </div>

      {/* View Button */}
      <div className="col-span-1 flex justify-end">
        <a 
          href="/dashboard/orders" 
          className="p-2 text-(--color-subtext-light) hover:text-(--color-primary) transition-colors bg-(--color-primary-light)/20 hover:bg-(--color-primary-light)/50 rounded-full"
        >
          <ChevronIcon />
        </a>
      </div>
    </div>
  );
}