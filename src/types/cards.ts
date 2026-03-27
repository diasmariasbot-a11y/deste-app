export type Element = 'Έβενος' | 'Ρουμπίνι' | 'Σμαράγδι' | 'Διαμάντι';

export type CardCategory = 
  | 'Πασάδες' 
  | 'Σουλτάνοι' 
  | 'Χανούμισσες' 
  | 'Σουλτάνες' 
  | 'Άλογα' 
  | 'Τζαν Mag' 
  | 'Τζαν Στοιχείων' 
  | 'Βασικά Σύμβολα' 
  | 'Σχήματα';

export interface Card {
  id: string;
  name: string;
  category: CardCategory;
  element?: Element;
  uprightMeaning: string;
  reversedMeaning: string;
  sameUpDownMeaning?: boolean;
  isPositive: boolean;
  description?: string;
}

export interface ReadingMethod {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  positions: ReadingPosition[];
}

export interface ReadingPosition {
  id: string;
  name: string;
  description: string;
  x: number;
  y: number;
}

export interface Reading {
  id: string;
  method: string;
  date: Date;
  cards: DrawnCard[];
  interpretation?: string;
}

export interface DrawnCard {
  card: Card;
  position: ReadingPosition;
  isReversed: boolean;
}