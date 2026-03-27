'use client';

import { useState, useRef } from 'react';
import { ArrowLeft, Upload, Camera, Eye, Sparkles, AlertCircle, X } from 'lucide-react';
import Link from 'next/link';
import { BottomNavigation } from '@/components/BottomNavigation';

type AnalysisState = 'idle' | 'uploading' | 'analyzing' | 'complete';

export default function PhotoReadingPage() {
  const [analysisState, setAnalysisState] = useState<AnalysisState>('idle');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [interpretation, setInterpretation] = useState<string>('');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Παρακαλώ επιλέξτε μια έγκυρη εικόνα');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('Η εικόνα είναι πολύ μεγάλη. Μέγιστο μέγεθος: 10MB');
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
    await analyzeImage();
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
    
    const file = event.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragOver(false);
  };

  const analyzeImage = async () => {
    try {
      // Simulate analysis time
      await new Promise(resolve => setTimeout(resolve, 4000));

      const mockAnalysis = `**AI Ανάλυση Φωτογραφίας Ρίξματος**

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

**Συμβουλή:** Συνεχίστε με αυτοπεποίθηση την πορεία σας. Το σύμπαν εργάζεται υπέρ σας και όλα τα σημάδια δείχνουν προς θετικές εξελίξεις!`;

      setInterpretation(mockAnalysis);
      setAnalysisState('complete');
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Σφάλμα κατά την ανάλυση της εικόνας');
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
    <div className="min-h-screen pb-20">
      {/* Hero Header */}
      <div className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            background: `
              radial-gradient(circle at 60% 40%, rgba(107,33,168,0.4) 0%, transparent 50%),
              radial-gradient(circle at 40% 80%, rgba(201,165,92,0.3) 0%, transparent 50%),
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
                  AI Ερμηνεία Φωτογραφίας
                </h1>
                <p className="text-[#e8e0d0] opacity-80">
                  Φωτογραφίστε το ρίξιμό σας και λάβετε έξυπνη ερμηνεία
                </p>
              </div>
            </div>

            {/* Floating mystical elements */}
            <div className="absolute top-16 right-10 opacity-20 animate-float">
              <div className="text-4xl">📸</div>
            </div>
            <div className="absolute top-32 left-16 opacity-15 animate-float" style={{animationDelay: '2s'}}>
              <div className="text-3xl">🔍</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {analysisState === 'idle' && (
            <div className="space-y-8">
              {/* Upload Area */}
              <div className="card-mystical">
                <div className="p-8">
                  <div className="text-center mb-8">
                    <Camera className="w-16 h-16 text-[#c9a55c] mx-auto mb-4 animate-pulse-subtle" />
                    <h2 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c] mb-2">
                      Ανεβάστε Φωτογραφία Ρίξματος
                    </h2>
                    <p className="text-[#e8e0d0] opacity-80">
                      Η AI θα αναγνωρίσει τις κάρτες και θα σας δώσει πλήρη ερμηνεία
                    </p>
                  </div>

                  {/* Drag & Drop Zone */}
                  <div 
                    className={`relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
                      isDragOver 
                        ? 'border-[#c9a55c] bg-[#c9a55c]/5 scale-105' 
                        : 'border-[#c9a55c]/50 hover:border-[#c9a55c]/70 hover:bg-[#c9a55c]/5'
                    }`}
                    onClick={triggerFileInput}
                    onDrop={handleDrop}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                  >
                    {/* Animated border effect */}
                    <div 
                      className={`absolute inset-0 rounded-xl transition-all duration-500 ${
                        isDragOver 
                          ? 'animate-glow' 
                          : ''
                      }`} 
                      style={{
                        background: isDragOver 
                          ? 'linear-gradient(90deg, transparent, rgba(201,165,92,0.3), transparent)' 
                          : 'none'
                      }}
                    />
                    
                    <div className="relative z-10">
                      <Upload className="w-20 h-20 text-[#c9a55c] mx-auto mb-6 transition-all duration-300 hover:scale-110" />
                      <h3 className="text-xl font-bold font-['Cinzel'] text-[#c9a55c] mb-2">
                        {isDragOver ? 'Αφήστε την εικόνα εδώ' : 'Σύρετε & αφήστε την εικόνα'}
                      </h3>
                      <p className="text-[#e8e0d0] opacity-70 mb-4">
                        ή κάντε κλικ για επιλογή αρχείου
                      </p>
                      <p className="text-sm text-[#e8e0d0] opacity-50">
                        Υποστηρίζονται JPG, PNG, WebP (μέγιστο 10MB)
                      </p>
                    </div>

                    {/* Mystical corner decorations */}
                    <div className="absolute top-4 left-4 opacity-30">
                      <svg width="20" height="20" viewBox="0 0 20 20" className="text-[#c9a55c]">
                        <path fill="currentColor" d="M10 0L12 6H20L14 10L16 16L10 12L4 16L6 10L0 6H8L10 0Z" />
                      </svg>
                    </div>
                    <div className="absolute top-4 right-4 opacity-30">
                      <svg width="20" height="20" viewBox="0 0 20 20" className="text-[#c9a55c]">
                        <path fill="currentColor" d="M10 0L12 6H20L14 10L16 16L10 12L4 16L6 10L0 6H8L10 0Z" />
                      </svg>
                    </div>
                    <div className="absolute bottom-4 left-4 opacity-30">
                      <svg width="20" height="20" viewBox="0 0 20 20" className="text-[#c9a55c]">
                        <path fill="currentColor" d="M10 0L12 6H20L14 10L16 16L10 12L4 16L6 10L0 6H8L10 0Z" />
                      </svg>
                    </div>
                    <div className="absolute bottom-4 right-4 opacity-30">
                      <svg width="20" height="20" viewBox="0 0 20 20" className="text-[#c9a55c]">
                        <path fill="currentColor" d="M10 0L12 6H20L14 10L16 16L10 12L4 16L6 10L0 6H8L10 0Z" />
                      </svg>
                    </div>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleInputChange}
                    className="hidden"
                  />

                  <div className="text-center mt-8">
                    <button 
                      onClick={triggerFileInput}
                      className="btn-mystical px-8 py-3 rounded-lg font-medium text-[#c9a55c] hover:text-[#e8d5a0] transition-colors"
                    >
                      <Upload className="w-5 h-5 mr-2 inline" />
                      Επιλέξτε Φωτογραφία
                    </button>
                  </div>
                </div>
              </div>

              {/* Tips Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Good Photo Tips */}
                <div className="card-mystical p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-900/30 flex items-center justify-center">
                      <span className="text-emerald-300">✅</span>
                    </div>
                    <h3 className="text-lg font-bold font-['Cinzel'] text-[#c9a55c]">
                      Καλή Φωτογραφία
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-[#e8e0d0] opacity-80">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#c9a55c] rounded-full"></span>
                      Καλός φωτισμός
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#c9a55c] rounded-full"></span>
                      Κάρτες ευκρινείς και ορατές
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#c9a55c] rounded-full"></span>
                      Λήψη από πάνω (top-down)
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#c9a55c] rounded-full"></span>
                      Σταθερή εικόνα χωρίς κίνηση
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-[#c9a55c] rounded-full"></span>
                      Κάρτες ξεχωρίζουν από φόντο
                    </li>
                  </ul>
                </div>

                {/* What to Avoid */}
                <div className="card-mystical p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-red-900/30 flex items-center justify-center">
                      <span className="text-red-300">❌</span>
                    </div>
                    <h3 className="text-lg font-bold font-['Cinzel'] text-[#c9a55c]">
                      Αποφύγετε
                    </h3>
                  </div>
                  <ul className="space-y-2 text-sm text-[#e8e0d0] opacity-80">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-red-400 rounded-full"></span>
                      Θολές ή σκοτεινές φωτογραφίες
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-red-400 rounded-full"></span>
                      Κάρτες που επικαλύπτονται
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-red-400 rounded-full"></span>
                      Πολύ κλειστό ή πολύ μακρινό πλάνο
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-red-400 rounded-full"></span>
                      Σκιές πάνω στις κάρτες
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 bg-red-400 rounded-full"></span>
                      Ανακατεμένη διάταξη
                    </li>
                  </ul>
                </div>
              </div>

              {/* Feature Highlight */}
              <div className="card-mystical p-8">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#c9a55c] to-[#e8d5a0] flex items-center justify-center mx-auto mb-6">
                    <Sparkles className="w-10 h-10 text-[#080810]" />
                  </div>
                  <h3 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c] mb-4">
                    Πρωτοποριακή Τεχνολογία
                  </h3>
                  <p className="text-[#e8e0d0] opacity-80 leading-relaxed max-w-3xl mx-auto">
                    Η προηγμένη AI του Deste μπορεί να αναγνωρίσει κάρτες, να καταλάβει τη μέθοδο ρίξματος 
                    (Tanridna ή Αυτοκρατορικός Σταυρός), να εντοπίσει αν κάρτες είναι ανάποδα, και να δώσει 
                    πλήρη παραδοσιακή ερμηνεία με σύγχρονη τεχνητή νοημοσύνη.
                  </p>
                  <div className="mt-6 text-lg text-[#c9a55c] font-medium">
                    Το μέλλον του μαντείου είναι εδώ! 🔮
                  </div>
                </div>
              </div>
            </div>
          )}

          {analysisState === 'uploading' && (
            <div className="text-center py-20 animate-fadeInUp">
              <div className="w-20 h-20 border-4 border-[#c9a55c]/30 border-t-[#c9a55c] rounded-full animate-spin mx-auto mb-8"></div>
              <h2 className="text-3xl font-bold font-['Cinzel'] text-[#c9a55c] mb-4">
                Ανέβασμα Φωτογραφίας...
              </h2>
              <p className="text-[#e8e0d0] opacity-70">
                Η εικόνα σας μεταφορτώνεται στον ασφαλή διακομιστή
              </p>
            </div>
          )}

          {analysisState === 'analyzing' && (
            <div className="max-w-2xl mx-auto animate-scaleIn">
              <div className="card-mystical mystical-glow">
                <div className="p-8 text-center space-y-8">
                  {uploadedImage && (
                    <div className="relative">
                      <img 
                        src={uploadedImage} 
                        alt="Ανεβασμένη φωτογραφία ρίξματος" 
                        className="w-full max-w-md mx-auto rounded-lg border-2 border-[#c9a55c]/30"
                      />
                      <div className="absolute inset-0 bg-[#c9a55c]/10 rounded-lg flex items-center justify-center animate-pulse">
                        <div className="glass-strong p-4 rounded-full border border-[#c9a55c]/30">
                          <Eye className="w-10 h-10 text-[#c9a55c] animate-pulse" />
                        </div>
                      </div>
                    </div>
                  )}
                  
                  <div className="space-y-6">
                    <h2 className="text-3xl font-bold font-['Cinzel'] text-[#c9a55c] mb-4">
                      AI Ανάλυση σε Εξέλιξη...
                    </h2>
                    
                    <div className="space-y-3 text-[#e8e0d0] opacity-80">
                      <div className="flex items-center justify-center gap-3 animate-pulse">
                        <div className="text-2xl">🔍</div>
                        <span>Αναγνώριση καρτών...</span>
                      </div>
                      <div className="flex items-center justify-center gap-3 animate-pulse" style={{animationDelay: '0.5s'}}>
                        <div className="text-2xl">📍</div>
                        <span>Εντοπισμός θέσεων...</span>
                      </div>
                      <div className="flex items-center justify-center gap-3 animate-pulse" style={{animationDelay: '1s'}}>
                        <div className="text-2xl">🔄</div>
                        <span>Έλεγχος αναποδιάς...</span>
                      </div>
                      <div className="flex items-center justify-center gap-3 animate-pulse" style={{animationDelay: '1.5s'}}>
                        <div className="text-2xl">🎯</div>
                        <span>Καθορισμός μεθόδου...</span>
                      </div>
                      <div className="flex items-center justify-center gap-3 animate-pulse" style={{animationDelay: '2s'}}>
                        <div className="text-2xl">✨</div>
                        <span>Δημιουργία ερμηνείας...</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {analysisState === 'complete' && (
            <div className="space-y-8 animate-fadeInUp">
              <div className="card-mystical mystical-glow-strong">
                <div className="flex items-center justify-between p-6 border-b border-[#c9a55c]/20">
                  <div className="flex items-center gap-3">
                    <Sparkles className="w-8 h-8 text-[#c9a55c]" />
                    <div>
                      <h2 className="text-2xl font-bold font-['Cinzel'] text-[#c9a55c]">
                        AI Ερμηνεία Ολοκληρώθηκε
                      </h2>
                      <p className="text-[#e8e0d0] opacity-70">
                        Βασισμένη στην παραδοσιακή σοφία του Deste
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={reset}
                    className="p-2 rounded-full hover:bg-white/10 transition-colors"
                  >
                    <X className="w-6 h-6 text-[#c9a55c]" />
                  </button>
                </div>
                
                <div className="p-6 space-y-8">
                  {uploadedImage && (
                    <div className="text-center">
                      <img 
                        src={uploadedImage} 
                        alt="Αναλυμένη φωτογραφία ρίξματος" 
                        className="max-w-xs mx-auto rounded-lg border border-[#c9a55c]/30"
                      />
                    </div>
                  )}
                  
                  <div className="prose prose-invert max-w-none">
                    <div className="whitespace-pre-line text-[#e8e0d0] leading-relaxed">
                      {interpretation}
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center space-x-4">
                <button 
                  onClick={reset}
                  className="btn-mystical px-6 py-3 rounded-lg font-medium text-[#c9a55c] hover:text-[#e8d5a0] transition-colors"
                >
                  📸 Νέα Ανάλυση
                </button>
                <Link href="/" className="btn-mystical px-6 py-3 rounded-lg font-medium text-[#c9a55c] hover:text-[#e8d5a0] transition-colors inline-block">
                  🏠 Πίσω στην Αρχική
                </Link>
              </div>
            </div>
          )}

          {/* Warning */}
          <div className="card-mystical mt-8 border border-amber-600/30">
            <div className="p-6">
              <div className="flex items-start gap-4">
                <AlertCircle className="w-6 h-6 text-amber-400 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-amber-300 mb-2">Σημείωση</h4>
                  <p className="text-[#e8e0d0] opacity-80 text-sm leading-relaxed">
                    Η AI ερμηνεία αποτελεί εργαλείο καθοδήγησης και δεν αντικαθιστά την προσωπική κρίση. 
                    Χρησιμοποιήστε την με σοφία και πάντα εμπιστευτείτε τη διαίσθησή σας.
                  </p>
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