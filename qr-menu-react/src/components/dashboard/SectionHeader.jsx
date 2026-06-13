// components/dashboard/SectionHeader.tsx
import Button from '@/components/ui/Button'; // <-- Re-using your Button
import PulseIndicator from '@/components/ui/PulseIndicator';
import { Link } from "react-router-dom";








export default function SectionHeader({
  title,
  ctaText,
  ctaHref,
  showPulse = false
}) {
  return (
    <div className="flex items-center gap-4 mb-4">
      {/* Title + Pulse */}
      <div className="flex items-center gap-2">
        <h2 className="text-3xl font-bold font-cursive">{title}</h2>
        {showPulse && <PulseIndicator />}
      </div>

      {/* Call to Action Button */}
      <Link to={ctaHref} className="btn btn-secondary text-sm ml-auto">
        <Button variant="secondary" className="text-sm">
          {ctaText}
        </Button>
      </Link>
    </div>);

}