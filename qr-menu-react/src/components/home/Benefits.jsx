// components/landing/Benefits.tsx

import BenefitItem from "@/components/ui/BenefitItem";

export default function Benefits() {
  return (
    <section className="py-20 bg-surface-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        {/* Left Column - Text Content */}
        <div className="lg:w-1/2 animate-bounce-in [animation-delay:200ms]">
          <h2 className="text-4xl md:text-5xl font-bold text-text-light">
            Why Cafes and Trucks Adore QRMenu!
          </h2>
          <p className="mt-4 text-xl text-subtext-light">
            Discover the perks of ditching paper menus for good!
          </p>
          <div className="mt-10 space-y-8">
            <BenefitItem
              icon="groups"
              iconColor="text-secondary"
              title="Less Stress for Your Crew!"
              description="Let your team focus on smiles and service, not scribbling orders."
              animationDelay="300ms" />
            
            <BenefitItem
              icon="eco"
              iconColor="text-playful-green"
              title="Go Green, Save Green!"
              description="Wave goodbye to printing costs and help the planet too!"
              animationDelay="500ms" />
            
            <BenefitItem
              icon="cloud_sync"
              iconColor="text-playful-blue"
              title="Menu Control, Anywhere You Roam!"
              description="Tweak your menu in real-time from your phone or tablet."
              animationDelay="700ms" />
            
            <BenefitItem
              icon="sentiment_satisfied"
              iconColor="text-playful-pink"
              title="Make Customers Super Happy!"
              description="Offer a speedy, smooth, and super safe way to order."
              animationDelay="900ms" />
            
          </div>
        </div>

        {/* Right Column - Image */}
        <div className="lg:w-1/2 animate-bounce-in [animation-delay:400ms]">
          <img
            alt="Happy restaurant owner using a tablet to manage their menu"
            className="rounded-[2.5rem] shadow-xl w-full"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAhvPK2gbJmJTrHfN0XdKtJR785SftYmOyT2pI0WVCJLBJJc0dV2CqzNPECZrCbBP3G7017Oo-HQEpe2ZUtcDv5lYzJAAiSzG_q2nesCj6r7wRA_Z3QdlQ-b1FCtlM8NJ__N78vd4XJ_DBANHq0LNT6UxZeSUm0c_xWCYps5Qvht8P1la5o9B2yzBTHxGJ41UBDFUPKBec_7mXtJgyAC409VVHBhVeU-05pViEwl79O0vYzUszGWnzEyMonRG8-KV7cl0QOMs79jlKG" // <-- Placeholder URL
            width={600}
            height={600} />
          
        </div>
      </div>
    </section>);

}