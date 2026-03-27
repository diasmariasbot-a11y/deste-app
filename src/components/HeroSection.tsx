'use client';

import { useEffect, useState } from 'react';

export function HeroSection() {
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Generate floating particles/stars
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 6,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background gradient */}
      <div 
        className="absolute inset-0 opacity-60"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(107,33,168,0.4) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(201,165,92,0.3) 0%, transparent 50%),
            linear-gradient(135deg, rgba(8,8,16,0.9) 0%, rgba(15,10,26,0.8) 50%, rgba(26,14,46,0.9) 100%)
          `
        }}
      />

      {/* Floating mystical elements */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="floating-element absolute w-1 h-1 bg-gradient-to-r from-[#c9a55c] to-[#e8d5a0] rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              animationDelay: `${particle.delay}s`,
              boxShadow: '0 0 6px rgba(201,165,92,0.8)',
            }}
          />
        ))}
        
        {/* Moon phases decoration */}
        <div className="absolute top-20 left-10 opacity-20">
          <div className="text-6xl">🌙</div>
        </div>
        <div className="absolute top-32 right-16 opacity-15 animate-pulse-subtle">
          <div className="text-4xl">⭐</div>
        </div>
        <div className="absolute bottom-40 left-20 opacity-10 animate-float">
          <div className="text-5xl">✨</div>
        </div>
        <div className="absolute bottom-20 right-10 opacity-25">
          <div className="text-3xl">🔮</div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Main title with dramatic styling */}
        <div className="mb-8 animate-fadeInUp">
          <h1 className="text-7xl md:text-9xl font-bold title-mystical mb-4 animate-pulse-subtle">
            DESTE
          </h1>
          <div className="w-32 h-1 mx-auto bg-gradient-to-r from-transparent via-[#c9a55c] to-transparent opacity-80 animate-glow"></div>
        </div>

        {/* Subtitle */}
        <div className="mb-12 animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
          <p className="text-2xl md:text-3xl font-light text-[#e8e0d0] opacity-90 font-['Cinzel'] tracking-wide">
            Η Τράπουλα της Κατίνας
          </p>
          <p className="text-lg md:text-xl text-[#e8e0d0] opacity-70 mt-4 font-light max-w-2xl mx-auto leading-relaxed">
            Ανακαλύψτε τα μυστήρια του μέλλοντος με την αρχαία τέχνη του μαντείου
          </p>
        </div>

        {/* Mystical elements around title */}
        <div className="absolute -top-12 -left-12 opacity-30 animate-float">
          <svg width="60" height="60" viewBox="0 0 60 60" className="text-[#c9a55c]">
            <path
              fill="currentColor"
              d="M30 0L36 18H60L42 30L48 48L30 36L12 48L18 30L0 18H24L30 0Z"
              opacity="0.6"
            />
          </svg>
        </div>
        
        <div className="absolute -bottom-8 -right-8 opacity-20 animate-float" style={{ animationDelay: '2s' }}>
          <svg width="40" height="40" viewBox="0 0 60 60" className="text-[#9333ea]">
            <path
              fill="currentColor"
              d="M30 0L36 18H60L42 30L48 48L30 36L12 48L18 30L0 18H24L30 0Z"
              opacity="0.8"
            />
          </svg>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#c9a55c] rounded-full opacity-40">
          <div className="w-1 h-3 bg-[#c9a55c] rounded-full mx-auto mt-2 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}