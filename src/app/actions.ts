'use server';

import {
  explainDataInsights,
  type ExplainDataInsightsInput,
} from '@/ai/flows/explain-data-insights';
import {
  processPatientFeedback,
  type ProcessPatientFeedbackInput,
} from '@/ai/flows/process-patient-feedback';
import {
  sendEmergencyAlert,
  type SendEmergencyAlertInput,
} from '@/ai/flows/send-emergency-alerts-via-gemini';
import {
  setWaitingTimeThresholdAlerts,
  type SetWaitingTimeThresholdAlertsInput,
} from '@/ai/flows/set-waiting-time-threshold-alerts';
import {
  suggestBestTimeToVisit,
  type SuggestBestTimeToVisitInput,
} from '@/ai/flows/suggest-best-time-to-visit';
import {
  translateText,
  type TranslateTextInput,
} from '@/ai/flows/provide-multilingual-support';

export async function getSimpleExplanation(input: ExplainDataInsightsInput) {
  return await explainDataInsights(input);
}

export async function submitPatientFeedback(
  input: ProcessPatientFeedbackInput
) {
  return await processPatientFeedback(input);
}

export async function triggerEmergencyAlert(input: SendEmergencyAlertInput) {
  return await sendEmergencyAlert(input);
}

export async function createSmartAlert(
  input: SetWaitingTimeThresholdAlertsInput
) {
  return await setWaitingTimeThresholdAlerts(input);
}

export async function getBestTimeSuggestion(
  input: SuggestBestTimeToVisitInput
) {
  return await suggestBestTimeToVisit(input);
}

export async function translate(input: TranslateTextInput) {
  return await translateText(input);
}
