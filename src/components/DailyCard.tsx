'use client';

import { useState, useEffect } from 'react';
import { CARDS } from '@/data/cards';
import type { Card } from '@/types/cards';
import { Star, Sun, Moon } from 'lucide-react';

export function DailyCard() {
  const [dailyCard, setDailyCard] = useState<Card | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get daily card based on date
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    const cardIndex = dayOfYear % CARDS.length;
    const selectedCard = CARDS[cardIndex];
    
    setDailyCard(selectedCard);
    
    // Add a small delay for dramatic effect
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  const handleReveal = () => {
    setIsRevealed(true);
  };

  const getElementColor = (element: string | undefined) => {
    switch (element) {
      case 'Έβενος': return '#1a1a2e';
      case 'Ρουμπίνι': return '#6b1a1a';
      case 'Σμαράγδι': return '#1a4a2e';
      case 'Διαμάντι': return '#2e2e4a';
      default: return '#c9a55c';
    }
  };

  const isSpecialDay = new Date().getDay() === 5; // Friday

  return (
    <section id="daily-section" className="py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        {/* Section header */}
        <div className="mb-16 animate-fadeInUp">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Moon className="w-8 h-8 text-[#c9a55c] animate-pulse-subtle" />
            <h2 className="text-4xl md:text-5xl font-bold font-['Cinzel'] text-[#c9a55c]">
              Κάρτα της Ημέρας
            </h2>
            <Sun className="w-8 h-8 text-[#c9a55c] animate-pulse-subtle" />
          </div>
          
          <p className="text-xl text-[#e8e0d0] opacity-80 mb-4">
            {isSpecialDay 
              ? "Σήμερα είναι Παρασκευή - Η ενέργεια του Deste είναι ιδιαίτερα ισχυρή!"
              : "Η καθοδήγηση και η σοφία για τη σημερινή μέρα"
            }
          </p>

          {isSpecialDay && (
            <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full border border-[#c9a55c]/30 animate-glow">
              <Star className="w-5 h-5 text-[#c9a55c] animate-pulse" />
              <span className="font-medium text-[#c9a55c]">
                Ειδική Ημέρα Deste
              </span>
              <Star className="w-5 h-5 text-[#c9a55c] animate-pulse" />
            </div>
          )}
        </div>

        {/* Loading state */}
        {isLoading ? (
          <div className="animate-fadeInUp">
            <div className="card-mystical max-w-sm mx-auto p-12">
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 border-4 border-[#c9a55c]/30 border-t-[#c9a55c] rounded-full animate-spin mb-6"></div>
                <p className="text-[#e8e0d0] opacity-70 font-medium">
                  Τα χαρτιά αποκαλύπτουν τη σοφία...
                </p>
              </div>
            </div>
          </div>
        ) : dailyCard ? (
          <div className="animate-scaleIn">
            {/* Card container */}
            <div className="relative max-w-md mx-auto">
              {/* Card back (before reveal) */}
              {!isRevealed ? (
                <div 
                  className="card-mystical p-8 cursor-pointer group hover:scale-105 transition-all duration-300"
                  onClick={handleReveal}
                >
                  {/* Mystical card back design */}
                  <div className="relative">
                    <div className="w-full h-80 rounded-lg flex items-center justify-center relative overflow-hidden"
                         style={{
                           background: `
                             radial-gradient(circle at center, rgba(201,165,92,0.2) 0%, transparent 70%),
                             linear-gradient(135deg, #1a0e2e 0%, #0f0a1a 50%, #080810 100%)
                           `,
                           border: '2px solid rgba(201,165,92,0.3)'
                         }}>
                      
                      {/* Mystical pattern overlay */}
                      <div className="absolute inset-0 opacity-20">
                        <svg className="w-full h-full" viewBox="0 0 200 200">
                          <defs>
                            <pattern id="mystical-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                              <path d="M20 0L25 12H40L30 20L35 32L20 25L5 32L10 20L0 12H15L20 0Z" fill="rgba(201,165,92,0.1)" />
                            </pattern>
                          </defs>
                          <rect width="100%" height="100%" fill="url(#mystical-pattern)" />
                        </svg>
                      </div>

                      {/* Central mystical symbol */}
                      <div className="relative z-10 text-center">
                        <div className="text-6xl mb-4 animate-pulse-subtle">🔮</div>
                        <div className="w-20 h-1 bg-gradient-to-r from-transparent via-[#c9a55c] to-transparent mx-auto animate-glow"></div>
                      </div>

                      {/* Floating elements */}
                      <div className="absolute top-4 left-4 text-2xl opacity-30 animate-float">⭐</div>
                      <div className="absolute top-8 right-8 text-lg opacity-20 animate-float" style={{animationDelay: '1s'}}>✨</div>
                      <div className="absolute bottom-6 left-6 text-xl opacity-25 animate-float" style={{animationDelay: '2s'}}>🌙</div>
                      <div className="absolute bottom-4 right-4 text-sm opacity-15 animate-float" style={{animationDelay: '3s'}}>💫</div>
                    </div>

                    <div className="mt-6 text-center">
                      <p className="text-[#c9a55c] font-medium mb-2 animate-pulse">
                        Κάντε κλικ για αποκάλυψη
                      </p>
                      <div className="flex items-center justify-center gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                        <div className="w-2 h-2 bg-[#c9a55c] rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-[#c9a55c] rounded-full animate-pulse" style={{animationDelay: '0.2s'}}></div>
                        <div className="w-2 h-2 bg-[#c9a55c] rounded-full animate-pulse" style={{animationDelay: '0.4s'}}></div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Revealed card */
                <div className="card-mystical overflow-hidden animate-fadeInUp mystical-glow">
                  {/* Card header */}
                  <div className="p-6 text-center border-b border-[#c9a55c]/20">
                    <h3 className="text-2xl font-bold font-['Cinzel'] card-title mb-2 tracking-widest">
                      {dailyCard.name.toUpperCase()}
                    </h3>
                    <div className="flex items-center justify-center gap-3 text-sm opacity-80">
                      <span className="text-[#e8e0d0]">{dailyCard.category}</span>
                      {dailyCard.element && (
                        <>
                          <span className="w-1 h-1 bg-[#c9a55c] rounded-full"></span>
                          <span 
                            className="font-medium"
                            style={{ color: getElementColor(dailyCard.element) }}
                          >
                            {dailyCard.element}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Card visual */}
                  <div className="p-8 text-center">
                    <div 
                      className="w-32 h-48 mx-auto rounded-lg flex items-center justify-center text-5xl mb-6 relative overflow-hidden"
                      style={{
                        background: `linear-gradient(135deg, ${getElementColor(dailyCard.element)} 0%, rgba(201,165,92,0.3) 100%)`,
                        border: `2px solid ${getElementColor(dailyCard.element)}`,
                        boxShadow: `0 0 30px ${getElementColor(dailyCard.element)}40`
                      }}
                    >
                      <span className="relative z-10">🎴</span>
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent animate-pulse-subtle"></div>
                    </div>
                  </div>

                  {/* Card meaning */}
                  <div className="p-6 pt-0 text-center space-y-4">
                    <div>
                      <p className="text-sm font-medium text-[#c9a55c] mb-2 tracking-wide uppercase">
                        Σημασία
                      </p>
                      <p className="text-[#e8e0d0] leading-relaxed text-lg">
                        {dailyCard.uprightMeaning}
                      </p>
                    </div>

                    {isSpecialDay && (
                      <div className="mt-6 p-4 glass-strong rounded-lg border border-[#c9a55c]/30">
                        <div className="flex items-center justify-center gap-2 mb-2">
                          <Star className="w-4 h-4 text-[#c9a55c]" />
                          <p className="text-sm font-bold text-[#c9a55c] tracking-wide uppercase">
                            Ειδικό Μήνυμα Παρασκευής
                          </p>
                          <Star className="w-4 h-4 text-[#c9a55c]" />
                        </div>
                        <p className="text-sm text-[#e8e0d0] opacity-90 leading-relaxed">
                          Η ενέργεια αυτής της κάρτας είναι σήμερα διπλάσια! 
                          Δώστε ιδιαίτερη προσοχή στο μήνυμά της.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Share section (only when revealed) */}
            {isRevealed && (
              <div className="mt-12 animate-fadeInUp" style={{animationDelay: '0.5s'}}>
                <div className="text-center">
                  <p className="text-[#e8e0d0] opacity-60 text-sm mb-6">
                    Μοιραστείτε τη σοφία της ημέρας
                  </p>
                  <button className="btn-mystical px-6 py-3 rounded-lg font-medium text-[#c9a55c] hover:text-[#e8d5a0] transition-colors">
                    📱 Κοινοποίηση
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}