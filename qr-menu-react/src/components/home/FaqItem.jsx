import React from 'react';
import styles from './FaqItem.module.css'; // Import its own CSS module






export default function FaqItem({ question, children }) {
  return (
    // We apply the .faqItem class from our new module
    <details className={`${styles.faqItem} group`}>
      <summary className="flex justify-between items-center cursor-pointer font-bold text-xl list-none font-cursive">
        {question}
        <span className="material-symbols-outlined transition-transform duration-300 group-open:rotate-180">
          expand_more
        </span>
      </summary>
      <div className="mt-4 text-subtext-light font-sans">{children}</div>
    </details>);

}