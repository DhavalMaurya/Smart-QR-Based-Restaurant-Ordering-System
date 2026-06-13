
import Card from '@/components/ui/Card'; // Import our base Card
import Button from '@/components/ui/Button'; // Import our Button
import styles from './PricingCard.module.css'; // Import its own styles











export default function PricingCard({
  title,
  description,
  price,
  pricePer = '/mo',
  isPopular = false,
  buttonText,
  buttonLink
}) {

  // Conditionally add the 'popular' class from our new module
  const cardClasses = `
    flex flex-col items-center transition-transform
    ${isPopular ?
  styles.pricingCardPopular // Use the module style
  : 'hover:scale-[1.02] hover:shadow-xl'}
  `;


  return (
    // We use the <Card> component as the base
    <Card className={cardClasses}>
      {isPopular && <span className={styles.pricingTag}>MOST LOVED!</span>}
      
      <h3 className="text-3xl font-bold font-cursive">{title}</h3>
      <p className="mt-2 text-subtext-light text-center font-sans">
        {description}
      </p>
      <p className={`mt-8 text-5xl font-bold ${isPopular ? 'text-primary' : 'text-text-light'}`}>
        {price}
        {price !== 'Custom' &&
        <span className="text-xl font-medium text-subtext-light">{pricePer}</span>
        }
      </p>
      
      {/* We use our reusable <Button> component */}
      <Button
        href={buttonLink}
        variant={isPopular ? 'primary' : 'secondary'} // Just an example, let's make a new 'neutral' button
        className={`mt-10 w-full hover:scale-105 ${!isPopular ? 'bg-border-light text-text-light hover:bg-gray-200' : ''}`}>
        
        {buttonText}
      </Button>
    </Card>);

}