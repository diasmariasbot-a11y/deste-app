# Deste — Η Τράπουλα της Κατίνας

A beautiful web app for Greek traditional card divination using the mystical Deste cards.

## ✨ Features

- **Card Library** - Browse all 65 cards with meanings and categories
- **Digital Readings**:
  - Tanridna (27 cards) - Complete life analysis
  - Imperial Cross (10 cards) - Yes/No questions
- **AI Photo Reading** - Upload photos of physical card spreads for AI analysis
- **Daily Card** - Get your daily guidance (special energy on Fridays!)
- **Reading Methods** - Learn traditional divination techniques
- **Dark Mystical Theme** - Deep purples, golds, and dark backgrounds
- **Mobile-First Design** - Optimized for phone usage
- **Greek Language** - Fully localized interface

## 🎴 About Deste

Deste is a traditional Greek divination system with roots dating back to ~600 BC. The deck contains 65 cards divided into:

- **Persons (26)**: Pashas, Sultans, Khanoumisses, Sultanas, Horses, Tzan Mag, Tzan Elements
- **Symbols (39)**: 4 basic elements + 35 shapes

## 🚀 Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS + shadcn/ui
- **AI**: Anthropic Claude for interpretations
- **Deployment**: Vercel
- **PWA**: Mobile app-like experience

## 📱 Installation

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 🔧 Configuration

1. Copy `.env.example` to `.env.local`
2. Add your Anthropic API key:
   ```
   ANTHROPIC_API_KEY=sk-ant-api03-...
   ```

## 📖 Reading Methods

### Tanridna (27 cards)
The traditional method showing complete life analysis with past, present, future, hopes, and fears mapped across a 9x3 grid.

### Imperial Cross (10 cards)  
A Yes/No method with cards placed in a cross formation, perfect for specific questions.

### Photo AI Reading
Upload a photo of your physical card spread and get AI analysis with card recognition and interpretation.

## 🎯 Special Features

- **Friday Energy**: The app recognizes Fridays as the traditional day for Deste readings
- **Significator Selection**: Choose your representative card based on appearance
- **Reversed Cards**: Proper handling of upright vs. reversed meanings  
- **Positive/Negative Classification**: For Imperial Cross Yes/No determinations

## 🎨 Design Philosophy

The app embodies the mystical nature of Deste with:
- Deep purple and gold color scheme
- Elegant serif typography (Crimson Text)
- Smooth card flip animations
- Mystical glowing effects
- Mobile-optimized touch interactions

## 📚 Card Data

All 65 cards are fully implemented with:
- Greek names and meanings
- Upright and reversed interpretations
- Element classifications (Ebony, Ruby, Emerald, Diamond)
- Category groupings
- Positive/negative designations

## 🔮 AI Integration

The app uses Anthropic's Claude AI for:
- Digital reading interpretations
- Photo analysis and card recognition
- Traditional wisdom combined with modern AI insights

## 🌟 Future Enhancements

- Real card image integration
- User reading history
- Push notifications for daily cards
- Advanced photo recognition
- Multi-language support

---

**Maria's Personal Deste App** - Where ancient wisdom meets modern technology 🎴✨