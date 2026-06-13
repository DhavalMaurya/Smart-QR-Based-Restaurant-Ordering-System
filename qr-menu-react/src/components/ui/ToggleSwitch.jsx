
import { useState, useId } from 'react'; // <-- 1. Import useId
import styles from './ToggleSwitch.module.css'; // <-- Uses the CSS module

// 1. Add the 'onChange' prop to the interface





export default function ToggleSwitch({
  initialChecked = false,
  checked,           // If provided, component is fully controlled by parent
  onChange
}) {
  // Internal state used only when component is uncontrolled (no `checked` prop)
  const [internalChecked, setInternalChecked] = useState(initialChecked);

  // Determine what value to display
  const isChecked = checked !== undefined ? checked : internalChecked;

  const reactId = useId();
  const inputId = `toggle-${reactId}`;

  const handleChange = () => {
    const newCheckedState = !isChecked;
    // Only update internal state when uncontrolled
    if (checked === undefined) {
      setInternalChecked(newCheckedState);
    }
    if (onChange) onChange(newCheckedState);
  };

  return (
    <div className={styles.toggleWrapper}>
      <input
        type="checkbox"
        id={inputId}
        className={styles.toggleCheckbox}
        checked={isChecked}
        onChange={handleChange} // <-- Use the new handleChange function
      />
      <label
        htmlFor={inputId}
        className={styles.toggleLabel}
        aria-hidden="true">
      </label>
    </div>);

}