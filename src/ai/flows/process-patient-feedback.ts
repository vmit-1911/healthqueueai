'use server';

/**
 * @fileOverview A flow to process patient feedback and improve wait time predictions.
 *
 * - processPatientFeedback - A function that handles the processing of patient feedback.
 * - ProcessPatientFeedbackInput - The input type for the processPatientFeedback function.
 * - ProcessPatientFeedbackOutput - The return type for the processPatientFeedback function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProcessPatientFeedbackInputSchema = z.object({
  predictedWaitTime: z.number().describe('The predicted wait time in minutes.'),
  actualWaitTime: z.number().describe('The actual wait time in minutes reported by the patient.'),
  patientFeedback: z.string().describe('Additional feedback from the patient about their experience.'),
});
export type ProcessPatientFeedbackInput = z.infer<typeof ProcessPatientFeedbackInputSchema>;

const ProcessPatientFeedbackOutputSchema = z.object({
  feedbackSummary: z.string().describe('A summary of the patient feedback and its impact on future wait time predictions.'),
});
export type ProcessPatientFeedbackOutput = z.infer<typeof ProcessPatientFeedbackOutputSchema>;

export async function processPatientFeedback(input: ProcessPatientFeedbackInput): Promise<ProcessPatientFeedbackOutput> {
  return processPatientFeedbackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'processPatientFeedbackPrompt',
  input: {schema: ProcessPatientFeedbackInputSchema},
  output: {schema: ProcessPatientFeedbackOutputSchema},
  prompt: `You are an AI assistant that analyzes patient feedback to improve hospital wait time predictions.

  You will receive the predicted wait time, the actual wait time reported by the patient, and any additional feedback they provided.

  Your goal is to summarize the feedback and explain how it should be used to adjust future wait time predictions.

  Predicted Wait Time: {{predictedWaitTime}} minutes
  Actual Wait Time: {{actualWaitTime}} minutes
  Patient Feedback: {{patientFeedback}}
  
  Provide a feedbackSummary explaining the discrepancy between predicted and actual times, and suggesting adjustments for future predictions. Also highlight important points from the patient feedback.
  `,
});

const processPatientFeedbackFlow = ai.defineFlow(
  {
    name: 'processPatientFeedbackFlow',
    inputSchema: ProcessPatientFeedbackInputSchema,
    outputSchema: ProcessPatientFeedbackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
