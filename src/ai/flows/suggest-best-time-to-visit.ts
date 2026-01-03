'use server';
/**
 * @fileOverview Suggests the least crowded time slots for hospital visits.
 *
 * - suggestBestTimeToVisit - A function that returns the suggested time slots.
 * - SuggestBestTimeToVisitInput - The input type for the suggestBestTimeToVisit function.
 * - SuggestBestTimeToVisitOutput - The return type for the suggestBestTimeToVisit function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestBestTimeToVisitInputSchema = z.object({
  department: z.string().describe('The department or service the patient is visiting, e.g., OPD, Diagnostics, Emergency.'),
  urgency: z.string().describe('The urgency of the visit, e.g., routine, urgent.'),
  dayOfWeek: z.string().describe('The day of the week for the visit.'),
});
export type SuggestBestTimeToVisitInput = z.infer<typeof SuggestBestTimeToVisitInputSchema>;

const SuggestBestTimeToVisitOutputSchema = z.object({
  suggestedTimeSlot: z.string().describe('The suggested time slot for the visit, e.g., 2:30 PM - 4:00 PM.'),
  reason: z.string().describe('The reason for the suggested time slot, e.g., Least crowded time based on historical data.'),
});
export type SuggestBestTimeToVisitOutput = z.infer<typeof SuggestBestTimeToVisitOutputSchema>;

export async function suggestBestTimeToVisit(input: SuggestBestTimeToVisitInput): Promise<SuggestBestTimeToVisitOutput> {
  return suggestBestTimeToVisitFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestBestTimeToVisitPrompt',
  input: {schema: SuggestBestTimeToVisitInputSchema},
  output: {schema: SuggestBestTimeToVisitOutputSchema},
  prompt: `You are an AI assistant that suggests the best time to visit a hospital department based on crowd levels.
  Consider the department: {{{department}}}, urgency: {{{urgency}}}, and day of the week: {{{dayOfWeek}}}.
  Provide a specific time slot and the reasoning behind it.
  Respond in the format: { suggestedTimeSlot: "<time slot>", reason: "<reason>" }`,
});

const suggestBestTimeToVisitFlow = ai.defineFlow(
  {
    name: 'suggestBestTimeToVisitFlow',
    inputSchema: SuggestBestTimeToVisitInputSchema,
    outputSchema: SuggestBestTimeToVisitOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
