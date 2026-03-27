'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Shuffle, Sparkles, Plus, HelpCircle } from 'lucide-react';
import Link from 'next/link';
import { getCardsForReading, getElementColor, IMPERIAL_CROSS_POSITIONS, POSITIVE_CARDS } from '@/data/cards';
import { toast } from 'sonner';
import type { DrawnCard } from '@/types/cards';

type ReadingState = 'setup' | 'shuffling' | 'dealing' | 'reading' | 'interpretation';

export default function ImperialCrossReadingPage() {
  const [readingState, setReadingState] = useState<ReadingState>('setup');
  const [question, setQuestion] = useState<string>('');
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<Set<string>>(new Set());
  const [, setIsDealing] = useState(false);
  const [interpretation, setInterpretation] = useState<string>('');
  const [finalAnswer, setFinalAnswer] = useState<'yes' | 'no' | null>(null);

  const shuffleAndDeal = async () => {
    if (!question.trim()) {
      toast.error('Παρακαλώ γράψτε την ερώτησή σας');
      return;
    }

    setReadingState('shuffling');
    
    // Simulate shuffling
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setReadingState('dealing');
    setIsDealing(true);

    // Get cards for reading
    const availableCards = getCardsForReading();
    
    // Shuffle cards
    const shuffled = [...availableCards].sort(() => Math.random() - 0.5);
    
    // Draw 10 cards for Imperial Cross
    const positions = IMPERIAL_CROSS_POSITIONS;
    const newDrawnCards: DrawnCard[] = [];

    // Draw cards
    for (let i = 0; i < Math.min(10, shuffled.length); i++) {
      newDrawnCards.push({
        card: shuffled[i],
        position: positions[i],
        isReversed: Math.random() > 0.5 // 50% chance of being reversed
      });
    }

    // Animate dealing
    for (let i = 0; i < newDrawnCards.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 300));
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
    
    // Find the outcome card (position 10)
    const outcomeCard = drawnCards.find(dc => dc.position.id === 'outcome');
    if (!outcomeCard) return;

    // Determine final answer based on card positivity and reversal
    let isPositive = POSITIVE_CARDS.includes(outcomeCard.card.id);
    
    // Handle special cases where reversal changes the meaning
    if (outcomeCard.card.id === 'giatagani' && outcomeCard.isReversed) {
      isPositive = true; // Γιαταγάνι ανάποδα = θετικό
    } else if (['pontikia', 'fidi', 'frokalo', 'psari'].includes(outcomeCard.card.id) && outcomeCard.isReversed) {
      isPositive = true; // Αυτές οι κάρτες ανάποδα γίνονται θετικές
    } else if (isPositive && outcomeCard.isReversed && !outcomeCard.card.sameUpDownMeaning) {
      isPositive = false; // Θετικές κάρτες ανάποδα γίνονται αρνητικές
    }

    setFinalAnswer(isPositive ? 'yes' : 'no');
    
    // Simulate AI interpretation (in real app, this would call the Anthropic API)
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const answerText = isPositive ? 'ΝΑΙ' : 'ΟΧΙ';
    // const answerColor = isPositive ? 'text-emerald-400' : 'text-red-400';
    
    const presentCard = drawnCards.find(dc => dc.position.id === 'present');
    const crossCard = drawnCards.find(dc => dc.position.id === 'cross');
    const crownCard = drawnCards.find(dc => dc.position.id === 'crown');
    const foundationCard = drawnCards.find(dc => dc.position.id === 'foundation');
    const pastCard = drawnCards.find(dc => dc.position.id === 'past');
    const futureCard = drawnCards.find(dc => dc.position.id === 'future');
    const yourselfCard = drawnCards.find(dc => dc.position.id === 'yourself');
    const environmentCard = drawnCards.find(dc => dc.position.id === 'environment');
    const hopesFearsCard = drawnCards.find(dc => dc.position.id === 'hopes_fears');

    const presentMeaning = presentCard?.isReversed && !presentCard.card.sameUpDownMeaning 
      ? presentCard.card.reversedMeaning 
      : presentCard?.card.uprightMeaning || '';

    const outcomeMeaning = outcomeCard.isReversed && !outcomeCard.card.sameUpDownMeaning
      ? outcomeCard.card.reversedMeaning
      : outcomeCard.card.uprightMeaning;

    const conclusionText = isPositive 
      ? `Τα χαρτιά δίνουν μια θετική απάντηση στην ερώτησή σας. Η κάρτα "${outcomeCard.card.name}" ${outcomeCard.isReversed ? 'ανάποδα ' : ''}υποδηλώνει ότι η κατάσταση θα εξελιχθεί υπέρ σας. Εμπιστευτείτε τη διαδικασία και προχωρήστε με αυτοπεποίθηση.`
      : `Τα χαρτιά δίνουν μια αρνητική απάντηση στην ερώτησή σας. Η κάρτα "${outcomeCard.card.name}" ${outcomeCard.isReversed ? 'ανάποδα ' : ''}δείχνει ότι αυτή τη στιγμή οι συνθήκες δεν είναι ευνοϊκές. Ίσως χρειάζεται να αναθεωρήσετε την προσέγγισή σας ή να περιμένετε καλύτερο timing.`;

    const mockInterpretation = `**Ερώτηση:** "${question}"

**Απάντηση: ${answerText}**

**Ανάλυση Αυτοκρατορικού Σταυρού:**

**Παρούσα Κατάσταση (Κέντρο):** ${presentCard?.card.name || 'Άγνωστη'}
${presentCard?.isReversed ? '⬇️' : '⬆️'} ${presentMeaning}

**Εμπόδιο/Βοήθεια:** ${crossCard?.card.name || 'Άγνωστη'}
Αυτό που επηρεάζει άμεσα την κατάσταση${crossCard?.isReversed ? ' (ανάποδα)' : ''}.

**Στεφάνι (Δυνατότητες):** ${crownCard?.card.name || 'Άγνωστη'}
Οι ευκαιρίες και δυνατότητες που υπάρχουν${crownCard?.isReversed ? ' (περιορισμένες)' : ''}.

**Θεμέλιο (Βάση):** ${foundationCard?.card.name || 'Άγνωστη'}
Οι βαθύτερες αιτίες και το υπόβαθρο της κατάστασης.

**Παρελθόν:** ${pastCard?.card.name || 'Άγνωστη'}
Επιρροές από το παρελθόν που διαμορφώνουν την παρούσα κατάσταση.

**Άμεσο Μέλλον:** ${futureCard?.card.name || 'Άγνωστη'}
Τι να περιμένετε στο εγγύς μέλλον.

**Η Στάση σας:** ${yourselfCard?.card.name || 'Άγνωστη'}
Πώς προσεγγίζετε την κατάσταση και τι μπορείτε να αλλάξετε.

**Περιβάλλον:** ${environmentCard?.card.name || 'Άγνωστη'}
Επιρροές από άλλους ανθρώπους και το περιβάλλον σας.

**Επιθυμίες/Φόβοι:** ${hopesFearsCard?.card.name || 'Άγνωστη'}
Οι εσωτερικές σας επιθυμίες και ανησυχίες.

**Τελικό Αποτέλεσμα:** ${outcomeCard.card.name}
${outcomeCard.isReversed ? '⬇️' : '⬆️'} ${outcomeMeaning}

**Συμπέρασμα:**
${conclusionText}`;
    
    setInterpretation(mockInterpretation);
  };

  const resetReading = () => {
    setReadingState('setup');
    setQuestion('');
    setDrawnCards([]);
    setFlippedCards(new Set());
    setIsDealing(false);
    setInterpretation('');
    setFinalAnswer(null);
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
              <h1 className="text-2xl md:text-3xl font-bold text-primary">Αυτοκρατορικός Σταυρός</h1>
              <p className="text-sm text-muted-foreground">Μέθοδος ΝΑΙ/ΟΧΙ με 10 κάρτες</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {readingState === 'setup' && (
          <div className="max-w-2xl mx-auto space-y-8">
            <Card className="card-mystical">
              <CardHeader>
                <CardTitle className="text-primary flex items-center gap-3">
                  <HelpCircle className="w-6 h-6" />
                  Κάντε την Ερώτησή σας
                </CardTitle>
                <CardDescription>
                  Διατυπώστε μια σαφή ερώτηση που μπορεί να απαντηθεί με ΝΑΙ ή ΟΧΙ
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-medium text-primary">
                    Η ερώτησή σας:
                  </label>
                  <textarea 
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="π.χ. Θα βρω νέα εργασία μέσα στους επόμενους 3 μήνες;"
                    className="w-full h-24 p-3 bg-background border border-primary/30 rounded-lg text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div className="text-center">
                  <Button 
                    onClick={shuffleAndDeal}
                    size="lg"
                    disabled={!question.trim()}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50"
                  >
                    <Shuffle className="w-5 h-5 mr-2" />
                    Ρίξε τα Χαρτιά
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="card-mystical">
              <CardHeader>
                <CardTitle className="text-primary text-lg">Συμβουλές για καλή ερώτηση</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="space-y-2">
                  <div className="text-emerald-400 font-medium">✅ Καλές ερωτήσεις:</div>
                  <ul className="text-muted-foreground space-y-1 ml-4">
                    <li>• "Θα βρω αγάπη φέτος;"</li>
                    <li>• "Είναι καλή ιδέα να αλλάξω δουλειά;"</li>
                    <li>• "Θα επιστρέψει το άτομο που αγαπώ;"</li>
                    <li>• "Θα πετύχω το στόχο μου;"</li>
                  </ul>
                </div>
                
                <div className="space-y-2 mt-4">
                  <div className="text-red-400 font-medium">❌ Αποφύγετε:</div>
                  <ul className="text-muted-foreground space-y-1 ml-4">
                    <li>• Ανοιχτές ερωτήσεις ("Τι θα συμβεί;")</li>
                    <li>• Πολλαπλές ερωτήσεις μαζί</li>
                    <li>• Αόριστες ερωτήσεις χωρίς χρονικό όριο</li>
                  </ul>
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
            <div className="text-sm text-primary italic">"{question}"</div>
          </div>
        )}

        {readingState === 'dealing' && (
          <div className="text-center py-12 space-y-4">
            <div className="inline-block w-16 h-16">
              <div className="w-16 h-16 border-4 border-primary rounded-lg animate-pulse flex items-center justify-center">
                <Plus className="w-8 h-8 text-primary" />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-primary">Μοίρασμα Σταυρού...</h2>
            <p className="text-muted-foreground">Τα χαρτιά τοποθετούνται στον Αυτοκρατορικό Σταυρό</p>
            <div className="text-sm text-primary">
              {drawnCards.length} / 10 κάρτες
            </div>
          </div>
        )}

        {readingState === 'reading' && drawnCards.length > 0 && (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-primary mb-2">Αυτοκρατορικός Σταυρός</h2>
              <p className="text-muted-foreground mb-2">Κάντε κλικ σε κάθε χαρτί για να το γυρίσετε</p>
              <div className="text-sm text-primary italic mb-4">"{question}"</div>
              <div className="text-sm text-primary">
                Γυρισμένα χαρτιά: {flippedCards.size} / {drawnCards.length}
              </div>
            </div>

            {/* Imperial Cross Layout */}
            <div className="bg-black/20 p-8 rounded-lg border border-primary/20 max-w-4xl mx-auto">
              <div className="grid grid-cols-7 grid-rows-5 gap-3 place-items-center">
                {/* Row 1 - Crown */}
                <div className="col-start-4 col-end-5 row-start-1 row-end-2">
                  {drawnCards.find(dc => dc.position.id === 'crown') && (() => {
                    const drawnCard = drawnCards.find(dc => dc.position.id === 'crown')!;
                    const isFlipped = flippedCards.has(drawnCard.position.id);
                    return (
                      <div className="flip-card cursor-pointer" onClick={() => flipCard(drawnCard.position.id)}>
                        <div className={`flip-card-inner w-16 h-24 ${isFlipped ? 'flipped' : ''}`}>
                          <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                            <span className="text-2xl">🎴</span>
                          </div>
                          <div className={`flip-card-back p-2 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                            <div className="font-bold text-[10px] leading-tight mb-2">
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-xs">⬇️</div>
                            )}
                            <div className="text-[8px] mt-1 opacity-80">Στεφάνι</div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Row 3 - Cross formation */}
                {/* Past */}
                <div className="col-start-2 col-end-3 row-start-3 row-end-4">
                  {drawnCards.find(dc => dc.position.id === 'past') && (() => {
                    const drawnCard = drawnCards.find(dc => dc.position.id === 'past')!;
                    const isFlipped = flippedCards.has(drawnCard.position.id);
                    return (
                      <div className="flip-card cursor-pointer" onClick={() => flipCard(drawnCard.position.id)}>
                        <div className={`flip-card-inner w-16 h-24 ${isFlipped ? 'flipped' : ''}`}>
                          <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                            <span className="text-2xl">🎴</span>
                          </div>
                          <div className={`flip-card-back p-2 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                            <div className="font-bold text-[10px] leading-tight mb-2">
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-xs">⬇️</div>
                            )}
                            <div className="text-[8px] mt-1 opacity-80">Παρελθόν</div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Present & Cross (overlapping) */}
                <div className="col-start-4 col-end-5 row-start-3 row-end-4 relative">
                  {drawnCards.find(dc => dc.position.id === 'present') && drawnCards.find(dc => dc.position.id === 'cross') && (() => {
                    const presentCard = drawnCards.find(dc => dc.position.id === 'present')!;
                    const crossCard = drawnCards.find(dc => dc.position.id === 'cross')!;
                    const isPresentFlipped = flippedCards.has(presentCard.position.id);
                    const isCrossFlipped = flippedCards.has(crossCard.position.id);
                    
                    return (
                      <div className="relative">
                        {/* Present card */}
                        <div className="flip-card cursor-pointer" onClick={() => flipCard(presentCard.position.id)}>
                          <div className={`flip-card-inner w-16 h-24 ${isPresentFlipped ? 'flipped' : ''}`}>
                            <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                              <span className="text-2xl">🎴</span>
                            </div>
                            <div className={`flip-card-back p-2 text-xs ${getElementColor(presentCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                              <div className="font-bold text-[10px] leading-tight mb-2">
                                {presentCard.card.name}
                              </div>
                              {presentCard.isReversed && (
                                <div className="text-red-300 text-xs">⬇️</div>
                              )}
                              <div className="text-[8px] mt-1 opacity-80">Παρόν</div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Cross card (rotated) */}
                        <div 
                          className="flip-card cursor-pointer absolute inset-0 rotate-45"
                          onClick={() => flipCard(crossCard.position.id)}
                        >
                          <div className={`flip-card-inner w-16 h-24 ${isCrossFlipped ? 'flipped' : ''}`}>
                            <div className="flip-card-front bg-gradient-to-br from-amber-800 to-purple-700 rounded border border-secondary/50 flex items-center justify-center">
                              <span className="text-2xl">🎴</span>
                            </div>
                            <div className={`flip-card-back p-2 text-xs ${getElementColor(crossCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                              <div className="font-bold text-[10px] leading-tight mb-2">
                                {crossCard.card.name}
                              </div>
                              {crossCard.isReversed && (
                                <div className="text-red-300 text-xs">⬇️</div>
                              )}
                              <div className="text-[8px] mt-1 opacity-80">Σταυρωτά</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Future */}
                <div className="col-start-6 col-end-7 row-start-3 row-end-4">
                  {drawnCards.find(dc => dc.position.id === 'future') && (() => {
                    const drawnCard = drawnCards.find(dc => dc.position.id === 'future')!;
                    const isFlipped = flippedCards.has(drawnCard.position.id);
                    return (
                      <div className="flip-card cursor-pointer" onClick={() => flipCard(drawnCard.position.id)}>
                        <div className={`flip-card-inner w-16 h-24 ${isFlipped ? 'flipped' : ''}`}>
                          <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                            <span className="text-2xl">🎴</span>
                          </div>
                          <div className={`flip-card-back p-2 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                            <div className="font-bold text-[10px] leading-tight mb-2">
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-xs">⬇️</div>
                            )}
                            <div className="text-[8px] mt-1 opacity-80">Μέλλον</div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Row 5 - Foundation */}
                <div className="col-start-4 col-end-5 row-start-5 row-end-6">
                  {drawnCards.find(dc => dc.position.id === 'foundation') && (() => {
                    const drawnCard = drawnCards.find(dc => dc.position.id === 'foundation')!;
                    const isFlipped = flippedCards.has(drawnCard.position.id);
                    return (
                      <div className="flip-card cursor-pointer" onClick={() => flipCard(drawnCard.position.id)}>
                        <div className={`flip-card-inner w-16 h-24 ${isFlipped ? 'flipped' : ''}`}>
                          <div className="flip-card-front bg-gradient-to-br from-purple-800 to-amber-700 rounded border border-primary/50 flex items-center justify-center">
                            <span className="text-2xl">🎴</span>
                          </div>
                          <div className={`flip-card-back p-2 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center`}>
                            <div className="font-bold text-[10px] leading-tight mb-2">
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-xs">⬇️</div>
                            )}
                            <div className="text-[8px] mt-1 opacity-80">Θεμέλιο</div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Right column - Staff */}
                {['outcome', 'hopes_fears', 'environment', 'yourself'].map((positionId, index) => {
                  const drawnCard = drawnCards.find(dc => dc.position.id === positionId);
                  if (!drawnCard) return null;
                  
                  const isFlipped = flippedCards.has(drawnCard.position.id);
                  const row = index + 1;
                  const isOutcome = positionId === 'outcome';
                  
                  return (
                    <div key={positionId} className={`col-start-7 col-end-8 row-start-${row} row-end-${row + 1}`}>
                      <div className="flip-card cursor-pointer" onClick={() => flipCard(drawnCard.position.id)}>
                        <div className={`flip-card-inner w-16 h-24 ${isFlipped ? 'flipped' : ''}`}>
                          <div className={`flip-card-front bg-gradient-to-br ${isOutcome ? 'from-emerald-800 to-red-800' : 'from-purple-800 to-amber-700'} rounded border ${isOutcome ? 'border-2 border-secondary' : 'border-primary/50'} flex items-center justify-center`}>
                            <span className="text-2xl">{isOutcome ? '🎯' : '🎴'}</span>
                          </div>
                          <div className={`flip-card-back p-2 text-xs ${getElementColor(drawnCard.card.element)} rounded flex flex-col items-center justify-center text-center ${isOutcome ? 'mystical-glow' : ''}`}>
                            <div className={`font-bold text-[10px] leading-tight mb-2 ${isOutcome ? 'text-secondary' : ''}`}>
                              {drawnCard.card.name}
                            </div>
                            {drawnCard.isReversed && (
                              <div className="text-red-300 text-xs">⬇️</div>
                            )}
                            <div className="text-[8px] mt-1 opacity-80">
                              {positionId === 'outcome' && 'ΑΠΟΤΕΛΕΣΜΑ'}
                              {positionId === 'hopes_fears' && 'Επιθυμίες'}
                              {positionId === 'environment' && 'Περιβάλλον'}
                              {positionId === 'yourself' && 'Εαυτός'}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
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
                  Δείτε την Απάντηση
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
                <h2 className="text-xl font-bold text-primary">Ανάλυση Σταυρού...</h2>
                <p className="text-muted-foreground">Η AI αναλύει το ρίξιμα και καθορίζει την απάντηση</p>
              </div>
            ) : (
              <>
                {/* Final Answer */}
                <Card className={`card-mystical mystical-glow border-2 ${finalAnswer === 'yes' ? 'border-emerald-500/50 bg-emerald-900/20' : 'border-red-500/50 bg-red-900/20'}`}>
                  <CardContent className="p-8 text-center">
                    <div className="space-y-4">
                      <div className="text-6xl font-bold">
                        {finalAnswer === 'yes' ? (
                          <span className="text-emerald-400">ΝΑΙ</span>
                        ) : (
                          <span className="text-red-400">ΟΧΙ</span>
                        )}
                      </div>
                      <div className="text-lg text-muted-foreground italic">
                        "{question}"
                      </div>
                      <div className={`text-sm ${finalAnswer === 'yes' ? 'text-emerald-300' : 'text-red-300'}`}>
                        Βασισμένο στην κάρτα αποτελέσματος: {drawnCards.find(dc => dc.position.id === 'outcome')?.card.name}
                        {drawnCards.find(dc => dc.position.id === 'outcome')?.isReversed ? ' (ανάποδα)' : ''}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Detailed Interpretation */}
                <Card className="card-mystical">
                  <CardHeader>
                    <CardTitle className="text-primary text-xl flex items-center gap-3">
                      <Plus className="w-5 h-5" />
                      Αναλυτική Ερμηνεία
                    </CardTitle>
                    <CardDescription>
                      Πλήρης ανάλυση του Αυτοκρατορικού Σταυρού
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
                    Νέα Ερώτηση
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