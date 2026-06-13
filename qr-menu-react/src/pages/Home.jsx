import Footer from "@/components/footer";
import Benefits from "@/components/home/Benefits";
import CTA from "@/components/home/CTA";
import FAQ from "@/components/home/FAQ";
import Features from "@/components/home/Features";
import Hero from "@/components/home/hero";
import HowItWorks from "@/components/home/HowItWorks";
import Pricing from "@/components/home/Pricing";
import Showcase from "@/components/home/Showcase";
import Testimonials from "@/components/home/Testimonials";
import Navbar from "@/components/navbar";

export default function Home() {
  return (
    <div className="font-cursive">
      <Navbar />
      <Hero />
      <HowItWorks />
      <Features />
      <Benefits />
      <Showcase />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </div>);

}