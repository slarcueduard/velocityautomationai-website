'use server';

/**
 * @fileOverview Analyzes and reasons about automation solutions using an LLM, incorporating or ignoring information based on the analysis.
 *
 * - analyzeAndReasonSolution - A function that analyzes and reasons about automation solutions.
 * - AnalyzeAndReasonSolutionInput - The input type for the analyzeAndReasonSolution function.
 * - AnalyzeAndReasonSolutionOutput - The return type for the analyzeAndReasonSolution function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeAndReasonSolutionInputSchema = z.object({
  businessChallenge: z
    .string()
    .describe('The business challenge to be addressed by automation.'),
  suggestedSolutions: z
    .array(z.string())
    .describe('An array of suggested automation solutions.'),
});
export type AnalyzeAndReasonSolutionInput = z.infer<typeof AnalyzeAndReasonSolutionInputSchema>;

const AnalyzeAndReasonSolutionOutputSchema = z.object({
  justification: z
    .string()
    .describe(
      'A very short, one-sentence summary explaining how automation can help with the user\'s challenge.'
    ),
});
export type AnalyzeAndReasonSolutionOutput = z.infer<typeof AnalyzeAndReasonSolutionOutputSchema>;

export async function analyzeAndReasonSolution(
  input: AnalyzeAndReasonSolutionInput
): Promise<AnalyzeAndReasonSolutionOutput> {
  return analyzeAndReasonSolutionFlow(input);
}

const analyzeAndReasonSolutionPrompt = ai.definePrompt({
  name: 'analyzeAndReasonSolutionPrompt',
  input: {schema: AnalyzeAndReasonSolutionInputSchema},
  output: {schema: AnalyzeAndReasonSolutionOutputSchema},
  prompt: `You are an AI assistant. Based on the business challenge and suggested solutions, provide a very short, one-sentence summary explaining how automation can help.
  
  IMPORTANT: You must detect the language of the user's input and provide your response in that same language.

  Business Challenge: {{{businessChallenge}}}
  Suggested Solutions: {{#each suggestedSolutions}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  `,
});

const analyzeAndReasonSolutionFlow = ai.defineFlow(
  {
    name: 'analyzeAndReasonSolutionFlow',
    inputSchema: AnalyzeAndReasonSolutionInputSchema,
    outputSchema: AnalyzeAndReasonSolutionOutputSchema,
  },
  async input => {
    // Relevance Check
    const relevanceCheckPrompt = `Is the following business challenge related to business automation? Answer with only "yes" or "no". Challenge: "${input.businessChallenge}"`;
    const relevance = await ai.generate({
      prompt: relevanceCheckPrompt,
      model: 'googleai/gemini-2.5-flash',
    });

    if (relevance.text.toLowerCase().includes('no')) {
      return {
        justification: "I can only help with business automation challenges. Please describe a relevant business problem.",
      };
    }
    
    const {output} = await analyzeAndReasonSolutionPrompt(input);
    return output!;
  }
);
