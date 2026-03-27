'use client';

import { HeroSection } from '@/components/HeroSection';
import { SectionCards } from '@/components/SectionCards';
import { DailyCard } from '@/components/DailyCard';
import { BottomNavigation } from '@/components/BottomNavigation';

export default function HomePage() {
  return (
    <div className="min-h-screen pb-20"> {/* Add padding for bottom nav */}
      {/* Hero Section - Full screen mystical intro */}
      <HeroSection />

      {/* Main Content Sections */}
      <div className="space-y-20">
        {/* Section Cards - Beautiful overview of app features */}
        <SectionCards />

        {/* Daily Card Section - Interactive card reveal */}
        <DailyCard />

        {/* Footer */}
        <footer className="py-20 px-6 text-center border-t border-[#c9a55c]/10">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h3 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c] mb-4">
                Deste - Η Τράπουλα της Κατίνας
              </h3>
              <p className="text-[#e8e0d0] opacity-70 leading-relaxed max-w-2xl mx-auto">
                Η αρχαία τέχνη του μαντείου συναντά τη σύγχρονη τεχνολογία. 
                Ανακαλύψτε τα μυστήρια που κρύβει κάθε κάρτα και βρείτε τις απαντήσεις που αναζητάτε.
              </p>
            </div>

            <div className="flex items-center justify-center gap-8 text-sm opacity-50">
              <span>🌙 Παραδοσιακή Σοφία</span>
              <span>✨ Σύγχρονη Εμπειρία</span>
              <span>🔮 Ψηφιακή Μαγεία</span>
            </div>

            <div className="mt-12 pt-8 border-t border-[#c9a55c]/10">
              <p className="text-xs text-[#e8e0d0] opacity-40">
                © 2024 Deste App. Φτιαγμένο με αγάπη για τη μαγεία του μαντείου.
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Bottom Navigation - Fixed at bottom */}
      <BottomNavigation />
    </div>
  );
}