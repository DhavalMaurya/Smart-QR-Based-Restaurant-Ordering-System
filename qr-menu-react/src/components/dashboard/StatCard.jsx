// components/dashboard/StatCard.tsx
import Card from '@/components/ui/Card'; // <-- Assuming this is your base Card

// No more .module.css import!









export default function StatCard({
  title,
  value,
  icon,
  iconBgColor,
  iconColor
}) {
  return (
    // We re-use the base Card and pass padding via className
    <Card className="p-6 flex items-start justify-between">
      {/* Text Content */}
      <div>
  <p className="text-sm font-bold text-(--color-subtext-light)">
          {title}
        </p>
        <p className="text-3xl font-bold mt-1">{value}</p>
      </div>

      <div
        className="p-3 rounded-lg"
        style={{
          backgroundColor: iconBgColor,
          color: iconColor
        }}>
        
        {icon}
      </div>
    </Card>);

}