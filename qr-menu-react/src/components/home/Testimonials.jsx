// components/landing/Testimonials.tsx
import TestimonialCard from "./TestimonialCard";

export default function Testimonials() {
  return (
    <section className="py-20 bg-background-light" id="testimonials">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-light">
            What Our Awesome Customers Say!
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <TestimonialCard
            quote="QRMenu made our service speedy and cut down on mix-ups! Our team and customers are absolutely thrilled!"
            author="The Daily Grind Cafe" />
          
          <TestimonialCard
            quote="Our customers just love scanning and ordering without waiting for a server. It's truly jazzed up our whole process!"
            author="Betty's Burgers & Shakes" />
          
        </div>
      </div>
    </section>);

}