// import { Link } from "react-router-dom";
// import { ReactNode } from "react";
// import styles from "./Button.module.css"; // Import the new CSS Module

// type ButtonProps = {
//   href?: string;
//   variant?: "primary" | "secondary";
//   children: ReactNode;
//   className?: string;
//   handleSubmit?: Function; // To pass in extra classes like 'transform'
// };

// export default function Button({
//   href,
//   variant = "primary",
//   children,
//   className = "",
//   handleSubmit,
// }: ButtonProps) {
//   // Combine the base style, the variant style, and any extra classes
//   const classes = `
//     ${styles.btn} 
//     ${styles[variant]} 
//     ${className}
//   `;

//   // Render a Next.js Link if an 'href' prop is passed
//   if (href) {
//     return (
//       <Link
//         to={href}
//         className={classes}
//         onClick={(e) => {
//           handleSubmit ? handleSubmit(e) : "";
//         }}
//       >
//         {children}
//       </Link>
//     );
//   }

//   // Otherwise, render a standard button
//   return (
//     <button
//       className={classes}
//       onClick={() => {
//         handleSubmit;
//       }}
//     >
//       {children}
//     </button>
//   );
// }



import { Link } from "react-router-dom";





import styles from './Button.module.css';

// Base props






// Props for a <Link>


// Get all standard <a> props

// Props for a <button>


// Get all standard <button> props

// Union type


export default function Button({
  variant = 'primary',
  children,
  className = '',
  ...rest // This captures 'type', 'onClick', 'disabled', etc.
}) {
  const classes = `
    ${styles.btn} 
    ${styles[variant]} 
    ${className}
  `;

  // Render a Next.js Link
  if (rest.href) {
    const { href, ...anchorProps } = rest;
    return (
      <Link to={href} className={classes} {...anchorProps}>
        {children}
      </Link>);

  }

  // Render a standard button
  return (
    <button className={classes} {...rest}>
      {children}
    </button>);

}