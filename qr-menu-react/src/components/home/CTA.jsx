// components/landing/CTA.tsx
import Button from "../ui/Button";

export default function CTA() {
  return (
    <section className="py-20 bg-background-light">
      <div className="container mx-auto px-4 sm-px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-text-light">
          Ready to Get Your Free Digital Menu Rolling Today?
        </h2>
        <p className="mt-6 text-xl text-subtext-light">
          It only takes a couple of minutes to set up your cafe's delightful
          menu!
        </p>
        <div className="mt-10">
          {/* We reuse our .btn-primary class */}
          <Button
            href="/register"
            variant="primary"
            className="transform hover:scale-105">
            
            Join the QRMenu Family!
          </Button>
        </div>
      </div>
    </section>);

}