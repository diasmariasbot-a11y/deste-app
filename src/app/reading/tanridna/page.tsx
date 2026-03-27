'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Shuffle, Eye, Sparkles, User } from 'lucide-react';
import Link from 'next/link';
import { getCardsForReading, getSignificatorCards, getElementColor, TANRIDNA_POSITIONS } from '@/data/cards';
import { toast } from 'sonner';
import type { Card as CardType, DrawnCard } from '@/types/cards';

type ReadingState = 'setup' | 'shuffling' | 'dealing' | 'reading' | 'interpretation';

export default function TanridnaReadingPage() {
  const [readingState, setReadingState] = useState<ReadingState>('setup');
  const [selectedSignificator, setSelectedSignificator] = useState<CardType | null>(null);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
  const [isDealing, setIsDealing] = useState(false);
  const [interpretation, setInterpretation] = useState<string>('');

  const significatorCards = getSignificatorCards();

  const shuffleAndDeal = async () => {
    if (!selectedSignificator) {
      toast.error('Παρακαλώ επιλέξτε πρώτα το πρόσωπό σας');
      return;
    }

    setReadingState('shuffling');
    
    // Simulate shuffling
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setReadingState('dealing');
    setIsDealing(true);

    // Get cards for reading (excluding advisory cards)
    const availableCards = getCardsForReading().filter(card => card.id !== selectedSignificator.id);
    
    // Shuffle cards
    const shuffled = [...availableCards].sort(() => Math.random() - 0.5);
    
    // Draw 27 cards for Tanridna (excluding the center position which is the significator)
    const positions = TANRIDNA_POSITIONS.filter(pos => pos.id !== 'center');
    const newDrawnCards: DrawnCard[] = [];

    // Add significator to center
    newDrawnCards.push({
      card: selectedSignificator,
      position: TANRIDNA_POSITIONS.find(pos => pos.id === 'center')!,
      isReversed: false
    });

    // Add other cards
    for (let i = 0; i < Math.min(26, shuffled.length); i++) {
      newDrawnCards.push({
        card: shuffled[i],
        position: positions[i],
        isReversed: Math.random() > 0.5 // 50% chance of being reversed
      });
    }

    // Animate dealing
    for (let i = 0; i < newDrawnCards.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 200));
      setDrawnCards(prev => [...prev, newDrawnCards[i]]);
    }

    setIsDealing(false);
    setReadingState('reading');
    toast.success('Τα χαρτιά έχουν μοιραστεί! Κάντε κλικ σε κάθε χαρτί για να το γυρίσετε.');
  };

  const flipCard = (cardId: string) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cardId)) {
        newSet.delete(cardId);
      } else {
        newSet.add(cardId);
      }
      return newSet;
    });
  };

  const generateInterpretation = async () => {
    setReadingState('interpretation');
    
    // Simulate AI interpretation (in real app, this would call the Anthropic API)
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const mockInterpretation = `
**Γενική Εικόνα της Κατάστασης:**

Το Tanridna αποκαλύπτει μια περίοδο σημαντικής μετάβασης στη ζωή σας. Τα χαρτιά στο Βορρά δείχνουν ότι οι σκέψεις και επιθυμίες σας επικεντρώνονται σε νέες αρχές και δημιουργικές δυνατότητες.

**Παρελθόν (Δύση):**
Οι εμπειρίες του παρελθόντος σας έχουν διδάξει πολύτιμα μαθήματα. Υπάρχουν ενδείξεις για παλιές προκλήσεις που τώρα βρίσκουν τη λύση τους.

**Παρόν:**
Βρίσκεστε σε σημείο ισορροπίας όπου οι αποφάσεις που θα πάρετε θα καθορίσουν την πορεία των επόμενων μηνών. Η διαίσθησή σας είναι ιδιαίτερα ισχυρή αυτή την περίοδο.

**Μέλλον (Ανατολή):**
Τα χαρτιά προβλέπουν θετικές εξελίξεις, ειδικά σε θέματα που σχετίζονται με την προσωπική και επαγγελματική σας ανάπτυξη. Υπομονή και επιμονή θα αμειφθούν.

**Φόβοι και Ενοχές (Νότος):**
Κάποιοι παλιοί φόβοι προσπαθούν να επηρεάσουν τις αποφάσεις σας. Είναι σημαντικό να τους αντιμετωπίσετε με θάρρος και να μην αφήσετε το παρελθόν να σκιάζει το μέλλον.

**Συμβουλή:**
Εμπιστευτείτε τη διαίσθησή σας και μην φοβάστε να κάνετε τα βήματα που η καρδιά σας σας υπαγορεύει. Η περίοδος που έρχεται φέρνει ευκαιρίες για ανανέωση και ανάπτυξη.
    `;
    
    setInterpretation(mockInterpretation);
  };

  const resetReading = () => {
    setReadingState('setup');
    setSelectedSignificator(null);
    setDrawnCards([]);
    setFlippedCards(new Set());
    setIsDealing(false);
    setInterpretation('');
  };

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
              <h1 className="text-2xl md:text-3xl font-bold text-primary">Tanridna</h1>
              <p className="text-sm text-muted-foreground">Παραδοσιακό ρίξιμο 27 καρτών</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {readingState === 'setup' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="card-mystical">
              <CardHeader>
                <CardTitle className="text-primary flex items-center gap-3">
                  <User className="w-6 h-6" />
                  Επιλέξτε το Πρόσωπό σας (Significator)
                </CardTitle>
                <CardDescription>
                  Επιλέξτε την κάρτα που σας αντιπροσωπεύει βάσει της εμφάνισής σας
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {significatorCards.map((card) => (
                    <Card 
                      key={card.id}
                      className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                        selectedSignificator?.id === card.id 
                          ? 'mystical-glow ring-2 ring-primary' 
                          : 'hover:mystical-glow'
                      } ${getElementColor(card.element)}`}
                      onClick={() => setSelectedSignificator(card)}
                    >
                      <CardHeader className="pb-2">
                        <CardTitle className="text-sm card-title text-center">{card.name}</CardTitle>
                        <CardDescription className="text-xs text-center">
                          {card.category} • {card.element}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <div className="w-full h-16 bg-black/20 rounded-lg border border-white/20 flex items-center justify-center">
                          <span className="text-xl opacity-80">🎴</span>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {selectedSignificator && (
                  <div className="mt-8 text-center">
                    <Button 
                      onClick={shuffleAndDeal}
                      size="lg"
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                    >
                      <Shuffle className="w-5 h-5 mr-2" />
                      Ανακάτεψε και Μοίρασε τα Χαρτιά
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="card-mystical">
              <CardHeader>
                <CardTitle className="text-primary text-lg">Πώς Λειτουργεί το Tanridna</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">1</div>
                  <div>Επιλέγετε το πρόσωπο που σας αντιπροσωπεύει</div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">2</div>
                  <div>Τα χαρτιά ανακατεύονται και μοιράζονται σε 27 θέσεις</div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">3</div>
                  <div>Κάντε κλικ σε κάθε χαρτί για να το γυρίσετε και να δείτε τη σημασία του</div>
                </div>
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">4</div>
                  <div>Λάβετε πλήρη AI ερμηνεία όλου του ρίξματος</div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {readingState === 'shuffling' && (
          <div className="text-center py-12 space-y-4">
            <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <h2 className="text-2xl font-bold text-primary">Ανακάτεμα Καρτών...</h2>
            <p className="text-muted-foreground">Τα χαρτιά περιστρέφονται και ανακατεύονται</p>
          </div>
        )}

        {readingState === 'dealing' && (
          <div className="text-center py-12 space-y-4">
            <div className="inline-block w-16 h-16">
              <div className="w-16 h-16 border-4 border-primary rounded-lg animate-pulse flex items-center justify-center">
                <span className="text-2xl">🎴</span>
              </div>
            </div>
            <h2 className="text-2xl font-bold text-primary">Μοίρασμα Καρτών...</h2>
            <p className="text-muted-foreground">Τα χαρτιά τοποθετούνται στις θέσεις τους</p>
            <div className="text-sm text-primary">
              {drawnCards.length} / 27 κάρτες
            </div>
          </div>
        )}

        {readingState === 'reading' && drawnCards.length > 0 && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-primary mb-2">Το Ρίξιμά σας</h2>
              <p className="text-muted-foreground">Κάντε κλικ σε κάθε χαρτί για να το γυρίσετε</p>
              <div className="mt-4 text-sm text-primary">
                Γυρισμένα χαρτιά: {flippedCards.size} / {drawnCards.length}
              </div>
            </div>

            {/* Tanridna Layout */}
            <div className="bg-black/20 p-6 rounded-lg border border-primary/20 max-w-6xl mx-auto">
              <div className="text-center space-y-4">
                {/* Top row - Βορράς */}
                <div className="text-amber-200 font-semibold text-sm mb-2">ΒΟΡΡΑΣ (Σκέψεις/Επιθυμίες)</div>
                <div className="grid grid-cols-9 gap-2 justify-center">
                  {drawnCards.filter(dc => parseInt(dc.position.id) >= 1 && parseInt(dc.position.id) <= 9).map((drawnCard) => {
                    const isFlipped = flippedCards.has(drawnCard.position.id);
                    return (
                      <div 
                        key={drawnCard.position.id}
                        className="flip-card cursor-pointer"
                        onClick={() => flipCard(drawnCard.position.id)}
                      >
                        <div className={`flip-card-inner w-12 h-16 ${isFlipped ? 'flipped' : ''}`}>
                          <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                            <span className="text-lg">🎴</span>
                          </div>
                          <div className={`flip-card-back p-1 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                            <div className="font-bold text-[8px] leading-tight mb-1">
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-[6px]">⬇️</div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Middle row */}
                <div className="grid grid-cols-9 gap-2 items-center justify-center">
                  {/* Left side - Δύση */}
                  {drawnCards.filter(dc => parseInt(dc.position.id) >= 10 && parseInt(dc.position.id) <= 13).map((drawnCard) => {
                    const isFlipped = flippedCards.has(drawnCard.position.id);
                    return (
                      <div 
                        key={drawnCard.position.id}
                        className="flip-card cursor-pointer"
                        onClick={() => flipCard(drawnCard.position.id)}
                      >
                        <div className={`flip-card-inner w-12 h-16 ${isFlipped ? 'flipped' : ''}`}>
                          <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                            <span className="text-lg">🎴</span>
                          </div>
                          <div className={`flip-card-back p-1 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                            <div className="font-bold text-[8px] leading-tight mb-1">
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-[6px]">⬇️</div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Center - Significator */}
                  <div className={`w-16 h-20 ${getElementColor(selectedSignificator?.element)} rounded border-2 border-primary/70 flex flex-col items-center justify-center p-2 mystical-glow`}>
                    <div className="font-bold text-[10px] text-center leading-tight mb-1">
                      {selectedSignificator?.name}
                    </div>
                    <div className="text-2xl">👤</div>
                  </div>

                  {/* Right side - Ανατολή */}
                  {drawnCards.filter(dc => parseInt(dc.position.id) >= 14 && parseInt(dc.position.id) <= 17).map((drawnCard) => {
                    const isFlipped = flippedCards.has(drawnCard.position.id);
                    return (
                      <div 
                        key={drawnCard.position.id}
                        className="flip-card cursor-pointer"
                        onClick={() => flipCard(drawnCard.position.id)}
                      >
                        <div className={`flip-card-inner w-12 h-16 ${isFlipped ? 'flipped' : ''}`}>
                          <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                            <span className="text-lg">🎴</span>
                          </div>
                          <div className={`flip-card-back p-1 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                            <div className="font-bold text-[8px] leading-tight mb-1">
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-[6px]">⬇️</div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Bottom row - Νότος */}
                <div className="grid grid-cols-9 gap-2 justify-center">
                  {drawnCards.filter(dc => parseInt(dc.position.id) >= 18 && parseInt(dc.position.id) <= 26).map((drawnCard) => {
                    const isFlipped = flippedCards.has(drawnCard.position.id);
                    return (
                      <div 
                        key={drawnCard.position.id}
                        className="flip-card cursor-pointer"
                        onClick={() => flipCard(drawnCard.position.id)}
                      >
                        <div className={`flip-card-inner w-12 h-16 ${isFlipped ? 'flipped' : ''}`}>
                          <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                            <span className="text-lg">🎴</span>
                          </div>
                          <div className={`flip-card-back p-1 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                            <div className="font-bold text-[8px] leading-tight mb-1">
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-[6px]">⬇️</div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="text-amber-200 font-semibold text-sm mt-2">ΝΟΤΟΣ (Φόβοι/Ενοχές)</div>

                <div className="mt-4 flex justify-between text-sm text-purple-300">
                  <div>ΠΑΡΕΛΘΟΝ (Δ)</div>
                  <div>ΜΕΛΛΟΝ (Α)</div>
                </div>
              </div>
            </div>

            {flippedCards.size === drawnCards.length && (
              <div className="text-center">
                <Button 
                  onClick={generateInterpretation}
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  AI Ερμηνεία Ρίξματος
                </Button>
              </div>
            )}
          </div>
        )}

        {readingState === 'interpretation' && (
          <div className="max-w-4xl mx-auto space-y-6">
            {!interpretation ? (
              <div className="text-center py-12 space-y-4">
                <div className="inline-block w-12 h-12 border-3 border-primary border-t-transparent rounded-full animate-spin"></div>
                <h2 className="text-xl font-bold text-primary">AI Ερμηνεία...</h2>
                <p className="text-muted-foreground">Η τεχνητή νοημοσύνη αναλύει το ρίξιμά σας</p>
              </div>
            ) : (
              <>
                <Card className="card-mystical mystical-glow">
                  <CardHeader>
                    <CardTitle className="text-primary text-2xl flex items-center gap-3">
                      <Sparkles className="w-6 h-6" />
                      Ερμηνεία του Ρίξματός σας
                    </CardTitle>
                    <CardDescription>
                      Βασισμένη στην παραδοσιακή σοφία του Deste και τη σύγχρονη AI ανάλυση
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="prose prose-invert max-w-none">
                      <div className="whitespace-pre-line text-foreground leading-relaxed">
                        {interpretation}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="text-center space-y-4">
                  <Button 
                    onClick={resetReading}
                    variant="outline"
                    className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Νέο Ρίξιμο
                  </Button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}