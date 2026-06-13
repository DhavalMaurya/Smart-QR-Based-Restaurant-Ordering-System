// components/ui/Input.tsx
import React from 'react';

// This allows us to pass all standard input props (like type, value, onChange, etc.)
// directly to our custom component.




export default function Input({ label, ...props }) {
  const inputId = `input-${props.name || Math.random()}`;

  // Base styles for the input field
  const inputStyles = `
  w-full mt-1 p-2 border border-(--color-border-light) 
  rounded-lg focus:ring-1 focus:ring-(--color-primary) 
    focus:border-(--color-primary)
    transition-all
  `;

  return (
    <div>
      <label
        htmlFor={inputId}
        className="font-bold text-sm text-(--color-text-light)">
        
        {label}
      </label>
      <input id={inputId} {...props} className={inputStyles} />
    </div>);

}