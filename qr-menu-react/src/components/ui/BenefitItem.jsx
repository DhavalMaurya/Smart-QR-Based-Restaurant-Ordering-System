// components/ui/BenefitItem.tsx









export default function BenefitItem({
  icon,
  iconColor,
  title,
  description,
  animationDelay = '[animation-delay:300ms]'
}) {
  return (
    <div className="flex items-start">
      <span
        className={`material-symbols-outlined text-4xl mr-4 shrink-0 animate-float ${iconColor}`}
        style={{ animationDelay }} // Using style for dynamic delay
      >
        {icon}
      </span>
      <div>
  <h3 className="font-bold text-2xl font-cursive">{title}</h3>
  <p className="text-(--color-subtext-light) font-sans">{description}</p>
      </div>
    </div>);

}