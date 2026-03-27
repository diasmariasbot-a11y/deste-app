'use client';

import { useRouter } from 'next/navigation';
import { BookOpen, Sparkles, Camera, Star, Zap } from 'lucide-react';

type SectionCardData = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  gradient: string;
  glowColor: string;
};

const sections: SectionCardData[] = [
  {
    id: 'daily',
    title: 'Κάρτα Ημέρας',
    description: 'Η καθοδήγηση για τη σημερινή μέρα',
    longDescription: 'Ανακαλύψτε τι σας επιφυλάσσει η μέρα με την ειδική κάρτα που επιλέχθηκε για εσάς',
    icon: Star,
    path: '#daily-section',
    gradient: 'from-amber-900/40 via-yellow-800/30 to-orange-900/40',
    glowColor: 'rgba(251,191,36,0.3)'
  },
  {
    id: 'library',
    title: 'Βιβλιοθήκη Καρτών',
    description: 'Εξερευνήστε όλες τις 65 κάρτες',
    longDescription: 'Μελετήστε κάθε κάρτα, τις σημασίες και τα μυστικά που κρύβει',
    icon: BookOpen,
    path: '/library',
    gradient: 'from-emerald-900/40 via-green-800/30 to-teal-900/40',
    glowColor: 'rgba(34,197,94,0.3)'
  },
  {
    id: 'reading',
    title: 'Ψηφιακό Μαντείο',
    description: 'Κλασικές μέθοδοι ανάγνωσης',
    longDescription: 'Tanridna, Αυτοκρατορικός Σταυρός και άλλες παραδοσιακές τεχνικές',
    icon: Sparkles,
    path: '/reading',
    gradient: 'from-purple-900/40 via-violet-800/30 to-indigo-900/40',
    glowColor: 'rgba(147,51,234,0.3)'
  },
  {
    id: 'photo',
    title: 'AI Ερμηνεία Φωτογραφίας',
    description: 'Ανεβάστε φωτογραφία για AI ανάλυση',
    longDescription: 'Φωτογραφίστε το πραγματικό σας ρίξιμο και λάβετε έξυπνη ερμηνεία',
    icon: Camera,
    path: '/photo-reading',
    gradient: 'from-blue-900/40 via-cyan-800/30 to-sky-900/40',
    glowColor: 'rgba(59,130,246,0.3)'
  },
  {
    id: 'methods',
    title: 'Μέθοδοι Μαντείας',
    description: 'Μάθετε τις παραδοσιακές τεχνικές',
    longDescription: 'Οδηγίες και συμβουλές για το σωστό ρίξιμο των καρτών',
    icon: Zap,
    path: '/methods',
    gradient: 'from-red-900/40 via-rose-800/30 to-pink-900/40',
    glowColor: 'rgba(239,68,68,0.3)'
  }
];

export function SectionCards() {
  const router = useRouter();

  const handleCardClick = (section: SectionCardData) => {
    if (section.path.startsWith('#')) {
      // Scroll to section
      const element = document.getElementById(section.id + '-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Navigate to page
      router.push(section.path);
    }
  };

  return (
    <div className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section intro */}
        <div className="text-center mb-16 animate-fadeInUp">
          <h2 className="text-4xl md:text-5xl font-bold font-['Cinzel'] text-[#c9a55c] mb-6">
            Ανακαλύψτε τον Κόσμο του Deste
          </h2>
          <p className="text-xl text-[#e8e0d0] opacity-80 max-w-3xl mx-auto leading-relaxed">
            Επιλέξτε την εμπειρία που σας ταιριάζει και ξεκινήστε το ταξίδι στα μυστήρια του μαντείου
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, index) => {
            const IconComponent = section.icon;
            
            return (
              <div
                key={section.id}
                className="card-mystical group cursor-pointer animate-fadeInUp"
                style={{ 
                  animationDelay: `${index * 0.1}s`,
                }}
                onClick={() => handleCardClick(section)}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${section.gradient} rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                
                <div className="relative p-8 h-full flex flex-col">
                  {/* Icon */}
                  <div className="mb-6">
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, rgba(201,165,92,0.2) 0%, rgba(147,51,234,0.1) 100%)`,
                        boxShadow: `0 0 20px ${section.glowColor}`,
                      }}
                    >
                      <IconComponent className="w-8 h-8 text-[#c9a55c] group-hover:text-[#e8d5a0] transition-colors duration-300" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold font-['Cinzel'] text-[#c9a55c] mb-3 group-hover:text-[#e8d5a0] transition-colors duration-300">
                      {section.title}
                    </h3>
                    
                    <p className="text-[#e8e0d0] opacity-80 mb-4 leading-relaxed">
                      {section.description}
                    </p>
                    
                    <p className="text-sm text-[#e8e0d0] opacity-60 leading-relaxed group-hover:opacity-80 transition-opacity duration-300">
                      {section.longDescription}
                    </p>
                  </div>

                  {/* Hover indicator */}
                  <div className="mt-6 flex items-center text-[#c9a55c] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span className="text-sm font-medium">Επιλέξτε</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>

                  {/* Subtle glow effect on hover */}
                  <div 
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{
                      boxShadow: `inset 0 0 40px ${section.glowColor}`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
          <div className="card-mystical inline-block p-8 max-w-2xl">
            <div className="flex items-center justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#c9a55c] to-[#e8d5a0] flex items-center justify-center">
                <svg className="w-6 h-6 text-[#080810]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
            </div>
            <h3 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c] mb-3">
              Ξεκινήστε το Ταξίδι σας
            </h3>
            <p className="text-[#e8e0d0] opacity-80 leading-relaxed">
              Κάθε κάρτα κρύβει μια ιστορία, κάθε ρίξιμο αποκαλύπτει μια αλήθεια. 
              Ανακαλύψτε τι σας επιφυλάσσει το σύμπαν.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}