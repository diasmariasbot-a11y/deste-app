import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

interface InterpretationRequest {
  method: 'tanridna' | 'imperial_cross';
  cards: Array<{
    id: string;
    name: string;
    position: string;
    isReversed: boolean;
    uprightMeaning: string;
    reversedMeaning: string;
    sameUpDownMeaning?: boolean;
  }>;
  question?: string;
  significator?: string;
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.ANTHROPIC_API_KEY) {
      return NextResponse.json(
        { error: 'API key not configured' }, 
        { status: 500 }
      );
    }

    const body: InterpretationRequest = await request.json();
    const { method, cards, question, significator } = body;

    if (!method || !cards) {
      return NextResponse.json(
        { error: 'Missing required fields' }, 
        { status: 400 }
      );
    }

    // Build prompt based on method
    let prompt = '';
    
    if (method === 'tanridna') {
      prompt = `Ερμήνευσε το παρακάτω Tanridna ρίξιμο με βάση την παραδοσιακή σοφία του Deste:

Πρόσωπο (Significator): ${significator || 'Δεν καθορίστηκε'}

Κάρτες του ρίξματος:
${cards.map((card, index) => 
  `${index + 1}. ${card.name} (${card.position}) - ${card.isReversed ? 'Ανάποδα' : 'Όρθιο'}: ${card.isReversed && !card.sameUpDownMeaning ? card.reversedMeaning : card.uprightMeaning}`
).join('\n')}

Δώσε μια πλήρη ερμηνεία που περιλαμβάνει:
- Γενική εικόνα της κατάστασης
- Ανάλυση παρελθόντος, παρόντος και μέλλοντος  
- Ερμηνεία σκέψεων/επιθυμιών (Βορράς) και φόβων (Νότος)
- Συμβουλή

Γράψε στα ελληνικά με παραδοσιακό αλλά προσιτό ύφος.`;
    } else if (method === 'imperial_cross') {
      const outcomeCard = cards.find((c) => c.position === 'outcome');
      const isPositiveOutcome = outcomeCard ? determineIfPositive(outcomeCard) : false;
      
      prompt = `Ερμήνευσε τον παρακάτω Αυτοκρατορικό Σταυρό για την ερώτηση: "${question}"

Κάρτες του ρίξματος:
${cards.map((card) => 
  `${card.position}: ${card.name} ${card.isReversed ? '(Ανάποδα)' : '(Όρθιο)'} - ${card.isReversed && !card.sameUpDownMeaning ? card.reversedMeaning : card.uprightMeaning}`
).join('\n')}

Η κάρτα αποτελέσματος "${outcomeCard?.name}" ${outcomeCard?.isReversed ? 'ανάποδα' : 'όρθιο'} δίνει απάντηση: ${isPositiveOutcome ? 'ΝΑΙ' : 'ΟΧΙ'}

Δώσε πλήρη ερμηνεία που περιλαμβάνει:
- Ανάλυση κάθε θέσης
- Εξήγηση γιατί η απάντηση είναι ${isPositiveOutcome ? 'ΝΑΙ' : 'ΟΧΙ'}
- Συμβουλή για το πώς να προχωρήσει

Γράψε στα ελληνικά με σαφήνεια.`;
    }

    const message = await anthropic.messages.create({
      model: 'claude-3-sonnet-20240229',
      max_tokens: 2000,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    const interpretation = message.content[0].type === 'text' ? message.content[0].text : '';

    return NextResponse.json({ interpretation });
  } catch (error) {
    console.error('AI interpretation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate interpretation' }, 
      { status: 500 }
    );
  }
}

function determineIfPositive(card: { id: string; isReversed: boolean; sameUpDownMeaning?: boolean }): boolean {
  const positiveCards = [
    'agkyra', 'alepou', 'anthi', 'attart', 'astra', 'vera', 'vouno', 'grama', 'dendro', 
    'dervis', 'dromos', 'ilios', 'kamila', 'kardia', 'kipoi', 'kleidi', 'korani', 
    'koulkouvaia', 'mega_diamanti', 'bratsera', 'nilos', 'opio', 'paidoula', 'porta', 
    'pyrgos', 'roumini_fotias', 'simoun', 'skylos', 'smaraidi_neron', 'spiti', 'synnefa'
  ];

  let isPositive = positiveCards.includes(card.id);
  
  // Handle special cases
  if (card.id === 'giatagani' && card.isReversed) {
    isPositive = true; // Γιαταγάνι ανάποδα = θετικό
  } else if (['pontikia', 'fidi', 'frokalo', 'psari'].includes(card.id) && card.isReversed) {
    isPositive = true; // Αυτές οι κάρτες ανάποδα γίνονται θετικές
  } else if (isPositive && card.isReversed && !card.sameUpDownMeaning) {
    isPositive = false; // Θετικές κάρτες ανάποδα γίνονται αρνητικές
  }

  return isPositive;
}