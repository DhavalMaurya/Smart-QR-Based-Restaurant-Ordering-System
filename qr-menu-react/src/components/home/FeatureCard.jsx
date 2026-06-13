import styles from './FeatureCard.module.css'; // Import its own CSS module








export default function FeatureCard({ icon, title, description, backIcon }) {
  return (
    <div className={`group ${styles.ingredientCardWrapper}`}>
      <div className={styles.ingredientCard}>
        
        {/* Card Front */}
        <div className={styles.ingredientCardFront}>
          <span className={`material-symbols-outlined ${styles.featureIcon} text-6xl!`}>
            {icon}
          </span>
          {/* UPDATED: Responsive text size */}
          <h3 className="text-lg sm:text-2xl font-bold font-cursive">{title}</h3>
        </div>
        
        {/* Card Back */}
        <div className={styles.ingredientCardBack}>
          {/* UPDATED: Responsive icon size */}
          <span className="material-symbols-outlined text-4xl! sm:text-5xl mb-2">
            {backIcon}
          </span>
          {/* The description text is handled in the CSS module */}
          <p>{description}</p>
        </div>

      </div>
    </div>);

}