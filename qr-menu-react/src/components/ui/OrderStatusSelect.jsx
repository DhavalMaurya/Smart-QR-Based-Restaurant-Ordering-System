import React from 'react';
import { updateOrderStatus } from '@/services/apis/Order';
import { toast } from 'react-toastify';

export default function OrderStatusSelect({ orderId, currentStatus, onStatusChange }) {
  const baseStyles = 'px-3 py-1 rounded-full text-xs font-bold border-none outline-none cursor-pointer appearance-none text-center';

  const variantStyles = {
    PLACED: 'bg-(--color-accent)/50 text-yellow-800',
    PREPARING: 'bg-(--color-playful-blue)/20 text-(--color-playful-blue)',
    READY: 'bg-(--color-secondary) text-(--success-green)',
    COMPLETED: 'bg-(--color-secondary) text-(--success-green)',
    CANCELLED: 'bg-(--danger-red)/20 text-(--danger-red)'
  };

  const handleChange = async (e) => {
    const newStatus = e.target.value;
    try {
      await updateOrderStatus(orderId, newStatus);
      toast.success(`Order ${orderId} marked as ${newStatus}`);
      if (onStatusChange) {
        onStatusChange(orderId, newStatus);
      }
    } catch (error) {
      // Error handled by API service
    }
  };

  return (
    <div className="relative inline-block w-full max-w-[120px]">
      <select
        value={currentStatus}
        onChange={handleChange}
        className={`${baseStyles} ${variantStyles[currentStatus] || variantStyles.PLACED} w-full`}
      >
        <option value="PLACED">Placed</option>
        <option value="PREPARING">Preparing</option>
        <option value="READY">Ready</option>
        <option value="COMPLETED">Completed</option>
        <option value="CANCELLED">Cancelled</option>
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-current opacity-60">
        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </div>
    </div>
  );
}
