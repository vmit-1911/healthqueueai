'use server';
/**
 * @fileOverview This file defines a Genkit flow for setting waiting time threshold alerts.
 *
 * The flow allows hospital administrators to set alerts for waiting times in different hospital departments.
 * It uses AI to filter and categorize the alerts based on severity.
 *
 * @interface SetWaitingTimeThresholdAlertsInput - Input for the setWaitingTimeThresholdAlerts function.
 * @interface SetWaitingTimeThresholdAlertsOutput - Output for the setWaitingTimeThresholdAlerts function.
 * @function setWaitingTimeThresholdAlerts - Main function to set waiting time threshold alerts.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SetWaitingTimeThresholdAlertsInputSchema = z.object({
  department: z.string().describe('The department for which to set the alert (e.g., OPD, Diagnostics, Emergency).'),
  thresholdMinutes: z.number().describe('The waiting time threshold in minutes.'),
  resource: z.string().describe('The specific resource for which to monitor availability (e.g., beds, doctors, equipment).').optional(),
});

export type SetWaitingTimeThresholdAlertsInput = z.infer<typeof SetWaitingTimeThresholdAlertsInputSchema>;

const SetWaitingTimeThresholdAlertsOutputSchema = z.object({
  alertSeverity: z.enum(['High', 'Medium', 'Low']).describe('The severity of the alert based on the threshold and current conditions.'),
  alertMessage: z.string().describe('A message describing the alert and recommended actions.'),
});

export type SetWaitingTimeThresholdAlertsOutput = z.infer<typeof SetWaitingTimeThresholdAlertsOutputSchema>;

export async function setWaitingTimeThresholdAlerts(input: SetWaitingTimeThresholdAlertsInput): Promise<SetWaitingTimeThresholdAlertsOutput> {
  return setWaitingTimeThresholdAlertsFlow(input);
}

const setWaitingTimeThresholdAlertsPrompt = ai.definePrompt({
  name: 'setWaitingTimeThresholdAlertsPrompt',
  input: {schema: SetWaitingTimeThresholdAlertsInputSchema},
  output: {schema: SetWaitingTimeThresholdAlertsOutputSchema},
  prompt: `You are an AI assistant helping hospital administrators manage resources and waiting times.

  Based on the department, waiting time threshold ({{thresholdMinutes}} minutes), and resource ({{resource}}), determine the severity of the alert and generate an appropriate alert message.

  Consider current conditions and historical data to assess the potential impact.
  The department is {{department}}.

  Examples:
  - If the waiting time threshold for the Emergency department is set to 30 minutes, and current waiting times are already exceeding 45 minutes, set severity to "High" and recommend immediate action.
  - If the waiting time threshold for OPD is set to 60 minutes, and current waiting times are around 50 minutes, set severity to "Medium" and suggest monitoring the situation.
  - If the waiting time threshold for Diagnostics is set to 90 minutes, and current waiting times are well below the threshold, set severity to "Low" and indicate that no immediate action is required.

  Respond with the alert severity and message, appropriately suggesting monitoring, action, or no action needed:

  {
    "alertSeverity": "Severity",
    "alertMessage": "Alert message"
  }`,
});

const setWaitingTimeThresholdAlertsFlow = ai.defineFlow(
  {
    name: 'setWaitingTimeThresholdAlertsFlow',
    inputSchema: SetWaitingTimeThresholdAlertsInputSchema,
    outputSchema: SetWaitingTimeThresholdAlertsOutputSchema,
  },
  async input => {
    const {output} = await setWaitingTimeThresholdAlertsPrompt(input);
    return output!;
  }
);
