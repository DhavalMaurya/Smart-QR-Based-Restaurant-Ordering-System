// components/landing/ShowcaseCard.tsx

import Card from "@/components/ui/Card"; // 1. Import the new Card component






export default function ShowcaseCard({ imgSrc, title }) {
  return (
    // 2. Replace the <div> with the <Card> component
    //    Pass the extra classes into the 'className' prop
    <Card className="text-center hover:scale-105 transition-transform">
      <img
        alt={title}
        className="rounded-4xl shadow-lg border border-border-light w-full"
        src={imgSrc}
        width={400}
        height={300} />
      
      <p className="mt-5 font-bold text-xl font-cursive">{title}</p>
    </Card>);

}