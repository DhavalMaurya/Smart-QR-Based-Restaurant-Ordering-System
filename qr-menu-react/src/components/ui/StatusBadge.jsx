// components/ui/StatusBadge.tsx
import React from 'react';








export default function StatusBadge({ variant, children }) {
  // Base styles for all badges
  const baseStyles = 'px-3 py-1 rounded-full text-xs font-bold';

  // Map of variants to their specific Tailwind classes
  const variantStyles = {
    preparing:
    'bg-(--color-playful-blue)/20 text-(--color-playful-blue)',
    served: 'bg-(--color-secondary) text-(--success-green)',
    pending: 'bg-(--color-accent)/50 text-yellow-800',
    cancelled: 'bg-(--danger-red)/20 text-(--danger-red)'
  };

  return (
    <span className={`${baseStyles} ${variantStyles[variant]}`}>
      {children}
    </span>);

}