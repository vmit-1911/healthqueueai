'use server';

/**
 * @fileOverview This file defines a Genkit flow for explaining data insights in simple language.
 *
 * The flow takes a complex data summary as input and returns a simplified, human-readable explanation.
 * It is designed to help hospital administrators quickly understand factors influencing waiting times and resource availability.
 *
 * @interface ExplainDataInsightsInput - The input schema for the explainDataInsights flow.
 * @interface ExplainDataInsightsOutput - The output schema for the explainDataInsights flow.
 * @function explainDataInsights - The main function to trigger the data insights explanation flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainDataInsightsInputSchema = z.object({
  dataSummary: z.string().describe('A detailed summary of hospital data, including waiting times, resource availability, and other relevant metrics.'),
  language: z.string().optional().default('en').describe('The language in which the explanation should be provided. Defaults to English.'),
});
export type ExplainDataInsightsInput = z.infer<typeof ExplainDataInsightsInputSchema>;

const ExplainDataInsightsOutputSchema = z.object({
  simpleExplanation: z.string().describe('A simplified, human-readable explanation of the data summary, tailored for quick understanding.'),
});
export type ExplainDataInsightsOutput = z.infer<typeof ExplainDataInsightsOutputSchema>;


export async function explainDataInsights(input: ExplainDataInsightsInput): Promise<ExplainDataInsightsOutput> {
  return explainDataInsightsFlow(input);
}

const explainDataInsightsPrompt = ai.definePrompt({
  name: 'explainDataInsightsPrompt',
  input: {schema: ExplainDataInsightsInputSchema},
  output: {schema: ExplainDataInsightsOutputSchema},
  prompt: `You are an AI assistant specialized in simplifying complex hospital data for administrators.

  Your task is to provide a clear and concise explanation of the provided data summary in the specified language.
  Focus on the key factors influencing waiting times and resource availability. Avoid technical jargon and present the information in a way that is easy to understand.
  Target language: {{{language}}}

  Data Summary: {{{dataSummary}}}

  Simplified Explanation: `,
});

const explainDataInsightsFlow = ai.defineFlow(
  {
    name: 'explainDataInsightsFlow',
    inputSchema: ExplainDataInsightsInputSchema,
    outputSchema: ExplainDataInsightsOutputSchema,
  },
  async input => {
    const {output} = await explainDataInsightsPrompt(input);
    return output!;
  }
);
