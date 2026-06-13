import styles from './TestimonialCard.module.css'; // Import its own CSS module






export default function TestimonialCard({ quote, author }) {
  return (
    // We apply the .testimonialCard class from our new module
    <div className={styles.testimonialCard}>
      <p className="text-lg text-text-light font-sans">{`"${quote}"`}</p>
      <p className="mt-6 font-bold text-xl text-primary font-cursive">
        – {author}
      </p>
    </div>);

}