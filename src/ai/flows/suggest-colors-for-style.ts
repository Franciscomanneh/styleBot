'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting color palettes based on a given style or season.
 *
 * The flow takes a style or season as input and returns a color palette recommendation.
 * It exports:
 *   - suggestColorsForStyle: The main function to trigger the flow.
 *   - SuggestColorsForStyleInput: The input type for the function.
 *   - SuggestColorsForStyleOutput: The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestColorsForStyleInputSchema = z.object({
  style: z
    .string()
    .describe(
      'The style or season for which to suggest colors (e.g., summer, wedding, casual)'
    ),
});
export type SuggestColorsForStyleInput = z.infer<
  typeof SuggestColorsForStyleInputSchema
>;

const SuggestColorsForStyleOutputSchema = z.object({
  colors: z
    .string()
    .describe(
      'A comma-separated list of color suggestions for the given style or season.'
    ),
});
export type SuggestColorsForStyleOutput = z.infer<
  typeof SuggestColorsForStyleOutputSchema
>;

export async function suggestColorsForStyle(
  input: SuggestColorsForStyleInput
): Promise<SuggestColorsForStyleOutput> {
  return suggestColorsForStyleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestColorsForStylePrompt',
  input: {schema: SuggestColorsForStyleInputSchema},
  output: {schema: SuggestColorsForStyleOutputSchema},
  prompt: `You are a fashion stylist expert. Suggest a color palette for the following style or season: {{{style}}}. Return a comma-separated list of colors.`,
});

const suggestColorsForStyleFlow = ai.defineFlow(
  {
    name: 'suggestColorsForStyleFlow',
    inputSchema: SuggestColorsForStyleInputSchema,
    outputSchema: SuggestColorsForStyleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
