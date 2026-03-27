'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Upload, Camera, Eye, Sparkles, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

type AnalysisState = 'idle' | 'uploading' | 'analyzing' | 'complete';

export default function PhotoReadingPage() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [interpretation, setInterpretation] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Παρακαλώ επιλέξτε μια έγκυρη εικόνα');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('Η εικόνα είναι πολύ μεγάλη. Μέγιστο μέγεθος: 10MB');
      return;
    }

    setAnalysisState('uploading');
    
    // Create image preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setAnalysisState('analyzing');
    await analyzeImage(file);
  };

  const analyzeImage = async (file: File) => {
    try {
      // In a real implementation, you would:
      // 1. Upload the image to your backend
      // 2. Use Anthropic's vision API to analyze the image
      // 3. Parse the identified cards and positions
      // 4. Generate interpretation

      // For demo purposes, simulate the analysis
      await new Promise(resolve => setTimeout(resolve, 4000));

      const mockAnalysis = `
**AI Ανάλυση Φωτογραφίας Ρίξματος**

**Αναγνωρισμένη Μέθοδος:** Αυτοκρατορικός Σταυρός (10 κάρτες)

**Αναγνωρισμένες Κάρτες:**

🎴 **Θέση 1 (Κέντρο):** Ήλιος - Όρθιο
- *Λύση κάθε προβλήματος*

🎴 **Θέση 2 (Σταυρωτά):** Στρόβιλος εβένου - Ανάποδα 
- *Κουράγιο απαιτείται αλλά η λύπη θα περάσει*

🎴 **Θέση 3 (Στεφάνι):** Άστρα - Όρθιο
- *Λάμψη, δημοσιότητα, θρίαμβος*

🎴 **Θέση 4 (Θεμέλιο):** Καρδιά - Όρθιο
- *Αγάπη, έρωτας*

🎴 **Θέση 5 (Παρελθόν):** Δρόμος - Όρθιο
- *Αναπάντεχη ευκαιρία, νέος δρόμος, επιτυχία*

🎴 **Θέση 6 (Μέλλον):** Βέρα - Όρθιο
- *Αρραβώνας, γάμος*

🎴 **Θέση 7 (Εαυτός):** Κλειδί - Όρθιο
- *Αισιοδοξία, βγαίνεις από μοναξιά*

🎴 **Θέση 8 (Περιβάλλον):** Κήποι - Όρθιο
- *Νέα σχέση/γνωριμία, επιστροφή αγαπημένου*

🎴 **Θέση 9 (Βούληση):** Άνθη - Όρθιο
- *Ελπίδα, αισιοδοξία, όλα καλά*

🎴 **Θέση 10 (Αποτέλεσμα):** Μέγα Διαμάντι - Όρθιο
- *Χρυσός, λεφτά, πλούτος* → **ΝΑΙ!**

---

**Ολοκληρωμένη Ερμηνεία:**

Το ρίξιμά σας αποκαλύπτει μια εξαιρετικά θετική περίοδο που έρχεται στη ζωή σας! Ο Ήλιος στο κέντρο δείχνει ότι όλα τα προβλήματα που σας απασχολούν θα βρουν τη λύση τους.

**Η κατάσταση:** Παρόλο που υπάρχουν κάποιες δυσκολίες (Στρόβιλος εβένου ανάποδα), αυτές είναι παροδικές και με κουράγιο θα τις ξεπεράσετε.

**Δυνατότητες:** Τα Άστρα στο στεφάνι προβλέπουν λάμψη και αναγνώριση. Κάτι που κάνετε θα φέρει δημοσιότητα ή επιτυχία.

**Συναισθηματικά θεμέλια:** Η Καρδιά δείχνει ότι η αγάπη είναι η βάση όλων των εξελίξεων.

**Πορεία:** Από έναν καινούργιο δρόμο που ήρθε αναπάντεχα (παρελθόν), θα οδηγηθείτε σε δέσμευση ή γάμο (μέλλον).

**Εσωτερική στάση:** Το Κλειδί δείχνει ότι η αισιοδοξία σας θα σας βγάλει από κάθε μοναξιά.

**Περιβάλλον:** Οι Κήποι υπόσχονται νέες γνωριμίες και επανασυνδέσεις.

**Επιθυμίες:** Τα Άνθη επιβεβαιώνουν την αισιοδοξία σας - όλα πηγαίνουν καλά.

**Τελικό Αποτέλεσμα:** Το Μέγα Διαμάντι δίνει ένα ηχηρό **ΝΑΙ** στην ερώτησή σας, με πρόβλεψη για οικονομική ανάκαμψη και υλικά αγαθά.

**Συμβουλή:** Συνεχίστε με αυτοπεποίθηση την πορεία σας. Το σύμπαν εργάζεται υπέρ σας και όλα τα σημάδια δείχνουν προς θετικές εξελίξεις!
      `;

      setInterpretation(mockAnalysis);
      setAnalysisState('complete');
      toast.success('Η ανάλυση ολοκληρώθηκε!');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Σφάλμα κατά την ανάλυση της εικόνας');
      setAnalysisState('idle');
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const reset = () => {
    setAnalysisState('idle');
    setUploadedImage(null);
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
              <h1 className="text-2xl md:text-3xl font-bold text-primary">AI Ερμηνεία Φωτογραφίας</h1>
              <p className="text-sm text-muted-foreground">Ανεβάστε φωτογραφία του ρίξματός σας</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {analysisState === 'idle' && (
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Upload Area */}
            <Card className="card-mystical mystical-glow">
              <CardHeader>
                <CardTitle className="text-primary text-2xl flex items-center gap-3">
                  <Camera className="w-6 h-6" />
                  Ανεβάστε Φωτογραφία Ρίξματος
                </CardTitle>
                <CardDescription className="text-lg">
                  Η AI θα αναγνωρίσει τις κάρτες και θα σας δώσει πλήρη ερμηνεία
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div 
                  className="border-2 border-dashed border-primary/50 rounded-lg p-12 text-center cursor-pointer hover:border-primary/70 hover:bg-primary/5 transition-all duration-300"
                  onClick={triggerFileInput}
                >
                  <Upload className="w-16 h-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-primary mb-2">
                    Κάντε κλικ για ανέβασμα φωτογραφίας
                  </h3>
                  <p className="text-muted-foreground">
                    Υποστηρίζονται JPG, PNG, WebP (μέγιστο 10MB)
                  </p>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                <div className="text-center">
                  <Button 
                    onClick={triggerFileInput}
                    size="lg"
                    className="bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    <Upload className="w-5 h-5 mr-2" />
                    Επιλέξτε Φωτογραφία
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card className="card-mystical">
              <CardHeader>
                <CardTitle className="text-primary flex items-center gap-3">
                  <Eye className="w-5 h-5" />
                  Συμβουλές για καλύτερα αποτελέσματα
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <h4 className="font-semibold text-amber-200">✅ Καλή φωτογραφία:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Καλός φωτισμός</li>
                      <li>• Κάρτες ευκρινείς και ορατές</li>
                      <li>• Λήψη από πάνω (top-down)</li>
                      <li>• Σταθερή εικόνα χωρίς κίνηση</li>
                      <li>• Κάρτες ξεχωρίζουν από το φόντο</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-red-300">❌ Αποφύγετε:</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• Θολές ή σκοτεινές φωτογραφίες</li>
                      <li>• Κάρτες που επικαλύπτονται</li>
                      <li>• Πολύ κλειστό ή πολύ μακρινό πλάνο</li>
                      <li>• Σκιές πάνω στις κάρτες</li>
                      <li>• Ανακατεμένη διάταξη</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Feature Highlight */}
            <Card className="bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/30">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/20 rounded-full">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-primary mb-2">Πρωτοποριακή Τεχνολογία</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Η προηγμένη AI του Deste μπορεί να αναγνωρίσει κάρτες, να καταλάβει τη μέθοδο ρίξματος 
                      (Tanridna ή Αυτοκρατορικός Σταυρός), να εντοπίσει αν κάρτες είναι ανάποδα, και να δώσει 
                      πλήρη παραδοσιακή ερμηνεία με σύγχρονη τεχνητή νοημοσύνη.
                    </p>
                    <div className="mt-3 text-sm text-primary font-medium">
                      Το μέλλον του μαντείου είναι εδώ! 🔮
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {analysisState === 'uploading' && (
          <div className="text-center py-12 space-y-4">
            <div className="inline-block w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <h2 className="text-2xl font-bold text-primary">Ανέβασμα Φωτογραφίας...</h2>
            <p className="text-muted-foreground">Η εικόνα σας μεταφορτώνεται</p>
          </div>
        )}

        {analysisState === 'analyzing' && (
          <div className="max-w-2xl mx-auto">
            <Card className="card-mystical">
              <CardContent className="p-8 text-center space-y-6">
                {uploadedImage && (
                  <div className="relative">
                    <img 
                      src={uploadedImage} 
                      alt="Ανεβασμένη φωτογραφία ρίξματος" 
                      className="w-full max-w-md mx-auto rounded-lg border-2 border-primary/30"
                    />
                    <div className="absolute inset-0 bg-primary/20 rounded-lg flex items-center justify-center">
                      <div className="bg-background/80 p-4 rounded-full border border-primary">
                        <Eye className="w-8 h-8 text-primary animate-pulse" />
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="space-y-2">
                  <h2 className="text-2xl font-bold text-primary">AI Ανάλυση σε εξέλιξη...</h2>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="animate-pulse">🔍 Αναγνώριση καρτών...</div>
                    <div className="animate-pulse" style={{animationDelay: '0.5s'}}>📍 Εντοπισμός θέσεων...</div>
                    <div className="animate-pulse" style={{animationDelay: '1s'}}>🔄 Έλεγχος αναποδιάς...</div>
                    <div className="animate-pulse" style={{animationDelay: '1.5s'}}>🎯 Καθορισμός μεθόδου...</div>
                    <div className="animate-pulse" style={{animationDelay: '2s'}}>✨ Δημιουργία ερμηνείας...</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {analysisState === 'complete' && (
          <div className="max-w-4xl mx-auto space-y-8">
            <Card className="card-mystical mystical-glow">
              <CardHeader>
                <CardTitle className="text-primary text-2xl flex items-center gap-3">
                  <Sparkles className="w-6 h-6" />
                  AI Ερμηνεία Φωτογραφίας
                </CardTitle>
                <CardDescription>
                  Βασισμένη στην παραδοσιακή σοφία του Deste και προηγμένη AI ανάλυση
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {uploadedImage && (
                  <div className="text-center">
                    <img 
                      src={uploadedImage} 
                      alt="Αναλυμένη φωτογραφία ρίξματος" 
                      className="max-w-sm mx-auto rounded-lg border border-primary/30"
                    />
                  </div>
                )}
                
                <div className="prose prose-invert max-w-none">
                  <div className="whitespace-pre-line text-foreground leading-relaxed">
                    {interpretation}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center space-x-4">
              <Button 
                onClick={reset}
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                Νέα Ανάλυση
              </Button>
              <Link href="/">
                <Button 
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                >
                  Πίσω στην Αρχική
                </Button>
              </Link>
            </div>
          </div>
        )}

        {/* Warning */}
        <Card className="max-w-2xl mx-auto mt-8 border-amber-600/30 bg-amber-900/10">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-amber-400 mt-0.5 flex-shrink-0" />
              <div className="text-sm">
                <p className="text-amber-200 font-medium mb-1">Σημείωση:</p>
                <p className="text-amber-100/80">
                  Η AI ερμηνεία αποτελεί εργαλείο καθοδήγησης και δεν αντικαθιστά την προσωπική κρίση. 
                  Χρησιμοποιήστε την με σοφία και πάντα εμπιστευτείτε τη διαίσθησή σας.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}