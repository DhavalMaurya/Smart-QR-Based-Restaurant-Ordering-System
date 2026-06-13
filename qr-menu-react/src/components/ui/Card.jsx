
import styles from './Card.module.css';






export default function Card({ children, className = '' }) {
  // Combine the base card style with any extra classes
  const classes = `${styles.card} ${className}`;

  return (
    <div className={classes}>
      {children}
    </div>);

}