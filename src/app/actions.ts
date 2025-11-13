
'use server';

import { generateOutfitSuggestion } from '@/ai/flows/generate-outfit-suggestion';
import { provideCasualOutfitIdea } from '@/ai/flows/provide-casual-outfit-idea';
import { suggestColorsForStyle } from '@/ai/flows/suggest-colors-for-style';
import type { ProvideCasualOutfitIdeaOutput } from '@/ai/flows/provide-casual-outfit-idea';
import type { SuggestColorsForStyleOutput } from '@/ai/flows/suggest-colors-for-style';


export async function getBotResponse(message: string): Promise<string> {
  const lowerCaseMessage = message.toLowerCase();

  try {
    if (lowerCaseMessage.includes('casual')) {
      const result: ProvideCasualOutfitIdeaOutput = await provideCasualOutfitIdea(message);
      return result.outfitIdea;
    }

    if (lowerCaseMessage.includes('color') || lowerCaseMessage.includes('summer')) {
      const result: SuggestColorsForStyleOutput = await suggestColorsForStyle({ style: message });
      return `For colors, I'd suggest: ${result.colors}`;
    }
    
    // Default to the general outfit suggestion
    const result: string = await generateOutfitSuggestion(message);
    return result;

  } catch (error) {
    console.error("AI Error:", error);
    return "I'm having a little trouble thinking of a suggestion right now. Please try again in a moment.";
  }
}
