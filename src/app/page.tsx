'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card as UICard, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BookOpen, 
  Sparkles, 
  Camera, 
  Calendar,
  Moon,
  Star,
  Zap
} from 'lucide-react';
import Link from 'next/link';
import { CARDS } from '@/data/cards';
import type { Card } from '@/types/cards';

export default function HomePage() {
  const [dailyCard, setDailyCard] = useState<Card | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get daily card based on date
    const today = new Date();
    const dayOfYear = Math.floor((today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) / (1000 * 60 * 60 * 24));
    const cardIndex = dayOfYear % CARDS.length;
    const selectedCard = CARDS[cardIndex];
    
    setDailyCard(selectedCard);
    setIsLoading(false);
  }, []);

  const isSpecialDay = new Date().getDay() === 5; // Friday

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-purple-950/20 to-background">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-purple-900/30 to-amber-900/20 border-b border-primary/20">
        <div className="absolute inset-0 bg-[url('/mystical-bg.jpg')] opacity-5"></div>
        <div className="relative container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-2 tracking-wider">
              DESTE
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-4">
              Η Τράπουλα της Κατίνας
            </p>
            <div className="w-32 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-4"></div>
            <p className="text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Ανακαλύψτε τα μυστήρια του μέλλοντος με την αρχαία τέχνη του μαντείου.
              Η παραδοσιακή τράπουλα που κρύβει τη σοφία αιώνων.
            </p>
            {isSpecialDay && (
              <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-primary/20 rounded-full border border-primary/30">
                <Star className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-medium text-primary">
                  Σήμερα είναι Παρασκευή - Η Μέρα του Deste!
                </span>
                <Star className="w-4 h-4 text-primary animate-pulse" />
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8">
            <TabsTrigger value="daily" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Ημέρας</span>
            </TabsTrigger>
            <TabsTrigger value="library" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Βιβλιοθήκη</span>
            </TabsTrigger>
            <TabsTrigger value="reading" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Ρίξιμο</span>
            </TabsTrigger>
            <TabsTrigger value="methods" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span className="hidden sm:inline">Μέθοδοι</span>
            </TabsTrigger>
            <TabsTrigger value="photo" className="flex items-center gap-2">
              <Camera className="w-4 h-4" />
              <span className="hidden sm:inline">Φωτο AI</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-primary mb-2 flex items-center justify-center gap-2">
                <Moon className="w-6 h-6" />
                Κάρτα της Ημέρας
              </h2>
              <p className="text-muted-foreground">
                {isSpecialDay 
                  ? "Σήμερα η ενέργεια του Deste είναι ιδιαίτερα ισχυρή!"
                  : "Η καθοδήγηση για τη σημερινή μέρα"
                }
              </p>
            </div>

            {isLoading ? (
              <div className="text-center py-12">
                <div className="inline-block w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-muted-foreground">Τα χαρτιά αποκαλύπτουν...</p>
              </div>
            ) : dailyCard ? (
              <UICard className="max-w-md mx-auto card-mystical hover:mystical-glow transition-all duration-300">
                <CardHeader className="text-center pb-4">
                  <CardTitle className="card-title text-2xl">{dailyCard.name}</CardTitle>
                  <CardDescription className="text-amber-200/80">
                    {dailyCard.category}
                    {dailyCard.element && ` • ${dailyCard.element}`}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="w-32 h-48 mx-auto bg-gradient-to-br from-purple-800 to-amber-700 rounded-lg border-2 border-primary/50 flex items-center justify-center">
                    <span className="text-4xl">🎴</span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-amber-200">Σημασία:</p>
                    <p className="text-foreground leading-relaxed">
                      {dailyCard.uprightMeaning}
                    </p>
                  </div>
                  {isSpecialDay && (
                    <div className="mt-4 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <p className="text-xs text-primary font-medium">
                        Ειδικό μήνυμα Παρασκευής: Η ενέργεια αυτής της κάρτας είναι σήμερα διπλάσια!
                      </p>
                    </div>
                  )}
                </CardContent>
              </UICard>
            ) : null}
          </TabsContent>

          <TabsContent value="library" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-primary mb-2">Βιβλιοθήκη Καρτών</h2>
              <p className="text-muted-foreground">
                Εξερευνήστε όλες τις 65 κάρτες του Deste
              </p>
            </div>
            
            <div className="text-center">
              <Link href="/library">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  <BookOpen className="w-5 h-5 mr-2" />
                  Περιηγηθείτε στη Βιβλιοθήκη
                </Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="reading" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-primary mb-2">Ψηφιακό Ρίξιμο</h2>
              <p className="text-muted-foreground">
                Ρίξτε τα χαρτιά ψηφιακά για πλήρη ερμηνεία
              </p>
            </div>
            
            <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
              <Link href="/reading/tanridna">
                <UICard className="card-mystical hover:mystical-glow transition-all duration-300 cursor-pointer">
                  <CardHeader>
                    <CardTitle className="text-primary">Tanridna</CardTitle>
                    <CardDescription>27 κάρτες - Πλήρης ανάλυση</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Η παραδοσιακή μέθοδος που αποκαλύπτει παρελθόν, παρόν και μέλλον
                    </p>
                  </CardContent>
                </UICard>
              </Link>

              <Link href="/reading/imperial-cross">
                <UICard className="card-mystical hover:mystical-glow transition-all duration-300 cursor-pointer">
                  <CardHeader>
                    <CardTitle className="text-primary">Αυτοκρατορικός Σταυρός</CardTitle>
                    <CardDescription>10 κάρτες - ΝΑΙ/ΟΧΙ</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Ιδανικό για συγκεκριμένες ερωτήσεις που χρειάζονται απάντηση
                    </p>
                  </CardContent>
                </UICard>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="methods" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-primary mb-2">Μέθοδοι Μαντείας</h2>
              <p className="text-muted-foreground">
                Μάθετε τις παραδοσιακές τεχνικές ρίξματος
              </p>
            </div>
            
            <div className="text-center">
              <Link href="/methods">
                <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                  <Zap className="w-5 h-5 mr-2" />
                  Δείτε τις Μεθόδους
                </Button>
              </Link>
            </div>
          </TabsContent>

          <TabsContent value="photo" className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-primary mb-2">AI Ερμηνεία Φωτογραφίας</h2>
              <p className="text-muted-foreground">
                Ανεβάστε φωτογραφία του ρίξματός σας για AI ερμηνεία
              </p>
            </div>
            
            <div className="text-center">
              <Link href="/photo-reading">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                  <Camera className="w-5 h-5 mr-2" />
                  Ερμηνεία με AI
                </Button>
              </Link>
            </div>
            
            <div className="max-w-2xl mx-auto">
              <UICard className="card-mystical">
                <CardContent className="p-6">
                  <div className="flex items-start gap-3">
                    <Star className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-primary mb-2">Killer Feature!</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        Φωτογραφίστε το πραγματικό σας ρίξιμο με τις φυσικές κάρτες και η AI 
                        θα αναγνωρίσει τις κάρτες, τις θέσεις τους και θα σας δώσει πλήρη ερμηνεία!
                      </p>
                    </div>
                  </div>
                </CardContent>
              </UICard>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}