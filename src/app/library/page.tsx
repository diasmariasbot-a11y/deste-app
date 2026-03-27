'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card as UICard, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Crown, Sword, Heart, Diamond } from 'lucide-react';
import Link from 'next/link';
import { getCardsByCategory, getElementColor } from '@/data/cards';
import type { CardCategory, Card } from '@/types/cards';
import { LucideIcon } from 'lucide-react';

const categoryIcons: Record<CardCategory, LucideIcon> = {
  'Πασάδες': Crown,
  'Σουλτάνοι': Crown,
  'Χανούμισσες': Heart,
  'Σουλτάνες': Heart,
  'Άλογα': Sword,
  'Τζαν Mag': Diamond,
  'Τζαν Στοιχείων': Diamond,
  'Βασικά Σύμβολα': Diamond,
  'Σχήματα': Sword
};

export default function LibraryPage() {
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);

  const personCategories: CardCategory[] = ['Πασάδες', 'Σουλτάνοι', 'Χανούμισσες', 'Σουλτάνες', 'Άλογα', 'Τζαν Mag', 'Τζαν Στοιχείων'];
  const symbolCategories: CardCategory[] = ['Βασικά Σύμβολα', 'Σχήματα'];

  const renderCardGrid = (cards: Card[]) => (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = categoryIcons[card.category];
        return (
          <UICard 
            key={card.id} 
            className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:mystical-glow ${getElementColor(card.element)}`}
            onClick={() => setSelectedCard(card)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Icon className="w-4 h-4 text-current opacity-70" />
                {card.element && (
                  <span className="text-xs opacity-70">{card.element}</span>
                )}
              </div>
              <CardTitle className="text-lg card-title text-center">{card.name}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="w-full h-24 bg-black/20 rounded-lg border border-white/20 flex items-center justify-center mb-3">
                <span className="text-2xl opacity-80">🎴</span>
              </div>
              <CardDescription className="text-center text-xs">
                {card.category}
              </CardDescription>
            </CardContent>
          </UICard>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen reading-layout">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-900/30 to-amber-900/20 border-b border-primary/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Πίσω
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-primary">Βιβλιοθήκη Καρτών</h1>
              <p className="text-sm text-muted-foreground">Όλες οι 65 κάρτες του Deste</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="persons" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="persons" className="flex items-center gap-2">
              <Crown className="w-4 h-4" />
              Πρόσωπα (26)
            </TabsTrigger>
            <TabsTrigger value="symbols" className="flex items-center gap-2">
              <Diamond className="w-4 h-4" />
              Σύμβολα (39)
            </TabsTrigger>
          </TabsList>

          <TabsContent value="persons" className="space-y-8">
            {personCategories.map(category => {
              const cards = getCardsByCategory(category);
              if (cards.length === 0) return null;
              
              return (
                <div key={category} className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary border-b border-primary/20 pb-2">
                    {category} ({cards.length})
                  </h3>
                  {renderCardGrid(cards)}
                </div>
              );
            })}
          </TabsContent>

          <TabsContent value="symbols" className="space-y-8">
            {symbolCategories.map(category => {
              const cards = getCardsByCategory(category);
              if (cards.length === 0) return null;
              
              return (
                <div key={category} className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary border-b border-primary/20 pb-2">
                    {category} ({cards.length})
                  </h3>
                  {renderCardGrid(cards)}
                </div>
              );
            })}
          </TabsContent>
        </Tabs>

        {/* Card Detail Modal */}
        {selectedCard && (
          <div 
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedCard(null)}
          >
            <UICard 
              className={`max-w-md w-full card-mystical mystical-glow ${getElementColor(selectedCard.element)}`}
              onClick={(e) => e.stopPropagation()}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setSelectedCard(null)}
                    className="text-current hover:text-current/80"
                  >
                    ✕
                  </Button>
                  {selectedCard.element && (
                    <span className="text-sm opacity-80">{selectedCard.element}</span>
                  )}
                </div>
                <CardTitle className="card-title text-2xl text-center">
                  {selectedCard.name}
                </CardTitle>
                <CardDescription className="text-center">
                  {selectedCard.category}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="w-40 h-60 mx-auto bg-black/30 rounded-lg border-2 border-white/30 flex items-center justify-center">
                  <span className="text-6xl opacity-80">🎴</span>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-amber-200 mb-2 flex items-center gap-2">
                      <span className="text-lg">⬆️</span>
                      Όρθια Σημασία:
                    </h4>
                    <p className="text-sm leading-relaxed">{selectedCard.uprightMeaning}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-amber-200 mb-2 flex items-center gap-2">
                      <span className="text-lg">⬇️</span>
                      Ανάποδη Σημασία:
                    </h4>
                    <p className="text-sm leading-relaxed">
                      {selectedCard.sameUpDownMeaning 
                        ? "Ίδια με την όρθια σημασία" 
                        : selectedCard.reversedMeaning
                      }
                    </p>
                  </div>

                  <div className="flex items-center justify-center pt-4">
                    <div className={`px-3 py-1 rounded-full text-xs border ${
                      selectedCard.isPositive 
                        ? 'bg-emerald-900/30 border-emerald-500/50 text-emerald-300'
                        : 'bg-red-900/30 border-red-500/50 text-red-300'
                    }`}>
                      {selectedCard.isPositive ? 'Θετική Κάρτα' : 'Αρνητική Κάρτα'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </UICard>
          </div>
        )}
      </div>
    </div>
  );
}