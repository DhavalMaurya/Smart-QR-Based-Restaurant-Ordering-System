// app/(dashboard)/layout.tsx

import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/dashboard/Sidebar';
import MobileHeader from '@/components/dashboard/MobileHeader';

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full font-sans bg-background-light">
      {/* Sidebar: 
        - Hidden by default on mobile (translate-x-full).
        - Shown/hidden based on state on mobile.
        - Permanently visible on desktop (md:translate-x-0).
      */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col">
        {/* Mobile Header:
          - Contains the hamburger menu.
          - Only visible on mobile (md:hidden).
        */}
        <MobileHeader onMenuClick={() => setIsSidebarOpen(true)} />

        {/* Main Content:
          - Has padding on mobile (p-6).
          - On desktop, has more padding (p-12) to match your original.
          - overflow-auto is crucial for scrolling.
        */}
        <main className="flex-1 p-6 md:p-12 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}