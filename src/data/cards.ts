import { Card, ReadingMethod, ReadingPosition, Element, CardCategory } from '@/types/cards';

export const CARDS: Card[] = [
  // Πασάδες (νεαρότεροι άνδρες)
  {
    id: 'sunit',
    name: 'Sunit',
    category: 'Πασάδες',
    element: 'Έβενος',
    uprightMeaning: 'Νεαρός άνδρας με σκούρα χαρακτηριστικά, δύναμη νεότητας',
    reversedMeaning: 'Ανωριμότητα, παρορμητικές αποφάσεις',
    isPositive: true
  },
  {
    id: 'saah',
    name: 'Saah',
    category: 'Πασάδες',
    element: 'Ρουμπίνι',
    uprightMeaning: 'Νεαρός άνδρας με φωτεινά χαρακτηριστικά, παθιασμένος',
    reversedMeaning: 'Εκρήξεις θυμού, ανυπομονησία',
    isPositive: true
  },
  {
    id: 'aral',
    name: 'Aral',
    category: 'Πασάδες',
    element: 'Σμαράγδι',
    uprightMeaning: 'Νεαρός άνδρας καστανός, αρμονικός χαρακτήρας',
    reversedMeaning: 'Δισταγμός, έλλειψη αποφασιστικότητας',
    isPositive: true
  },
  {
    id: 'gamhat',
    name: 'Gamhat',
    category: 'Πασάδες',
    element: 'Διαμάντι',
    uprightMeaning: 'Νεαρός άνδρας ξανθός, διανοητικές ικανότητες',
    reversedMeaning: 'Υπερβολική σκέψη, αναλυτικότητα που παραλύει',
    isPositive: true
  },

  // Σουλτάνοι (ωριμότεροι άνδρες)
  {
    id: 'turan',
    name: 'Turan',
    category: 'Σουλτάνοι',
    element: 'Έβενος',
    uprightMeaning: 'Ώριμος άνδρας σκούρος, αυθεντία και σοφία',
    reversedMeaning: 'Δογματισμός, υπερβολική αυστηρότητα',
    isPositive: true
  },
  {
    id: 'tagral',
    name: 'Tagral',
    category: 'Σουλτάνοι',
    element: 'Ρουμπίνι',
    uprightMeaning: 'Ώριμος άνδρας φωτεινός, ηγετικές ικανότητες',
    reversedMeaning: 'Εγωισμός, κατάχρηση εξουσίας',
    isPositive: true
  },
  {
    id: 'eprahhat',
    name: 'Eprahhat',
    category: 'Σουλτάνοι',
    element: 'Σμαράγδι',
    uprightMeaning: 'Ώριμος άνδρας καστανός, ισορροπημένη κρίση',
    reversedMeaning: 'Απάθεια, έλλειψη δράσης',
    isPositive: true
  },
  {
    id: 'dare',
    name: 'Dare',
    category: 'Σουλτάνοι',
    element: 'Διαμάντι',
    uprightMeaning: 'Ώριμος άνδρας ξανθός, στρατηγική σκέψη',
    reversedMeaning: 'Υπερβολική σκέψη, έλλειψη δράσης',
    isPositive: true
  },

  // Χανούμισσες (νεαρότερες γυναίκες)
  {
    id: 'tattaret',
    name: 'Tattaret',
    category: 'Χανούμισσες',
    element: 'Έβενος',
    uprightMeaning: 'Νεαρή γυναίκα σκούρα, μυστήριο και γοητεία',
    reversedMeaning: 'Μελαγχολία, εσωστρέφεια',
    isPositive: true
  },
  {
    id: 'seltsouksassa',
    name: 'Seltsouksassa',
    category: 'Χανούμισσες',
    element: 'Ρουμπίνι',
    uprightMeaning: 'Νεαρή γυναίκα φωτεινή, παθιασμένη φύση',
    reversedMeaning: 'Ζήλια, εκρήξεις συναισθήματος',
    isPositive: true
  },
  {
    id: 'mida',
    name: 'Mida',
    category: 'Χανούμισσες',
    element: 'Σμαράγδι',
    uprightMeaning: 'Νεαρή γυναίκα καστανή, φυσική αρμονία',
    reversedMeaning: 'Αβεβαιότητα, έλλειψη αυτοπεποίθησης',
    isPositive: true
  },
  {
    id: 'dastar',
    name: 'Dastar',
    category: 'Χανούμισσες',
    element: 'Διαμάντι',
    uprightMeaning: 'Νεαρή γυναίκα ξανθιά, διαύγεια σκέψης',
    reversedMeaning: 'Υπερανάλυση, δυσκολία στη λήψη αποφάσεων',
    isPositive: true
  },

  // Σουλτάνες (ωριμότερες γυναίκες)
  {
    id: 'assyranta',
    name: 'Assyranta',
    category: 'Σουλτάνες',
    element: 'Έβενος',
    uprightMeaning: 'Ώριμη γυναίκα σκούρα, βαθιά σοφία',
    reversedMeaning: 'Πικρία, καχυποψία από εμπειρίες',
    isPositive: true
  },
  {
    id: 'urmiaa',
    name: 'Urmiaa',
    category: 'Σουλτάνες',
    element: 'Ρουμπίνι',
    uprightMeaning: 'Ώριμη γυναίκα φωτεινή, μητρική αγάπη',
    reversedMeaning: 'Κτητικότητα, υπερπροστασία',
    isPositive: true
  },
  {
    id: 'parsadra',
    name: 'Parsadra',
    category: 'Σουλτάνες',
    element: 'Σμαράγδι',
    uprightMeaning: 'Ώριμη γυναίκα καστανή, φυσική σοφία',
    reversedMeaning: 'Στασιμότητα, άρνηση αλλαγής',
    isPositive: true
  },
  {
    id: 'adhamdeva',
    name: 'Adhamdeva',
    category: 'Σουλτάνες',
    element: 'Διαμάντι',
    uprightMeaning: 'Ώριμη γυναίκα ξανθιά, πνευματική αναζήτηση',
    reversedMeaning: 'Αποξένωση από πραγματικότητα',
    isPositive: true
  },

  // Άλογα
  {
    id: 'munzour',
    name: 'Munzour',
    category: 'Άλογα',
    element: 'Έβενος',
    uprightMeaning: 'Δύναμη, ταχύτητα, μπορεί να είναι άνδρας ή γυναίκα',
    reversedMeaning: 'Βιασύνη που οδηγεί σε λάθη',
    isPositive: true
  },
  {
    id: 'kalif',
    name: 'Kalif',
    category: 'Άλογα',
    element: 'Ρουμπίνι',
    uprightMeaning: 'Πάθος, ενέργεια, δυναμική προσωπικότητα',
    reversedMeaning: 'Παρορμητικότητα, έλλειψη ελέγχου',
    isPositive: true
  },
  {
    id: 'hesse',
    name: 'Hesse',
    category: 'Άλογα',
    element: 'Σμαράγδι',
    uprightMeaning: 'Σταθερότητα, επιμονή, αξιοπιστία',
    reversedMeaning: 'Πεισματικότητα, άρνηση αλλαγής',
    isPositive: true
  },
  {
    id: 'zara',
    name: 'Zara',
    category: 'Άλογα',
    element: 'Διαμάντι',
    uprightMeaning: 'Πνευματική δύναμη, διαίσθηση',
    reversedMeaning: 'Σύγχυση, απώλεια κατεύθυνσης',
    isPositive: true
  },

  // Τζαν Mag
  {
    id: 'attart',
    name: 'Attart (Φως)',
    category: 'Τζαν Mag',
    uprightMeaning: 'Καλοτυχία, επιστροφή, υγεία, γονιμότητα, ευτυχία',
    reversedMeaning: 'Καλοτυχία, επιστροφή, υγεία, γονιμότητα, ευτυχία',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'vaalinde',
    name: 'Vaalinde (Σκοτάδι)',
    category: 'Τζαν Mag',
    uprightMeaning: 'Δυστυχία, κακοτυχία, καταστροφή',
    reversedMeaning: 'Δυστυχία, κακοτυχία, καταστροφή',
    sameUpDownMeaning: true,
    isPositive: false
  },

  // Τζαν Στοιχείων (ΣΥΜΒΟΥΛΕΥΤΙΚΑ - δεν μπαίνουν στο ρίξιμο)
  {
    id: 'selana',
    name: 'Selana',
    category: 'Τζαν Στοιχείων',
    element: 'Έβενος',
    uprightMeaning: 'Κάθε μέρα βάζε λιθαράκι, χαμογέλα, βρες γιατρικό στη λύπη',
    reversedMeaning: 'Αστάθεια, κάποιος σε κρίνει, ρώτα το γιατί πριν χωρήσεις',
    isPositive: true
  },
  {
    id: 'ariman',
    name: 'Ariman',
    category: 'Τζαν Στοιχείων',
    element: 'Ρουμπίνι',
    uprightMeaning: 'Ερωτικός μαγνητισμός, πάθος, κράτα μυστικό τον έρωτα',
    reversedMeaning: 'Λύσε θέματα ψύχραιμα, αναζήτησε ισορροπία',
    isPositive: true
  },
  {
    id: 'bedes',
    name: 'Bedes',
    category: 'Τζαν Στοιχείων',
    element: 'Σμαράγδι',
    uprightMeaning: 'Μεγάλη περηφάνια, σοφή κίνηση, αν πατήσεις πρόσωπο κοντά θα δυναμώσουν',
    reversedMeaning: 'Υπομονή, επιμονή, οι αδικίες θα καταρρεύσουν',
    isPositive: true
  },
  {
    id: 'isfahan',
    name: 'Isfahan',
    category: 'Τζαν Στοιχείων',
    element: 'Διαμάντι',
    uprightMeaning: 'Αλλαξε στάση, σταμάτα να παρακολουθείς, μη γίνεσαι χαζός',
    reversedMeaning: 'Ψυχραιμία, σκέψου πριν ενεργήσεις, μη βιαστείς',
    isPositive: true
  },

  // Βασικά Σύμβολα
  {
    id: 'strovilos_evano',
    name: 'Στρόβιλος εβένου',
    category: 'Βασικά Σύμβολα',
    element: 'Έβενος',
    uprightMeaning: 'Στεναχώρια, λύπη, θυμός, πόνος. Η στεναχώρια δεν ολοκληρώνεται. Η τύχη μπορεί να φέρει νέα αρχή.',
    reversedMeaning: 'Ίδια + κουράγιο θα χρειαστεί',
    isPositive: false
  },
  {
    id: 'roumini_fotias',
    name: 'Ρουμπίνι φωτιάς',
    category: 'Βασικά Σύμβολα',
    element: 'Ρουμπίνι',
    uprightMeaning: 'Μεγάλος έρωτας, αγάπη και από τις δύο μεριές',
    reversedMeaning: 'Έρωτας μονόπλευρος, πληγωμένη καρδιά, δυσκολίες στη σχέση',
    isPositive: true
  },
  {
    id: 'smaraidi_neron',
    name: 'Σμαράγδι νερών',
    category: 'Βασικά Σύμβολα',
    element: 'Σμαράγδι',
    uprightMeaning: 'Μεγάλη επιτυχία, δύναμη, εξουσία, δόξα, νίκη ακόμα κι αν αντίθετο στο θάνατο',
    reversedMeaning: 'Επιτυχία αναμενόμενη αλλά όχι στην αρχή',
    isPositive: true
  },
  {
    id: 'mega_diamanti',
    name: 'Μέγα Διαμάντι',
    category: 'Βασικά Σύμβολα',
    element: 'Διαμάντι',
    uprightMeaning: 'Χρυσός, λεφτά, πλούτος, απόκτηση αγαθών',
    reversedMeaning: 'Χρυσός/πλούτος θα υπάρξουν αλλά μετά από δυσκολίες',
    isPositive: true
  },

  // Σχήματα (35 κάρτες)
  {
    id: 'agkyra',
    name: 'Άγκυρα',
    category: 'Σχήματα',
    uprightMeaning: 'Σιγουριά, ασφάλεια, καλές δουλειές, στήριξη',
    reversedMeaning: 'Ανασφάλεια, αστάθεια, αλλαγή γνώμης',
    isPositive: true
  },
  {
    id: 'alepou',
    name: 'Αλεπού',
    category: 'Σχήματα',
    uprightMeaning: 'Εξυπνάδα, πονηριά, έπαινοι',
    reversedMeaning: 'Φθόνος, αμφιβολίες, τεχνάσματα',
    isPositive: true
  },
  {
    id: 'anthi',
    name: 'Άνθη',
    category: 'Σχήματα',
    uprightMeaning: 'Ελπίδα, αισιοδοξία, όλα καλά',
    reversedMeaning: 'Ελπίδα, αισιοδοξία, όλα καλά',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'astra',
    name: 'Άστρα',
    category: 'Σχήματα',
    uprightMeaning: 'Λάμψη, δημοσιότητα, θρίαμβος',
    reversedMeaning: 'Μίσος, αφάνεια',
    isPositive: true
  },
  {
    id: 'vera',
    name: 'Βέρα',
    category: 'Σχήματα',
    uprightMeaning: 'Αρραβώνας, γάμος',
    reversedMeaning: 'Αρραβώνας, γάμος',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'vouno',
    name: 'Βουνό',
    category: 'Σχήματα',
    uprightMeaning: 'Δύναμη να αντέξεις',
    reversedMeaning: 'Χτύπημα μοίρας που θα σε λυγίσει',
    isPositive: true
  },
  {
    id: 'giatagani',
    name: 'Γιαταγάνι',
    category: 'Σχήματα',
    uprightMeaning: 'Κίνδυνος, εκδίκηση σε σένα',
    reversedMeaning: 'Η μοίρα δεν σε χτυπά',
    isPositive: false
  },
  {
    id: 'grama',
    name: 'Γράμμα',
    category: 'Σχήματα',
    uprightMeaning: 'Καλά μαντάτα',
    reversedMeaning: 'Άσχημα μαντάτα',
    isPositive: true
  },
  {
    id: 'dendro',
    name: 'Δένδρο',
    category: 'Σχήματα',
    uprightMeaning: 'Καλή υγεία',
    reversedMeaning: 'Αρρώστια',
    isPositive: true
  },
  {
    id: 'dervis',
    name: 'Δερβίσης',
    category: 'Σχήματα',
    uprightMeaning: 'Αλήθεια, εμπιστοσύνη',
    reversedMeaning: 'Ψέματα, χάσιμο εμπιστοσύνης',
    isPositive: true
  },
  {
    id: 'dromos',
    name: 'Δρόμος',
    category: 'Σχήματα',
    uprightMeaning: 'Αναπάντεχη ευκαιρία, νέος δρόμος, επιτυχία',
    reversedMeaning: 'Ο δρόμος δεν οδηγεί πουθενά',
    isPositive: true
  },
  {
    id: 'ilios',
    name: 'Ήλιος',
    category: 'Σχήματα',
    uprightMeaning: 'Λύση κάθε προβλήματος',
    reversedMeaning: 'Λύση κάθε προβλήματος',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'kamila',
    name: 'Καμήλα',
    category: 'Σχήματα',
    uprightMeaning: 'Θέληση, υπομονή αμείβεται, προσαρμογή',
    reversedMeaning: 'Φτώχεια, ανέχεια, χάσιμο εργασίας',
    isPositive: true
  },
  {
    id: 'kardia',
    name: 'Καρδιά',
    category: 'Σχήματα',
    uprightMeaning: 'Αγάπη, έρωτας',
    reversedMeaning: 'Αγάπη, έρωτας',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'kipoi',
    name: 'Κήποι',
    category: 'Σχήματα',
    uprightMeaning: 'Νέα σχέση/γνωριμία, επιστροφή αγαπημένου',
    reversedMeaning: 'Νέα σχέση/γνωριμία, επιστροφή αγαπημένου',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'kleidi',
    name: 'Κλειδί',
    category: 'Σχήματα',
    uprightMeaning: 'Αισιοδοξία, βγαίνεις από μοναξιά',
    reversedMeaning: 'Απομόνωση, ανασφάλεια',
    isPositive: true
  },
  {
    id: 'korani',
    name: 'Κοράνι',
    category: 'Σχήματα',
    uprightMeaning: 'Φώτιση, μυστικό αποκαλύπτεται',
    reversedMeaning: 'Φώτιση, μυστικό αποκαλύπτεται',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'koulkouvaia',
    name: 'Κουκουβάγια',
    category: 'Σχήματα',
    uprightMeaning: 'Σοφία, εμπειρίες, επιτυχία γραμμάτων',
    reversedMeaning: 'Σοφία, εμπειρίες, επιτυχία γραμμάτων',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'metzar',
    name: 'Μετζάρ',
    category: 'Σχήματα',
    uprightMeaning: 'Οριστικό τέλος, θάνατος, απώλεια',
    reversedMeaning: 'Οριστικό τέλος, θάνατος, απώλεια',
    sameUpDownMeaning: true,
    isPositive: false
  },
  {
    id: 'bratsera',
    name: 'Μπρατσέρα',
    category: 'Σχήματα',
    uprightMeaning: 'Ταξίδι, αλλαγή, νέα ευκαιρία',
    reversedMeaning: 'Ακύρωση, στασιμότητα',
    isPositive: true
  },
  {
    id: 'nilos',
    name: 'Νείλος',
    category: 'Σχήματα',
    uprightMeaning: 'Υψηλή απόδοση εργασίας',
    reversedMeaning: 'Δουλειά αποτυγχάνει',
    isPositive: true
  },
  {
    id: 'opio',
    name: 'Όπιο',
    category: 'Σχήματα',
    uprightMeaning: 'Ξεπερνάς ψυχικό πόνο, γαλήνη',
    reversedMeaning: 'Θλίψη, κενότητα',
    isPositive: true
  },
  {
    id: 'paidoula',
    name: 'Παιδούλα',
    category: 'Σχήματα',
    uprightMeaning: 'Απόκτηση παιδιού, χαρά από παιδί',
    reversedMeaning: 'Δυστοκία, λύπη από παιδί',
    isPositive: true
  },
  {
    id: 'pontikia',
    name: 'Ποντίκια',
    category: 'Σχήματα',
    uprightMeaning: 'Αδικία, κλοπή, χάσιμο δίκης',
    reversedMeaning: 'Ξαναβρίσκεις το δίκιο σου',
    isPositive: false
  },
  {
    id: 'porta',
    name: 'Πόρτα',
    category: 'Σχήματα',
    uprightMeaning: 'Αξίωμα',
    reversedMeaning: 'Αξίωμα',
    sameUpDownMeaning: true,
    isPositive: true
  },
  {
    id: 'pyrgos',
    name: 'Πύργος',
    category: 'Σχήματα',
    uprightMeaning: 'Μακροζωία, γερά θεμέλια',
    reversedMeaning: 'Πόλεμος, αρρώστια, γκρέμισμα',
    isPositive: true
  },
  {
    id: 'simoun',
    name: 'Σιμούν',
    category: 'Σχήματα',
    uprightMeaning: 'Καλή συνάντηση, ξαφνική εξέλιξη',
    reversedMeaning: 'Κακή συνάντηση, άσχημη αλλαγή',
    isPositive: true
  },
  {
    id: 'skylos',
    name: 'Σκύλος',
    category: 'Σχήματα',
    uprightMeaning: 'Βοήθεια από φίλο',
    reversedMeaning: 'Ζημιά από φίλο',
    isPositive: true
  },
  {
    id: 'spiti',
    name: 'Σπίτι',
    category: 'Σχήματα',
    uprightMeaning: 'Οικογενειακή ευτυχία',
    reversedMeaning: 'Οικογενειακή δυστυχία',
    isPositive: true
  },
  {
    id: 'stavros',
    name: 'Σταυρός',
    category: 'Σχήματα',
    uprightMeaning: 'Τύψεις, πόνος, ενοχές',
    reversedMeaning: 'Τύψεις, πόνος, ενοχές',
    sameUpDownMeaning: true,
    isPositive: false
  },
  {
    id: 'synnefa',
    name: 'Σύννεφα',
    category: 'Σχήματα',
    uprightMeaning: 'Γαλήνη, νηφαλιότητα',
    reversedMeaning: 'Φόβος, άγχος',
    isPositive: true
  },
  {
    id: 'feggari',
    name: 'Φεγγάρι',
    category: 'Σχήματα',
    uprightMeaning: 'Δάκρυα, ψυχικός πόνος',
    reversedMeaning: 'Δάκρυα, ψυχικός πόνος',
    sameUpDownMeaning: true,
    isPositive: false
  },
  {
    id: 'fidi',
    name: 'Φίδι',
    category: 'Σχήματα',
    uprightMeaning: 'Απάτη, προδοσία, εκδίκηση',
    reversedMeaning: 'Γλιτώνεις συμφορά',
    isPositive: false
  },
  {
    id: 'frokalo',
    name: 'Φρόκαλο',
    category: 'Σχήματα',
    uprightMeaning: 'Καβγάδες, γκρίνια',
    reversedMeaning: 'Ξεπερνάς τη γρουσουζιά',
    isPositive: false
  },
  {
    id: 'psari',
    name: 'Ψάρι',
    category: 'Σχήματα',
    uprightMeaning: 'Λαχτάρα, δίλημμα, ξάφνιασμα',
    reversedMeaning: 'Αποφεύγεις ταραχή',
    isPositive: false
  }
];

// Θετικά χαρτιά για τον Αυτοκρατορικό Σταυρό (ΝΑΙ/ΟΧΙ)
export const POSITIVE_CARDS = [
  'agkyra', 'alepou', 'anthi', 'attart', 'astra', 'vera', 'vouno', 'grama', 'dendro', 
  'dervis', 'dromos', 'ilios', 'kamila', 'kardia', 'kipoi', 'kleidi', 'korani', 
  'koulkouvaia', 'mega_diamanti', 'bratsera', 'nilos', 'opio', 'paidoula', 'porta', 
  'pyrgos', 'roumini_fotias', 'simoun', 'skylos', 'smaraidi_neron', 'spiti', 'synnefa'
];

// Αρνητικά χαρτιά (συμπεριλαμβάνεται το Γιαταγάνι ανάποδα που είναι θετικό!)
export const NEGATIVE_CARDS = [
  'vaalinde', 'strovilos_evano', 'metzar', 'stavros', 'feggari'
];

// Tanridna layout positions (27 cards)
export const TANRIDNA_POSITIONS: ReadingPosition[] = [
  // Row 1 (top - Βορράς)
  { id: '1', name: 'Βορράς 1', description: 'Σκέψεις και επιθυμίες', x: 0, y: 0 },
  { id: '2', name: 'Βορράς 2', description: 'Σκέψεις και επιθυμίες', x: 1, y: 0 },
  { id: '3', name: 'Βορράς 3', description: 'Σκέψεις και επιθυμίες', x: 2, y: 0 },
  { id: '4', name: 'Βορράς 4', description: 'Σκέψεις και επιθυμίες', x: 3, y: 0 },
  { id: '5', name: 'Βορράς 5', description: 'Σκέψεις και επιθυμίες', x: 4, y: 0 },
  { id: '6', name: 'Βορράς 6', description: 'Σκέψεις και επιθυμίες', x: 5, y: 0 },
  { id: '7', name: 'Βορράς 7', description: 'Σκέψεις και επιθυμίες', x: 6, y: 0 },
  { id: '8', name: 'Βορράς 8', description: 'Σκέψεις και επιθυμίες', x: 7, y: 0 },
  { id: '9', name: 'Βορράς 9', description: 'Σκέψεις και επιθυμίες', x: 8, y: 0 },

  // Row 2 (middle)
  { id: '10', name: 'Δύση 1', description: 'Παρελθόν', x: 0, y: 1 },
  { id: '11', name: 'Δύση 2', description: 'Παρελθόν', x: 1, y: 1 },
  { id: '12', name: 'Δύση 3', description: 'Παρελθόν', x: 2, y: 1 },
  { id: '13', name: 'Κέντρο Δύση', description: 'Πρόσφατο παρελθόν', x: 3, y: 1 },
  { id: 'center', name: 'Πρόσωπο', description: 'Το κεντρικό πρόσωπο της ερώτησης', x: 4, y: 1 },
  { id: '14', name: 'Κέντρο Ανατολή', description: 'Άμεσο μέλλον', x: 5, y: 1 },
  { id: '15', name: 'Ανατολή 1', description: 'Μέλλον', x: 6, y: 1 },
  { id: '16', name: 'Ανατολή 2', description: 'Μέλλον', x: 7, y: 1 },
  { id: '17', name: 'Ανατολή 3', description: 'Μέλλον', x: 8, y: 1 },

  // Row 3 (bottom - Νότος)
  { id: '18', name: 'Νότος 1', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 0, y: 2 },
  { id: '19', name: 'Νότος 2', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 1, y: 2 },
  { id: '20', name: 'Νότος 3', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 2, y: 2 },
  { id: '21', name: 'Νότος 4', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 3, y: 2 },
  { id: '22', name: 'Νότος 5', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 4, y: 2 },
  { id: '23', name: 'Νότος 6', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 5, y: 2 },
  { id: '24', name: 'Νότος 7', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 6, y: 2 },
  { id: '25', name: 'Νότος 8', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 7, y: 2 },
  { id: '26', name: 'Νότος 9', description: 'Φόβοι και ματαιωμένες επιθυμίες', x: 8, y: 2 },

  // Extra card
  { id: 'fate', name: 'Χαρτί Μοίρας', description: 'Κρυμμένο χαρτί πάνω στο πρόσωπο', x: 4, y: -1 }
];

// Imperial Cross positions (10 cards)
export const IMPERIAL_CROSS_POSITIONS: ReadingPosition[] = [
  { id: 'present', name: 'Παρούσα Κατάσταση', description: 'Η τωρινή σου κατάσταση', x: 2, y: 2 },
  { id: 'cross', name: 'Σταυρωτά', description: 'Τι σε σταυρώνει (εμπόδιο ή ευνοϊκό)', x: 2, y: 2 },
  { id: 'crown', name: 'Στεφάνι', description: 'Τι σε στεφανώνει (ελπίδες, δυνατότητες)', x: 2, y: 0 },
  { id: 'foundation', name: 'Θεμέλιο', description: 'Τι πατάς (φόβοι, ριζικό)', x: 2, y: 4 },
  { id: 'past', name: 'Παρελθόν', description: 'Παρελθόν', x: 0, y: 2 },
  { id: 'future', name: 'Άμεσο Μέλλον', description: 'Άμεσο μέλλον', x: 4, y: 2 },
  { id: 'yourself', name: 'Ο Εαυτός σου', description: 'Στάση, εμπόδιο από σένα', x: 6, y: 4 },
  { id: 'environment', name: 'Περιβάλλον', description: 'Οίκος (φίλοι, εχθροί)', x: 6, y: 3 },
  { id: 'hopes_fears', name: 'Βούληση', description: 'Επιθυμίες, φόβοι', x: 6, y: 2 },
  { id: 'outcome', name: 'Τι μέλλει γενέσθαι', description: 'ΘΕΤΙΚΟ χαρτί = ΝΑΙ, ΑΡΝΗΤΙΚΟ = ΟΧΙ', x: 6, y: 1 }
];

export const READING_METHODS: ReadingMethod[] = [
  {
    id: 'tanridna',
    name: 'Tanridna',
    description: 'Παραδοσιακή μέθοδος με 27 κάρτες που παρουσιάζει πλήρη εικόνα της κατάστασης',
    cardCount: 27,
    positions: TANRIDNA_POSITIONS
  },
  {
    id: 'imperial_cross',
    name: 'Αυτοκρατορικός Σταυρός',
    description: 'Μέθοδος ΝΑΙ/ΟΧΙ με 10 κάρτες για συγκεκριμένες ερωτήσεις',
    cardCount: 10,
    positions: IMPERIAL_CROSS_POSITIONS
  }
];

// Helper functions
export const getCardById = (id: string): Card | undefined => {
  return CARDS.find(card => card.id === id);
};

export const getCardsByCategory = (category: CardCategory): Card[] => {
  return CARDS.filter(card => card.category === category);
};

export const getCardsForReading = (): Card[] => {
  // Remove the advisory cards (Τζαν Στοιχείων) for actual readings
  return CARDS.filter(card => card.category !== 'Τζαν Στοιχείων');
};

export const getElementColor = (element?: Element): string => {
  switch (element) {
    case 'Έβενος': return 'card-ebony';
    case 'Ρουμπίνι': return 'card-ruby';
    case 'Σμαράγδι': return 'card-emerald';
    case 'Διαμάντι': return 'card-diamond';
    default: return 'card-mystical';
  }
};

export const getSignificatorCards = (): Card[] => {
  return CARDS.filter(card => 
    ['Πασάδες', 'Σουλτάνοι', 'Χανούμισσες', 'Σουλτάνες', 'Άλογα'].includes(card.category)
  );
};