import styles from './IconCircle.module.css';






export default function IconCircle({ icon, className = '' }) {
  const classes = `${styles.iconCircle} ${className}`;

  return (
    <span className={classes}>
      {/* This renders the Google Material Icon */}
      <span className="material-symbols-outlined">
        {icon}
      </span>
    </span>);

}