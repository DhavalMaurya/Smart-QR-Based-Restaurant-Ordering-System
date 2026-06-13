import { useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/User";

const LogoIcon = () =>
<svg
  xmlns="http://www.w3.org/2000/svg"
  width="100%"
  height="100%"
  fill="currentColor"
  viewBox="0 0 256 256">
  
    <path d="M224,64a8,8,0,0,1-8,8H120a8,8,0,0,1,0-16h96A8,8,0,0,1,224,64Zm-8,56H120a8,8,0,0,0,0,16h96a8,8,0,0,0,0-16Zm0,64H120a8,8,0,0,0,0,16h96a8,8,0,0,0,0-16ZM88,112a48,48,0,1,0-48-48A48.05,48.05,0,0,0,88,112Zm0-80a32,32,0,1,1-32,32A32.09,32.09,0,0,1,88,32Zm0,96C64.3,128,43.41,135.24,28,144.81V176a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V144.81C98.59,135.24,77.7,128,54,128c12,0,16-4,24-12C88.29,126.54,93.42,136,112,136c14.73,0,26.54-8.29,36-20,9.78-12,12-16,12-24,0-14.73-8.29-26.54-20-36-12-9.78-16-12-24-12-18.58,0-23.71,9.46-34,20-10.29,10.54-12,16-12,24Z"></path>
  </svg>;


const fullNavLinks = [
{ name: 'Orders',        href: '/dashboard/orders',    targetId: 'orders' },
{ name: 'Active Tables', href: '/dashboard/tables',    targetId: 'tables' },
{ name: 'Menu',          href: '/dashboard/menu',      targetId: 'menu-management' },
{ name: 'QR Codes',      href: '/dashboard/qr-code',   targetId: 'qr-codes' },
{ name: 'Analytics',     href: '/dashboard/analytics', targetId: 'analytics' },
{ name: 'Settings',      href: '/dashboard/settings',  targetId: 'settings' },
];

const lockedNavLinks = [
{ name: 'Dashboard', href: '/dashboard', targetId: '/dashboard' }];




export default function Sidebar({ isOpen, onClose }) {
  const pathname = useLocation().pathname;
  const { user, handleLogout } = useContext(UserContext);
  const navigate = useNavigate();

  const isActive = (href) => {
    if (pathname === href) return true;
    if (href !== '/dashboard' && pathname.startsWith(href)) return true;
    return false;
  };

  const onLogout = () => {
    handleLogout();
    onClose?.();
    navigate('/');
  };

  const navLinks = user?.restaurant ? fullNavLinks : lockedNavLinks;

  const sidebarBaseStyles = `
  fixed inset-y-0 left-0 z-20 w-64 shrink-0
    border-r border-border-light bg-surface-light
    flex flex-col p-4
    transform -translate-x-full transition-transform duration-300 ease-in-out
    md:static md:translate-x-0
  `;

  const linkBaseStyles = `
    flex items-center gap-3 px-4 py-3 rounded-lg
    text-sm font-bold text-text-light
    transition-all duration-300
  `;

  const linkHoverStyles = `
    hover:bg-border-light
    hover:transform md:hover:translate-x-1
  `;

  const linkActiveStyles = `
    bg-primary text-white
    shadow-[0_4px_12px_rgba(255,140,66,0.3)]
  `;

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen &&
      <div
        className="fixed inset-0 z-10 bg-black/30 md:hidden"
        onClick={onClose}
        aria-hidden="true" />
      }

      {/* The Sidebar itself */}
      <aside className={`${sidebarBaseStyles} ${isOpen ? 'translate-x-0' : ''}`}>
        
        {/* Sidebar Logo */}
        <div className="flex items-center gap-3 px-3 mb-8">
          <div className="size-9 text-primary">
            <LogoIcon />
          </div>
          <h2 className="text-text-light text-2xl font-bold font-cursive">
            QRMenu
          </h2>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`
                  ${linkBaseStyles} 
                  ${active ? linkActiveStyles : linkHoverStyles}
                `}
                onClick={onClose}>
                
                {link.name}
              </Link>);
          })}
        </nav>

        {/* Bottom: user card + logout */}
        <div className="mt-auto flex flex-col gap-2">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-background-light border border-border-light">
            <div className="flex items-center justify-center size-10 min-w-10 rounded-full bg-primary-light text-primary font-bold text-lg cursor-default">
              {user?.username?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            
            <div className="overflow-hidden">
              <p className="font-bold text-sm truncate">{user?.username || 'Loading...'}</p>
              <p className="text-xs text-subtext-light truncate">
                {user?.restaurant?.restaurantName || 'Setup Required'}
              </p>
            </div>
          </div>

          {/* Logout button */}
          <button
            onClick={onLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-bold text-red-500 hover:bg-red-50 transition-colors w-full"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="currentColor" viewBox="0 0 256 256">
              <path d="M120,216a8,8,0,0,1-8,8H48a8,8,0,0,1-8-8V40a8,8,0,0,1,8-8h64a8,8,0,0,1,0,16H56V208h56A8,8,0,0,1,120,216Zm109.66-93.66-40-40a8,8,0,0,0-11.32,11.32L204.69,120H112a8,8,0,0,0,0,16h92.69l-26.35,26.34a8,8,0,0,0,11.32,11.32l40-40A8,8,0,0,0,229.66,122.34Z"/>
            </svg>
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
