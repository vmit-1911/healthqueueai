import { config } from 'dotenv';
config();

import '@/ai/flows/explain-data-insights.ts';
import '@/ai/flows/set-waiting-time-threshold-alerts.ts';
import '@/ai/flows/provide-multilingual-support.ts';
import '@/ai/flows/process-patient-feedback.ts';
import '@/ai/flows/send-emergency-alerts-via-gemini.ts';
import '@/ai/flows/suggest-best-time-to-visit.ts';