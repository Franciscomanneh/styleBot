// ProvideCasualOutfitIdea story implementation.

'use server';

/**
 * @fileOverview Provides a casual outfit idea based on user input.
 *
 * - provideCasualOutfitIdea - A function that generates a casual outfit idea.
 * - ProvideCasualOutfitIdeaInput - The input type for the provideCasualOutfitIdea function.
 * - ProvideCasualOutfitIdeaOutput - The return type for the provideCasualOutfitIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideCasualOutfitIdeaInputSchema = z.string().describe('The user query for a casual outfit idea.');
export type ProvideCasualOutfitIdeaInput = z.infer<typeof ProvideCasualOutfitIdeaInputSchema>;

const ProvideCasualOutfitIdeaOutputSchema = z.object({
  outfitIdea: z.string().describe('A casual outfit idea based on the user query.'),
});
export type ProvideCasualOutfitIdeaOutput = z.infer<typeof ProvideCasualOutfitIdeaOutputSchema>;

export async function provideCasualOutfitIdea(input: ProvideCasualOutfitIdeaInput): Promise<ProvideCasualOutfitIdeaOutput> {
  return provideCasualOutfitIdeaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideCasualOutfitIdeaPrompt',
  input: {schema: ProvideCasualOutfitIdeaInputSchema},
  output: {schema: ProvideCasualOutfitIdeaOutputSchema},
  prompt: `You are a fashion stylist bot. A user has asked for a casual outfit idea. Consider current trends, the weather and season, and any other contextual data provided in the user's message.

User message: {{{$input}}}

Provide a detailed and creative casual outfit idea.`,
});

const provideCasualOutfitIdeaFlow = ai.defineFlow(
  {
    name: 'provideCasualOutfitIdeaFlow',
    inputSchema: ProvideCasualOutfitIdeaInputSchema,
    outputSchema: ProvideCasualOutfitIdeaOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
