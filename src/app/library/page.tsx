'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Search, Filter, X } from 'lucide-react';
import Link from 'next/link';
import { CARDS } from '@/data/cards';
import type { Card } from '@/types/cards';
import { BottomNavigation } from '@/components/BottomNavigation';

const elementColors = {
  'Έβενος': '#1a1a2e',
  'Ρουμπίνι': '#6b1a1a', 
  'Σμαράγδι': '#1a4a2e',
  'Διαμάντι': '#2e2e4a'
};

const categoryFilters = [
  'Όλες',
  'Πασάδες',
  'Σουλτάνοι', 
  'Χανούμισσες',
  'Σουλτάνες',
  'Άλογα',
  'Τζαν Mag',
  'Τζαν Στοιχείων',
  'Βασικά Σύμβολα',
  'Σχήματα'
];

export default function LibraryPage() {
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Όλες');
  const [filteredCards, setFilteredCards] = useState<Card[]>(CARDS);

  useEffect(() => {
    let filtered = CARDS;

    // Filter by category
    if (selectedCategory !== 'Όλες') {
      filtered = filtered.filter(card => card.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(card => 
        card.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.uprightMeaning.toLowerCase().includes(searchTerm.toLowerCase()) ||
        card.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredCards(filtered);
  }, [searchTerm, selectedCategory]);

  const getElementGradient = (element: string | undefined) => {
    if (!element) return 'from-gray-800/60 to-gray-900/80';
    const color = elementColors[element as keyof typeof elementColors];
    return `from-[${color}]/60 to-[${color}]/80`;
  };

  const handleCardClick = (card: Card) => {
    setSelectedCard(card);
  };

  const closeModal = () => {
    setSelectedCard(null);
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: `
              radial-gradient(circle at 30% 70%, rgba(107,33,168,0.4) 0%, transparent 50%),
              radial-gradient(circle at 70% 30%, rgba(201,165,92,0.3) 0%, transparent 50%),
              linear-gradient(135deg, rgba(8,8,16,0.9) 0%, rgba(15,10,26,0.8) 50%, rgba(26,14,46,0.9) 100%)
            `
          }}
        />
        
        <div className="relative px-6 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-4 mb-6">
              <Link href="/" className="btn-mystical p-2 rounded-lg">
                <ArrowLeft className="w-5 h-5 text-[#c9a55c]" />
              </Link>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold font-['Cinzel'] text-[#c9a55c] mb-2">
                  Βιβλιοθήκη Καρτών
                </h1>
                <p className="text-[#e8e0d0] opacity-80">
                  Εξερευνήστε όλες τις 65 κάρτες του Deste
                </p>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#c9a55c] opacity-60" />
                <input
                  type="text"
                  placeholder="Αναζητήστε κάρτα..."
                  className="w-full pl-10 pr-4 py-3 glass rounded-lg border border-[#c9a55c]/20 bg-transparent text-[#e8e0d0] placeholder-[#e8e0d0]/50 focus:outline-none focus:border-[#c9a55c]/40 focus:ring-1 focus:ring-[#c9a55c]/20"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              {/* Category Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#c9a55c] opacity-60" />
                <select
                  className="pl-10 pr-8 py-3 glass rounded-lg border border-[#c9a55c]/20 bg-transparent text-[#e8e0d0] focus:outline-none focus:border-[#c9a55c]/40 focus:ring-1 focus:ring-[#c9a55c]/20 appearance-none"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categoryFilters.map(category => (
                    <option key={category} value={category} className="bg-[#0f0a1a] text-[#e8e0d0]">
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results count */}
            <div className="text-sm text-[#e8e0d0] opacity-60 mb-6">
              {filteredCards.length} από {CARDS.length} κάρτες
            </div>
          </div>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="px-6 pb-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredCards.map((card, index) => (
              <div
                key={card.id}
                className="card-mystical cursor-pointer group animate-fadeInUp"
                style={{ animationDelay: `${index * 0.05}s` }}
                onClick={() => handleCardClick(card)}
              >
                <div className="p-4 text-center">
                  {/* Element indicator */}
                  {card.element && (
                    <div className="flex justify-end mb-2">
                      <div 
                        className="w-3 h-3 rounded-full border border-white/30"
                        style={{ backgroundColor: elementColors[card.element as keyof typeof elementColors] }}
                      />
                    </div>
                  )}

                  {/* Card visual */}
                  <div 
                    className="w-full h-24 rounded-lg mb-3 flex items-center justify-center text-2xl transition-all duration-300 group-hover:scale-105 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${
                        card.element 
                          ? elementColors[card.element as keyof typeof elementColors] + '40' 
                          : '#c9a55c40'
                      } 0%, rgba(201,165,92,0.1) 100%)`,
                      border: `1px solid ${
                        card.element 
                          ? elementColors[card.element as keyof typeof elementColors] + '60' 
                          : '#c9a55c60'
                      }`
                    }}
                  >
                    <span className="relative z-10">🎴</span>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent group-hover:via-white/10 transition-all duration-300" />
                  </div>

                  {/* Card info */}
                  <h3 className="card-title text-sm mb-1 group-hover:text-[#e8d5a0] transition-colors">
                    {card.name.toUpperCase()}
                  </h3>
                  <p className="text-xs text-[#e8e0d0] opacity-60 group-hover:opacity-80 transition-opacity">
                    {card.category}
                  </p>

                  {/* Hover effect */}
                  <div 
                    className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{
                      boxShadow: `inset 0 0 20px ${
                        card.element 
                          ? elementColors[card.element as keyof typeof elementColors] + '40' 
                          : 'rgba(201,165,92,0.4)'
                      }`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* No results */}
          {filteredCards.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4 opacity-30">🔍</div>
              <h3 className="text-xl font-bold text-[#c9a55c] mb-2">Δεν βρέθηκαν κάρτες</h3>
              <p className="text-[#e8e0d0] opacity-60">
                Δοκιμάστε διαφορετικούς όρους αναζήτησης ή φίλτρα
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Card Detail Modal */}
      {selectedCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop">
          <div 
            className="card-mystical max-w-lg w-full max-h-[90vh] overflow-y-auto mystical-glow-strong animate-scaleIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#c9a55c]/20">
              <div className="flex items-center gap-3">
                {selectedCard.element && (
                  <div 
                    className="w-4 h-4 rounded-full border border-white/30"
                    style={{ backgroundColor: elementColors[selectedCard.element as keyof typeof elementColors] }}
                  />
                )}
                <span className="text-sm text-[#e8e0d0] opacity-70">
                  {selectedCard.category}
                </span>
              </div>
              <button 
                onClick={closeModal}
                className="p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5 text-[#c9a55c]" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6">
              {/* Card title */}
              <h2 className="text-2xl font-bold font-['Cinzel'] card-title text-center mb-6 tracking-widest">
                {selectedCard.name.toUpperCase()}
              </h2>

              {/* Card visual */}
              <div className="flex justify-center mb-8">
                <div 
                  className="w-32 h-48 rounded-lg flex items-center justify-center text-5xl relative overflow-hidden"
                  style={{
                    background: `linear-gradient(135deg, ${
                      selectedCard.element 
                        ? elementColors[selectedCard.element as keyof typeof elementColors] 
                        : '#c9a55c'
                    } 0%, rgba(201,165,92,0.3) 100%)`,
                    border: `2px solid ${
                      selectedCard.element 
                        ? elementColors[selectedCard.element as keyof typeof elementColors] 
                        : '#c9a55c'
                    }`,
                    boxShadow: `0 0 30px ${
                      selectedCard.element 
                        ? elementColors[selectedCard.element as keyof typeof elementColors] + '60' 
                        : '#c9a55c60'
                    }`
                  }}
                >
                  <span className="relative z-10">🎴</span>
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/20 to-transparent animate-pulse-subtle" />
                </div>
              </div>

              {/* Card meanings */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold font-['Cinzel'] text-[#c9a55c] mb-3 flex items-center gap-2">
                    <span className="text-2xl">⬆️</span>
                    Όρθια Σημασία
                  </h3>
                  <p className="text-[#e8e0d0] leading-relaxed">
                    {selectedCard.uprightMeaning}
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-bold font-['Cinzel'] text-[#c9a55c] mb-3 flex items-center gap-2">
                    <span className="text-2xl">⬇️</span>
                    Ανάποδη Σημασία
                  </h3>
                  <p className="text-[#e8e0d0] leading-relaxed">
                    {selectedCard.sameUpDownMeaning 
                      ? "Ίδια με την όρθια σημασία" 
                      : selectedCard.reversedMeaning
                    }
                  </p>
                </div>

                {/* Card properties */}
                <div className="flex items-center justify-center gap-4 pt-4">
                  <div className={`px-4 py-2 rounded-full text-sm font-medium border ${
                    selectedCard.isPositive 
                      ? 'bg-emerald-900/30 border-emerald-500/50 text-emerald-300'
                      : 'bg-red-900/30 border-red-500/50 text-red-300'
                  }`}>
                    {selectedCard.isPositive ? '✨ Θετική' : '⚠️ Προσοχή'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Modal backdrop click handler */}
          <div 
            className="absolute inset-0 -z-10" 
            onClick={closeModal}
          />
        </div>
      )}

      <BottomNavigation />
    </div>
  );
}