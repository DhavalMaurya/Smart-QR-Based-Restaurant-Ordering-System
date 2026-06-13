// components/landing/FAQ.tsx
import FaqItem from "./FaqItem";

export default function FAQ() {
  return (
    <section className="py-20 bg-surface-light" id="faq">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-light">
            Got Questions? We've Got Answers!
          </h2>
        </div>
        
        <div className="space-y-6">
          <FaqItem question="Do customers need to download an app?">
            Nope, not even a little bit! QRMenu works like magic right in any
            smartphone's web browser. Customers just scan the QR code and BAM!
            The menu pops right up — no install, no sign-up needed.
          </FaqItem>

          <FaqItem question="Can the whole table order together?">
            Absolutely! QRMenu has a unique <strong>Shared Group Cart</strong> — everyone at
            the table joins the same session and adds to one shared order. No more
            collecting orders manually or dealing with duplicate requests.
          </FaqItem>

          <FaqItem question="How does the Call Waiter button work?">
            Customers see a bell 🔔 icon on their menu screen. Tapping it shows a
            confirmation popup (to avoid accidental presses), and then instantly
            sends a real-time alert to the owner's dashboard — with a sound notification
            so staff never miss it.
          </FaqItem>

          <FaqItem question="Can I see which tables haven't ordered in a while?">
            Yes! The <strong>Idle Table Detection</strong> feature automatically flags any table
            that has been seated for over 30 minutes without placing an order. You'll
            see a clear visual alert on your Active Tables dashboard so staff can
            check in proactively.
          </FaqItem>

          <FaqItem question="Can I update my menu anytime?">
            You bet! Hop into your dashboard whenever you like to add, remove, or
            tweak menu items, change prices, or mark something as sold out. The
            changes show up on your digital menu instantly – poof!
          </FaqItem>

          <FaqItem question="Is it safe and sound?">
            Absolutely! We keep your data and your customers' info super secure.
            All connections are encrypted, and we follow all the best practices
            for keeping things safe and sound.
          </FaqItem>

          <FaqItem question="How do I get my snazzy QR code?">
            Once your menu is all set, you can generate and download your unique
            QR code right from your dashboard. Then, just print it out for your
            tables, windows, or anywhere you like!
          </FaqItem>
        </div>
      </div>
    </section>);

}