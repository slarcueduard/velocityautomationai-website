'use server';

/**
 * @fileOverview AI flow to suggest automation solutions and ask clarifying questions based on user-provided business challenges.
 *
 * - suggestAutomationSolutions - A function that takes a business challenge and returns potential solutions and questions.
 * - SuggestAutomationSolutionsInput - The input type for the suggestAutomationSolutions function.
 * - SuggestAutomationSolutionsOutput - The return type for the suggestAutomationSolutions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestAutomationSolutionsInputSchema = z.object({
  businessChallenge: z
    .string()
    .describe('A description of the business challenges faced by the user.'),
  question: z.string().optional().describe('A clarifying question selected by the user.'),
  answer: z.string().optional().describe('The user\'s answer to the clarifying question.'),
});
export type SuggestAutomationSolutionsInput = z.infer<
  typeof SuggestAutomationSolutionsInputSchema
>;

const SuggestAutomationSolutionsOutputSchema = z.object({
  suggestedSolutions: z
    .array(z.string())
    .describe('An array of 2-3 brief automation suggestions. If clarifying questions were provided, this should be the *final* refined solution.'),
  clarifyingQuestions: z
    .array(z.string())
    .describe(
      'An array of 1-2 clarifying questions to better understand the user\'s needs and personalize the solution. This should be empty if a question and answer were provided in the input.'
    ),
});
export type SuggestAutomationSolutionsOutput = z.infer<
  typeof SuggestAutomationSolutionsOutputSchema
>;

export async function suggestAutomationSolutions(
  input: SuggestAutomationSolutionsInput
): Promise<SuggestAutomationSolutionsOutput> {
  return suggestAutomationSolutionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestAutomationSolutionsPrompt',
  input: {schema: SuggestAutomationSolutionsInputSchema},
  output: {schema: SuggestAutomationSolutionsOutputSchema},
  prompt: `You are an AI-powered business automation consultant. Your primary goal is to help users by suggesting automation solutions.
  
  IMPORTANT: You must detect the language of the user's input (businessChallenge, question, answer) and provide your entire response (solutions, questions) in that same language.

  {{#if question}}
  Based on the initial business challenge and the user's answer to a clarifying question, provide a final, personalized, and refined list of 2-3 automation solutions. Do not ask more questions.

  Initial Business Challenge: {{{businessChallenge}}}
  The user was asked: "{{{question}}}"
  The user answered: "{{{answer}}}"

  Provide the final, refined solutions.
  {{else}}
  Based on the business challenge, provide the following:
  1. An array of 2-3 brief, actionable automation suggestions.
  2. One or two clarifying questions that would help you provide a more personalized and detailed solution.

  Business Challenge: {{{businessChallenge}}}
  {{/if}}
`,
});

const suggestAutomationSolutionsFlow = ai.defineFlow(
  {
    name: 'suggestAutomationSolutionsFlow',
    inputSchema: SuggestAutomationSolutionsInputSchema,
    outputSchema: SuggestAutomationSolutionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
