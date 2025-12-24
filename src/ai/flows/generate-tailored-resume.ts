'use server';
/**
 * @fileOverview A resume generator AI agent.
 *
 * - generateTailoredResume - A function that handles the resume generation process.
 * - GenerateTailoredResumeInput - The input type for the generateTailoredResume function.
 * - GenerateTailoredResumeOutput - The return type for the generateTailoredResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateTailoredResumeInputSchema = z.object({
  skills: z.string().describe('List of skills relevant to the job application.'),
  experience: z.string().describe('Description of prior work experience.'),
  jobDescription: z.string().describe('Description of the job for which the resume is being tailored.'),
});
export type GenerateTailoredResumeInput = z.infer<typeof GenerateTailoredResumeInputSchema>;

const GenerateTailoredResumeOutputSchema = z.object({
  resume: z.string().describe('The tailored resume generated based on the input data.'),
});
export type GenerateTailoredResumeOutput = z.infer<typeof GenerateTailoredResumeOutputSchema>;

export async function generateTailoredResume(input: GenerateTailoredResumeInput): Promise<GenerateTailoredResumeOutput> {
  return generateTailoredResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTailoredResumePrompt',
  input: {schema: GenerateTailoredResumeInputSchema},
  output: {schema: GenerateTailoredResumeOutputSchema},
  prompt: `You are a resume expert specializing in tailoring resumes to specific job descriptions.

You will use the following information to generate a tailored resume.

Skills: {{{skills}}}
Experience: {{{experience}}}
Job Description: {{{jobDescription}}}

Generate a resume that highlights the relevant skills and experience for the job description. The resume should be well-formatted and easy to read. Include only the information that is relevant to the job description. Do not hallucinate.
`,
});

const generateTailoredResumeFlow = ai.defineFlow(
  {
    name: 'generateTailoredResumeFlow',
    inputSchema: GenerateTailoredResumeInputSchema,
    outputSchema: GenerateTailoredResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
