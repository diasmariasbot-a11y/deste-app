'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Sparkles, Star, Users, Heart } from 'lucide-react';
import Link from 'next/link';
import { BottomNavigation } from '@/components/BottomNavigation';

type ReadingMethod = {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  cards: number;
  duration: string;
  difficulty: 'Αρχάριος' | 'Μέτριος' | 'Προχωρημένος';
  icon: React.ComponentType<{ className?: string }>;
  path: string;
  gradient: string;
  glowColor: string;
};

const readingMethods: ReadingMethod[] = [
  {
    id: 'tanridna',
    name: 'Tanridna',
    subtitle: 'Η Κλασική Μέθοδος',
    description: 'Η πιο παραδοσιακή και πλήρης μέθοδος ανάγνωσης που αποκαλύπτει παρελθόν, παρόν και μέλλον με 27 κάρτες.',
    cards: 27,
    duration: '15-20 λεπτά',
    difficulty: 'Προχωρημένος',
    icon: Star,
    path: '/reading/tanridna',
    gradient: 'from-purple-900/40 via-violet-800/30 to-indigo-900/40',
    glowColor: 'rgba(147,51,234,0.4)'
  },
  {
    id: 'imperial-cross',
    name: 'Αυτοκρατορικός Σταυρός',
    subtitle: 'Για Συγκεκριμένες Ερωτήσεις',
    description: 'Μέθοδος 10 καρτών ιδανική για ΝΑΙ/ΟΧΙ ερωτήσεις και συγκεκριμένα προβλήματα που χρειάζονται άμεση απάντηση.',
    cards: 10,
    duration: '8-12 λεπτά',
    difficulty: 'Μέτριος',
    icon: Sparkles,
    path: '/reading/imperial-cross',
    gradient: 'from-amber-900/40 via-yellow-800/30 to-orange-900/40',
    glowColor: 'rgba(251,191,36,0.4)'
  }
];

const upcomingMethods = [
  {
    name: 'Τρίγωνο Αγάπης',
    description: 'Ειδική μέθοδος για ερωτήματα καρδιάς',
    icon: Heart,
    cards: 9
  },
  {
    name: 'Κύκλος Φίλων',
    description: 'Για σχέσεις και κοινωνικά θέματα',
    icon: Users,
    cards: 12
  }
];

export default function ReadingPage() {
  const router = useRouter();

  const handleMethodSelect = (method: ReadingMethod) => {
    router.push(method.path);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Αρχάριος': return 'bg-green-900/30 border-green-500/50 text-green-300';
      case 'Μέτριος': return 'bg-yellow-900/30 border-yellow-500/50 text-yellow-300';
      case 'Προχωρημένος': return 'bg-red-900/30 border-red-500/50 text-red-300';
      default: return 'bg-gray-900/30 border-gray-500/50 text-gray-300';
    }
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: `
              radial-gradient(circle at 20% 80%, rgba(107,33,168,0.4) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(201,165,92,0.3) 0%, transparent 50%),
              linear-gradient(135deg, rgba(8,8,16,0.9) 0%, rgba(15,10,26,0.8) 50%, rgba(26,14,46,0.9) 100%)
            `
          }}
        />
        
        <div className="relative px-6 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center gap-4 mb-8">
              <Link href="/" className="btn-mystical p-2 rounded-lg">
                <ArrowLeft className="w-5 h-5 text-[#c9a55c]" />
              </Link>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold font-['Cinzel'] text-[#c9a55c] mb-2">
                  Ψηφιακό Μαντείο
                </h1>
                <p className="text-[#e8e0d0] opacity-80">
                  Επιλέξτε τη μέθοδο που ταιριάζει στην ερώτησή σας
                </p>
              </div>
            </div>

            {/* Floating mystical elements */}
            <div className="absolute top-16 right-10 opacity-20 animate-float">
              <div className="text-4xl">🔮</div>
            </div>
            <div className="absolute top-32 left-16 opacity-15 animate-float" style={{animationDelay: '2s'}}>
              <div className="text-3xl">✨</div>
            </div>
          </div>
        </div>
      </div>

      {/* Available Methods */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c] mb-4">
              Διαθέσιμες Μέθοδοι
            </h2>
            <p className="text-[#e8e0d0] opacity-70">
              Κάθε μέθοδος προσφέρει διαφορετικό βάθος και εστίαση
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {readingMethods.map((method, index) => {
              const IconComponent = method.icon;
              
              return (
                <div
                  key={method.id}
                  className="card-mystical group cursor-pointer animate-fadeInUp"
                  style={{ 
                    animationDelay: `${index * 0.2}s`,
                  }}
                  onClick={() => handleMethodSelect(method)}
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${method.gradient} rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500`} />
                  
                  <div className="relative p-8">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div 
                        className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{
                          background: `linear-gradient(135deg, rgba(201,165,92,0.2) 0%, rgba(147,51,234,0.1) 100%)`,
                          boxShadow: `0 0 20px ${method.glowColor}`,
                        }}
                      >
                        <IconComponent className="w-8 h-8 text-[#c9a55c] group-hover:text-[#e8d5a0] transition-colors duration-300" />
                      </div>

                      <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getDifficultyColor(method.difficulty)}`}>
                        {method.difficulty}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c] mb-2 group-hover:text-[#e8d5a0] transition-colors duration-300">
                        {method.name}
                      </h3>
                      
                      <p className="text-[#c9a55c] opacity-80 font-medium mb-4">
                        {method.subtitle}
                      </p>
                      
                      <p className="text-[#e8e0d0] opacity-80 leading-relaxed mb-4">
                        {method.description}
                      </p>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm opacity-70 group-hover:opacity-90 transition-opacity duration-300">
                      <div className="flex items-center gap-4">
                        <span className="text-[#e8e0d0]">
                          🎴 {method.cards} κάρτες
                        </span>
                        <span className="text-[#e8e0d0]">
                          ⏱️ {method.duration}
                        </span>
                      </div>
                    </div>

                    {/* Hover indicator */}
                    <div className="mt-6 flex items-center text-[#c9a55c] opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <span className="font-medium">Ξεκινήστε το μαντείο</span>
                      <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>

                    {/* Glow effect */}
                    <div 
                      className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                      style={{
                        boxShadow: `inset 0 0 40px ${method.glowColor}`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Coming Soon */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c] mb-4">
              Σύντομα Διαθέσιμες
            </h2>
            <p className="text-[#e8e0d0] opacity-70">
              Νέες μέθοδοι μαντείας έρχονται για πιο εξειδικευμένες ερωτήσεις
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {upcomingMethods.map((method, index) => {
              const IconComponent = method.icon;
              
              return (
                <div
                  key={method.name}
                  className="card-mystical opacity-60 animate-fadeInUp"
                  style={{ 
                    animationDelay: `${(readingMethods.length + index) * 0.2}s`,
                  }}
                >
                  <div className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#c9a55c]/20 to-[#9333ea]/10 flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-6 h-6 text-[#c9a55c] opacity-60" />
                    </div>
                    
                    <h3 className="text-lg font-bold font-['Cinzel'] text-[#c9a55c] mb-2">
                      {method.name}
                    </h3>
                    
                    <p className="text-[#e8e0d0] opacity-60 text-sm mb-3">
                      {method.description}
                    </p>
                    
                    <div className="text-xs text-[#e8e0d0] opacity-40">
                      🎴 {method.cards} κάρτες
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tips Section */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="card-mystical p-8">
            <div className="text-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#c9a55c] to-[#e8d5a0] flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#080810]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c] mb-4">
                Συμβουλές για καλύτερη ανάγνωση
              </h3>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🧘</span>
                  <div>
                    <h4 className="font-bold text-[#c9a55c] mb-1">Ηρεμήστε το μυαλό</h4>
                    <p className="text-sm text-[#e8e0d0] opacity-80">Αφιερώστε λίγα λεπτά για να καθαρίσει ο νους σας</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl">❓</span>
                  <div>
                    <h4 className="font-bold text-[#c9a55c] mb-1">Διατυπώστε την ερώτηση</h4>
                    <p className="text-sm text-[#e8e0d0] opacity-80">Σκεφτείτε καθαρά τι θέλετε να μάθετε</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌙</span>
                  <div>
                    <h4 className="font-bold text-[#c9a55c] mb-1">Επιλέξτε την κατάλληλη στιγμή</h4>
                    <p className="text-sm text-[#e8e0d0] opacity-80">Το καλύτερο μαντείο γίνεται όταν είστε ήρεμοι</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💭</span>
                  <div>
                    <h4 className="font-bold text-[#c9a55c] mb-1">Εμπιστευτείτε την ερμηνεία</h4>
                    <p className="text-sm text-[#e8e0d0] opacity-80">Οι κάρτες μιλούν σε όποιον ξέρει να ακούει</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNavigation />
    </div>
  );
}