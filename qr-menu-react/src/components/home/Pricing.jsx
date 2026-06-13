// components/landing/Pricing.tsx
import PricingCard from "./PricingCard";

export default function Pricing() {
  return (
    <section className="py-20 bg-surface-light rounded-b-[3rem]" id="pricing">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-light">
            Simple, Sweet Pricing for Every Spot!
          </h2>
          <p className="mt-4 text-xl text-subtext-light">
            Pick the plan that tickles your fancy. No credit card needed to begin!
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 max-w-5xl mx-auto">
          <PricingCard
            title="Freebie Fun"
            description="Basic features, a taste of our menu magic."
            price="$0"
            buttonText="Start the Fun!"
            buttonLink="/register-free" />
          
          <PricingCard
            title="Pro Perks"
            description="Unlimited items, custom branding, VIP support!"
            price="$29"
            isPopular={true} // <-- This makes it the popular card
            buttonText="Go Pro!"
            buttonLink="/register-pro" />
          
          <PricingCard
            title="Big Crew Plan"
            description="Perfect for chains or lots of locations."
            price="Custom"
            buttonText="Chat With Us!"
            buttonLink="/contact-sales" />
          
        </div>
      </div>
    </section>);

}