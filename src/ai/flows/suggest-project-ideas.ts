'use server';

/**
 * @fileOverview Suggests project ideas based on student skills, domain, and semester.
 *
 * - suggestProjectIdeas - A function that suggests project ideas.
 * - SuggestProjectIdeasInput - The input type for the suggestProjectIdeas function.
 * - SuggestProjectIdeasOutput - The return type for the suggestProjectIdeas function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestProjectIdeasInputSchema = z.object({
  skills: z
    .string()
    .describe('The skills of the student, comma separated.'),
  domain: z.string().describe('The domain of interest for the student.'),
  semester: z.string().describe('The current semester of the student.'),
});
export type SuggestProjectIdeasInput = z.infer<typeof SuggestProjectIdeasInputSchema>;

const SuggestProjectIdeasOutputSchema = z.object({
  projectIdeas: z
    .string()
    .describe('A list of project ideas tailored to the student.'),
});
export type SuggestProjectIdeasOutput = z.infer<typeof SuggestProjectIdeasOutputSchema>;

export async function suggestProjectIdeas(
  input: SuggestProjectIdeasInput
): Promise<SuggestProjectIdeasOutput> {
  return suggestProjectIdeasFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestProjectIdeasPrompt',
  input: {schema: SuggestProjectIdeasInputSchema},
  output: {schema: SuggestProjectIdeasOutputSchema},
  prompt: `You are a helpful AI assistant designed to suggest project ideas to students.

  Given the student's skills, domain of interest, and current semester, suggest relevant project ideas that would be suitable for them.

  Skills: {{{skills}}}
  Domain: {{{domain}}}
  Semester: {{{semester}}}

  Provide a list of project ideas that are tailored to the student's specific context.
  The project idea should be innovative and should help the student build their portfolio.
  Format the response as a bulleted list.
  `,
});

const suggestProjectIdeasFlow = ai.defineFlow(
  {
    name: 'suggestProjectIdeasFlow',
    inputSchema: SuggestProjectIdeasInputSchema,
    outputSchema: SuggestProjectIdeasOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
