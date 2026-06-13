// components/landing/Features.tsx
import FeatureCard from "./FeatureCard";

// It's cleaner to define the card data as an array
const featuresData = [
{
  icon: "build_circle",
  title: "Sweet Menu Builder",
  description: "Craft pretty, super easy-to-browse menus with categories and images in a snap!",
  backIcon: "menu_book"
},
{
  icon: "qr_code",
  title: "QR Code Magic",
  description: "Generate and download unique QR codes for every table — dine-in or takeaway.",
  backIcon: "print"
},
{
  icon: "shopping_cart",
  title: "Shared Group Cart",
  description: "The whole table orders together in one shared cart — no confusion, no duplicate orders.",
  backIcon: "group"
},
{
  icon: "notifications_active",
  title: "Call Waiter Button",
  description: "Customers can call for assistance right from the menu — with a confirmation to avoid accidents.",
  backIcon: "room_service"
},
{
  icon: "edit_note",
  title: "Tweak Your Menu, Anytime!",
  description: "Update items, prices, and availability on the fly. Changes appear instantly for customers.",
  backIcon: "settings"
},
{
  icon: "alarm",
  title: "Idle Table Detection",
  description: "See which tables haven't ordered in 30+ minutes so staff can check in proactively.",
  backIcon: "table_restaurant"
}];


export default function Features() {
  return (
    // <section className="py-20 bg-background-light">
    //   <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    //     <div className="text-center mb-16">
    //       <h2 className="text-4xl md:text-5xl font-bold text-text-light">
    //         All the Goodies You Need to Go Digital!
    //       </h2>
    //       <p className="mt-4 text-xl text-subtext-light">
    //         Clever features crafted for awesome local spots.
    //       </p>
    //     </div>
    //     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
    //       {featuresData.map((feature) => (
    //         <FeatureCard
    //           key={feature.title}
    //           icon={feature.icon}
    //           title={feature.title}
    //           description={feature.description}
    //           backIcon={feature.backIcon}
    //         />
    //       ))}
    //     </div>
    //   </div>
    // </section>
    <section className="py-20 bg-background-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          {/* This text is already responsive */}
          <h2 className="text-4xl md:text-5xl font-bold text-text-light">
            All the Goodies You Need to Go Digital!
          </h2>
          <p className="mt-4 text-xl text-subtext-light">
            Clever features crafted for awesome local spots.
          </p>
        </div>
        
        {/* 2. UPDATED GRID: 2 cols on mobile, 3 on desktop. Smaller gap on mobile. */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
          {featuresData.map((feature) =>
          <FeatureCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
            backIcon={feature.backIcon} />

          )}
        </div>
      </div>
    </section>);

}