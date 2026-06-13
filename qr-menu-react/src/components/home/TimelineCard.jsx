import IconCircle from "@/components/ui/IconCircle";
import styles from './TimelineCard.module.css'; // Import its own CSS module









export default function TimelineCard({
  stepNumber,
  icon,
  title,
  description,
  isLast = false
}) {

  // Combine base class with 'lastCard' class if it's the last one
  const cardClasses = `
    ${styles.timelineCard}
    ${isLast ? styles.lastCard : ''}
  `;

  return (
    <div className={cardClasses} data-step-number={stepNumber}>
      <IconCircle icon={icon} className="mx-auto mb-6" />
      <h3 className="text-2xl font-bold mb-3 font-cursive">{title}</h3>
      <p className="text-subtext-light font-sans">{description}</p>
    </div>);

}