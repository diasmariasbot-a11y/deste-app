'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Grid3x3, Plus, Calendar, User } from 'lucide-react';
import Link from 'next/link';

export default function MethodsPage() {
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
              <h1 className="text-2xl md:text-3xl font-bold text-primary">Μέθοδοι Μαντείας</h1>
              <p className="text-sm text-muted-foreground">Παραδοσιακές τεχνικές ρίξματος</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="tanridna" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="tanridna" className="flex items-center gap-2">
              <Grid3x3 className="w-4 h-4" />
              Tanridna
            </TabsTrigger>
            <TabsTrigger value="imperial" className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Αυτοκρατορικός
            </TabsTrigger>
            <TabsTrigger value="preparation" className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Προετοιμασία
            </TabsTrigger>
          </TabsList>

          <TabsContent value="tanridna" className="space-y-8">
            <Card className="card-mystical">
              <CardHeader>
                <CardTitle className="text-primary text-2xl flex items-center gap-3">
                  <Grid3x3 className="w-8 h-8" />
                  Tanridna (27 κάρτες)
                </CardTitle>
                <CardDescription className="text-lg">
                  Η πιο παραδοσιακή και πλήρης μέθοδος μαντείας
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <h3 className="text-xl font-semibold text-primary">Διάταξη Καρτών:</h3>
                  <div className="bg-black/20 p-6 rounded-lg border border-primary/20">
                    <div className="text-center space-y-4">
                      <div className="text-amber-200 font-semibold">ΒΟΡΡΑΣ (Σκέψεις/Επιθυμίες)</div>
                      <div className="grid grid-cols-9 gap-2 text-xs">
                        {Array.from({length: 9}, (_, i) => (
                          <div key={i} className="aspect-square bg-primary/20 border border-primary/40 rounded flex items-center justify-center text-primary font-bold">
                            {23+i <= 25 ? 23+i : i-2}
                          </div>
                        ))}
                      </div>
                      
                      <div className="grid grid-cols-9 gap-2 text-xs items-center">
                        <div className="aspect-square bg-purple-800/30 border border-purple-400 rounded flex items-center justify-center text-purple-300 font-bold">Δ</div>
                        {Array.from({length: 7}, (_, i) => (
                          <div key={i} className="aspect-square bg-primary/20 border border-primary/40 rounded flex items-center justify-center text-primary font-bold">
                            {i < 3 ? 21-i*6 : i === 3 ? 'Π' : 10+i*6-18}
                          </div>
                        ))}
                        <div className="aspect-square bg-purple-800/30 border border-purple-400 rounded flex items-center justify-center text-purple-300 font-bold">Α</div>
                      </div>
                      
                      <div className="grid grid-cols-9 gap-2 text-xs">
                        {Array.from({length: 9}, (_, i) => (
                          <div key={i} className="aspect-square bg-primary/20 border border-primary/40 rounded flex items-center justify-center text-primary font-bold">
                            {26-i <= 18 ? 26-i : 32-i}
                          </div>
                        ))}
                      </div>
                      <div className="text-amber-200 font-semibold">ΝΟΤΟΣ (Φόβοι/Ενοχές)</div>
                      
                      <div className="mt-4 flex justify-between text-sm">
                        <div className="text-purple-300">ΠΑΡΕΛΘΟΝ (Δ)</div>
                        <div className="text-purple-300">ΜΕΛΛΟΝ (Α)</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">Ερμηνεία Θέσεων:</h3>
                  <div className="grid gap-3">
                    <div className="flex gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-primary">Βορράς (πάνω):</span>
                        <span className="text-sm ml-2">Σκέψεις, επιθυμίες, ελπίδες</span>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-primary">Νότος (κάτω):</span>
                        <span className="text-sm ml-2">Φόβοι, ματαιωμένες επιθυμίες, ενοχές</span>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-primary">Δύση (αριστερά):</span>
                        <span className="text-sm ml-2">Παρελθόν</span>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-primary">Ανατολή (δεξιά):</span>
                        <span className="text-sm ml-2">Μέλλον</span>
                      </div>
                    </div>
                    <div className="flex gap-3 p-3 bg-secondary/10 rounded-lg border border-secondary/20">
                      <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0"></div>
                      <div>
                        <span className="font-semibold text-secondary">Κέντρο (Π):</span>
                        <span className="text-sm ml-2">Το πρόσωπο της ερώτησης (εσείς)</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">Ολοκλήρωση:</h3>
                  <div className="bg-amber-900/20 p-4 rounded-lg border border-amber-600/30">
                    <div className="space-y-2 text-sm">
                      <p><span className="font-semibold text-amber-200">Χαρτί Μοίρας:</span> Τοποθετείται 1 κλειστό χαρτί πάνω στο πρόσωπο</p>
                      <p><span className="font-semibold text-amber-200">Συμβουλή:</span> Στο τέλος τραβάτε 1 τζαν τυχαία για καθοδήγηση</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="imperial" className="space-y-8">
            <Card className="card-mystical">
              <CardHeader>
                <CardTitle className="text-primary text-2xl flex items-center gap-3">
                  <Plus className="w-8 h-8" />
                  Αυτοκρατορικός Σταυρός (10 κάρτες)
                </CardTitle>
                <CardDescription className="text-lg">
                  Μέθοδος ΝΑΙ/ΟΧΙ για συγκεκριμένες ερωτήσεις
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <h3 className="text-xl font-semibold text-primary">Διάταξη Καρτών:</h3>
                  <div className="bg-black/20 p-6 rounded-lg border border-primary/20">
                    <div className="text-center space-y-4 max-w-md mx-auto">
                      <div className="flex justify-center">
                        <div className="aspect-square w-16 bg-primary/20 border border-primary/40 rounded flex items-center justify-center text-primary font-bold text-xs">3</div>
                      </div>
                      <div className="text-amber-200 text-sm">Στεφάνι</div>
                      
                      <div className="flex items-center justify-center gap-4">
                        <div className="aspect-square w-16 bg-primary/20 border border-primary/40 rounded flex items-center justify-center text-primary font-bold text-xs">5</div>
                        <div className="relative">
                          <div className="aspect-square w-16 bg-secondary/30 border border-secondary/50 rounded flex items-center justify-center text-secondary font-bold text-xs">1</div>
                          <div className="absolute inset-0 aspect-square w-16 bg-accent/20 border border-accent/40 rounded flex items-center justify-center text-accent font-bold text-xs rotate-45">2</div>
                        </div>
                        <div className="aspect-square w-16 bg-primary/20 border border-primary/40 rounded flex items-center justify-center text-primary font-bold text-xs">6</div>
                      </div>
                      <div className="text-sm flex justify-between">
                        <div className="text-purple-300">Παρελθόν</div>
                        <div className="text-purple-300">Μέλλον</div>
                      </div>
                      
                      <div className="flex justify-center">
                        <div className="aspect-square w-16 bg-primary/20 border border-primary/40 rounded flex items-center justify-center text-primary font-bold text-xs">4</div>
                      </div>
                      <div className="text-amber-200 text-sm">Θεμέλιο</div>

                      <div className="mt-8 grid grid-cols-1 gap-2 max-w-32 mx-auto">
                        <div className="aspect-square bg-accent/20 border border-accent/40 rounded flex items-center justify-center text-accent font-bold text-xs">10</div>
                        <div className="aspect-square bg-accent/20 border border-accent/40 rounded flex items-center justify-center text-accent font-bold text-xs">9</div>
                        <div className="aspect-square bg-accent/20 border border-accent/40 rounded flex items-center justify-center text-accent font-bold text-xs">8</div>
                        <div className="aspect-square bg-accent/20 border border-accent/40 rounded flex items-center justify-center text-accent font-bold text-xs">7</div>
                      </div>
                      <div className="text-amber-200 text-sm">Δεξιά Στήλη</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">Ερμηνεία Θέσεων:</h3>
                  <div className="grid gap-2 text-sm">
                    <div className="p-3 bg-primary/10 rounded-lg"><span className="font-semibold">1-2:</span> Παρούσα κατάσταση + Τι σε σταυρώνει</div>
                    <div className="p-3 bg-primary/10 rounded-lg"><span className="font-semibold">3:</span> Στεφάνι (ελπίδες, δυνατότητες)</div>
                    <div className="p-3 bg-primary/10 rounded-lg"><span className="font-semibold">4:</span> Θεμέλιο (φόβοι, ριζικό)</div>
                    <div className="p-3 bg-primary/10 rounded-lg"><span className="font-semibold">5:</span> Παρελθόν</div>
                    <div className="p-3 bg-primary/10 rounded-lg"><span className="font-semibold">6:</span> Άμεσο μέλλον</div>
                    <div className="p-3 bg-primary/10 rounded-lg"><span className="font-semibold">7:</span> Ο εαυτός σου (στάση, εμπόδιο)</div>
                    <div className="p-3 bg-primary/10 rounded-lg"><span className="font-semibold">8:</span> Περιβάλλον (φίλοι, εχθροί)</div>
                    <div className="p-3 bg-primary/10 rounded-lg"><span className="font-semibold">9:</span> Βούληση (επιθυμίες, φόβοι)</div>
                    <div className="p-3 bg-secondary/10 rounded-lg border border-secondary/20">
                      <span className="font-semibold text-secondary">10:</span> 
                      <span className="text-secondary ml-2">Τι μέλλει γενέσθαι - ΘΕΤΙΚΟ = ΝΑΙ, ΑΡΝΗΤΙΚΟ = ΟΧΙ</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preparation" className="space-y-8">
            <Card className="card-mystical">
              <CardHeader>
                <CardTitle className="text-primary text-2xl flex items-center gap-3">
                  <User className="w-8 h-8" />
                  Προετοιμασία για το Ρίξιμο
                </CardTitle>
                <CardDescription className="text-lg">
                  Βήματα για σωστή εκτέλεση
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">1. Επιλογή Προσώπου (Significator)</h3>
                  <div className="bg-amber-900/20 p-4 rounded-lg border border-amber-600/30">
                    <div className="grid gap-3 text-sm">
                      <div><span className="font-semibold text-amber-200">Έβενος:</span> Μαύρα μαλλιά/μάτια, σκούρο δέρμα</div>
                      <div><span className="font-semibold text-amber-200">Ρουμπίνι:</span> Κοκκινόξανθο/ανοιχτό καστανό</div>
                      <div><span className="font-semibold text-amber-200">Σμαράγδι:</span> Σκούρο καστανό, καστανά μάτια</div>
                      <div><span className="font-semibold text-amber-200">Διαμάντι:</span> Ξανθό, γαλανά μάτια</div>
                    </div>
                    <div className="mt-4 p-3 bg-primary/10 rounded border border-primary/20">
                      <p className="text-sm"><span className="font-semibold text-primary">Για τη Maria:</span> Σκούρο καστανό μαλλιά → <span className="text-emerald-400">Σμαράγδι</span> → Χανούμισσα Mida (νεαρή) ή Σουλτάνα Parsadra (ωριμότερη)</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">2. Προετοιμασία Τράπουλας</h3>
                  <div className="space-y-3">
                    <div className="flex gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">1</div>
                      <div>Αφαίρεσε τα 3 διαφημιστικά χαρτιά</div>
                    </div>
                    <div className="flex gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">2</div>
                      <div>Αφαίρεσε τα 4 Τζαν Στοιχείων (μόνο για συμβουλή)</div>
                    </div>
                    <div className="flex gap-3 p-3 bg-primary/10 rounded-lg border border-primary/20">
                      <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">3</div>
                      <div>Επέλεξε και βάλε το πρόσωπό σου ανοιχτό στο κέντρο</div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">3. Ανακάτεμα</h3>
                  <div className="bg-secondary/10 p-4 rounded-lg border border-secondary/20">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-8 h-8 rounded-full bg-secondary/30 flex items-center justify-center">
                        <span className="text-xl">🔄</span>
                      </div>
                      <div className="font-semibold text-secondary">Περιστροφικό Ανακάτεμα</div>
                    </div>
                    <p className="text-sm">Ανακατέψτε τα χαρτιά <span className="font-semibold text-secondary">κυκλικά στο τραπέζι, δεξιόστροφα</span>. Αυτό εξασφαλίζει ότι μερικά χαρτιά θα είναι ανάποδα.</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-primary">4. Ιδανική Μέρα</h3>
                  <div className="bg-gradient-to-r from-purple-900/30 to-amber-900/20 p-4 rounded-lg border border-primary/30">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-6 h-6 text-primary" />
                      <div>
                        <div className="font-semibold text-primary">Παρασκευή - Η Μέρα του Deste</div>
                        <div className="text-sm text-muted-foreground">Παραδοσιακά, η Παρασκευή θεωρείται η πιο ισχυρή μέρα για μαντεία με Deste</div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}