
import { useRef, useState } from 'react';
import TimelineCard from './TimelineCard';
import styles from './HowItWorks.module.css'; // Import its own CSS module

export default function HowItWorks() {
  const timelineRef = useRef(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const onMouseDown = (e) => {
    if (!timelineRef.current) return;
    setIsDown(true);
    timelineRef.current.classList.add(styles.active); // Use styles.active
    setStartX(e.pageX - timelineRef.current.offsetLeft);
    setScrollLeft(timelineRef.current.scrollLeft);
  };

  const onMouseLeave = () => {
    setIsDown(false);
    timelineRef.current?.classList.remove(styles.active); // Use styles.active
  };

  const onMouseUp = () => {
    setIsDown(false);
    timelineRef.current?.classList.remove(styles.active); // Use styles.active
  };

  const onMouseMove = (e) => {
    if (!isDown || !timelineRef.current) return;
    e.preventDefault();
    const x = e.pageX - timelineRef.current.offsetLeft;
    const walk = (x - startX) * 2; // scroll-fast
    timelineRef.current.scrollLeft = scrollLeft - walk;
  };

  // --- Touch Events for Mobile ---
  const onTouchStart = (e) => {
    if (!timelineRef.current) return;
    setIsDown(true);
    setStartX(e.touches[0].pageX - timelineRef.current.offsetLeft);
    setScrollLeft(timelineRef.current.scrollLeft);
  };

  const onTouchEnd = () => {
    setIsDown(false);
  };

  const onTouchMove = (e) => {
    if (!isDown || !timelineRef.current) return;
    const x = e.touches[0].pageX - timelineRef.current.offsetLeft;
    const walk = (x - startX) * 2;
    timelineRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section className="py-20 bg-surface-light rounded-t-[3rem] -mt-16 relative z-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-text-light">
            How It Works (Easy Peasy!)
          </h2>
          <p className="mt-4 text-xl text-subtext-light">
            Four simple steps to get your yummy digital menu live.
          </p>
        </div>
        
        {/* The Draggable Container */}
        <div
          ref={timelineRef}
          className={`${styles.timelineContainer} pb-8`} // Use styles.timelineContainer
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchMove={onTouchMove}>
          
          {/* Reusable Cards */}
          <TimelineCard
            stepNumber="1"
            icon="how_to_reg"
            title="1. Join the Fun!"
            description="Quick and friendly sign-up to kick things off." />
          
          <TimelineCard
            stepNumber="2"
            icon="restaurant_menu"
            title="2. Add Your Treats."
            description="Use our super simple builder for your categories and goodies." />
          
          <TimelineCard
            stepNumber="3"
            icon="qr_code_2"
            title="3. Grab Your QR."
            description="Instantly get a unique QR code ready for your tables." />
          
          <TimelineCard
            stepNumber="4"
            icon="shopping_bag"
            title="4. Orders Roll In!"
            description="Customers scan, smile, and send their orders right over."
            isLast={true} // Pass the isLast prop
          />
        </div>
      </div>
    </section>);

}