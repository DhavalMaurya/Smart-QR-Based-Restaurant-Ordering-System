// components/dashboard/MobileHeader.tsx

// We'll use an inline SVG for the menu icon for simplicity.
// Later, we can swap this for a library like 'lucide-react'.
const MenuIcon = () =>
<svg
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  strokeWidth="2"
  strokeLinecap="round"
  strokeLinejoin="round">
  
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>;


// We'll grab the logo SVG from your HTML.
const LogoIcon = () =>
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="100%"
  height="100%"
  fill="currentColor"
  viewBox="0 0 256 256">
  
    <path d="M224,64a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h96A8,8,0,0,1,224,64Zm-8,56H120a8,8,0,0,0,0,16h96a8,8,0,0,0,0-16Zm0,64H120a8,8,0,0,0,0,16h96a8,8,0,0,0,0-16ZM88,112a48,48,0,1,0-48-48A48.05,48.05,0,0,0,88,112Zm0-80a32,32,0,1,1-32,32A32.09,32.09,0,0,1,88,32Zm0,96C64.3,128,43.41,135.24,28,144.81V176a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V144.81C98.59,135.24,77.7,128,54,128c12,0,16-4,24-12C88.29,126.54,93.42,136,112,136c14.73,0,26.54-8.29,36-20,9.78-12,12-16,12-24,0-14.73-8.29-26.54-20-36-12-9.78-16-12-24-12-18.58,0-23.71,9.46-34,20-10.29,10.54-12,16-12,24Z"></path>
  </svg>;






export default function MobileHeader({ onMenuClick }) {
  return (
    <header className="flex md:hidden items-center justify-between p-4 border-b border-(--color-border-light) bg-(--color-surface-light)">
      {/* Logo */}
      <div className="flex items-center gap-2">
  <div className="size-7 text-(--color-primary)">
          <LogoIcon />
        </div>
  <h2 className="text-(--color-text-light) text-xl font-bold font-cursive">
          QRMenu
        </h2>
      </div>

      {/* Hamburger Button */}
      <button
        onClick={onMenuClick}
        className="p-2 text-(--color-text-light)"
        aria-label="Open navigation menu">
        
        <MenuIcon />
      </button>
    </header>);

}