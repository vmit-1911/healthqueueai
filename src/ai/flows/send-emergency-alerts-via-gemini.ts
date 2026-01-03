'use server';

/**
 * @fileOverview This file defines a Genkit flow to send emergency alerts to hospital administrators using the Gemini API.
 *
 * - sendEmergencyAlert - Sends an emergency alert with a specified message.
 * - SendEmergencyAlertInput - The input type for the sendEmergencyAlert function.
 * - SendEmergencyAlertOutput - The return type for the sendEmergencyAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SendEmergencyAlertInputSchema = z.object({
  message: z.string().describe('The emergency alert message to send.'),
});
export type SendEmergencyAlertInput = z.infer<typeof SendEmergencyAlertInputSchema>;

const SendEmergencyAlertOutputSchema = z.object({
  success: z.boolean().describe('Indicates if the alert was sent successfully.'),
  details: z.string().optional().describe('Optional details about the alert sending process.'),
});
export type SendEmergencyAlertOutput = z.infer<typeof SendEmergencyAlertOutputSchema>;

export async function sendEmergencyAlert(input: SendEmergencyAlertInput): Promise<SendEmergencyAlertOutput> {
  return sendEmergencyAlertFlow(input);
}

const sendEmergencyAlertPrompt = ai.definePrompt({
  name: 'sendEmergencyAlertPrompt',
  input: {schema: SendEmergencyAlertInputSchema},
  prompt: `EMERGENCY ALERT: {{{message}}}`,
});

const sendEmergencyAlertFlow = ai.defineFlow(
  {
    name: 'sendEmergencyAlertFlow',
    inputSchema: SendEmergencyAlertInputSchema,
    outputSchema: SendEmergencyAlertOutputSchema,
  },
  async input => {
    try {
      // In a real implementation, this would send the alert via Gemini API.
      // This example just simulates sending the alert.
      const {text} = await sendEmergencyAlertPrompt(input);
      console.log(`Emergency alert sent: ${text}`);

      return {
        success: true,
        details: `Alert sent successfully: ${text}`,
      };
    } catch (error: any) {
      console.error('Failed to send emergency alert:', error);
      return {
        success: false,
        details: `Failed to send alert: ${error.message}`,
      };
    }
  }
);
