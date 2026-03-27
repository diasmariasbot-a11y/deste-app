'use client';

import { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Home, BookOpen, Sparkles, Camera, Star } from 'lucide-react';

type NavItem = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
};

const navItems: NavItem[] = [
  { id: 'home', label: 'Αρχική', icon: Home, path: '/' },
  { id: 'library', label: 'Βιβλιοθήκη', icon: BookOpen, path: '/library' },
  { id: 'reading', label: 'Μαντεία', icon: Sparkles, path: '/reading' },
  { id: 'photo', label: 'Φωτο AI', icon: Camera, path: '/photo-reading' },
  { id: 'daily', label: 'Ημέρας', icon: Star, path: '/daily' },
];

export function BottomNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [activeItem, setActiveItem] = useState('home');

  useEffect(() => {
    // Determine active item based on current path
    const currentItem = navItems.find(item => {
      if (item.path === '/' && pathname === '/') return true;
      if (item.path !== '/' && pathname.startsWith(item.path)) return true;
      return false;
    });
    
    if (currentItem) {
      setActiveItem(currentItem.id);
    }
  }, [pathname]);

  const handleNavigation = (item: NavItem) => {
    setActiveItem(item.id);
    
    if (item.id === 'reading') {
      // For reading, we'll show a selection menu instead of direct navigation
      router.push('/reading');
    } else if (item.id === 'daily') {
      // Scroll to daily section on home page or navigate there
      if (pathname === '/') {
        // If we're on home, we'll create a daily section to scroll to
        const dailySection = document.getElementById('daily-card-section');
        if (dailySection) {
          dailySection.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        router.push('/?section=daily');
      }
    } else {
      router.push(item.path);
    }
  };

  return (
    <nav className="nav-bottom">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeItem === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item)}
              className={`nav-item ${isActive ? 'active' : ''}`}
              type="button"
            >
              <IconComponent 
                className={`w-6 h-6 transition-all duration-300 ${
                  isActive 
                    ? 'text-[#c9a55c] drop-shadow-[0_0_8px_rgba(201,165,92,0.6)]' 
                    : 'text-gray-400'
                }`} 
              />
              <span className={`text-xs mt-1 font-medium transition-all duration-300 ${
                isActive 
                  ? 'text-[#c9a55c] text-shadow-glow' 
                  : 'text-gray-500'
              }`}>
                {item.label}
              </span>
              
              {/* Active indicator glow */}
              {isActive && (
                <div className="absolute inset-0 rounded-lg opacity-20 bg-gradient-to-t from-[#c9a55c]/20 to-transparent animate-pulse-subtle" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}