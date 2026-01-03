import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

export const ai = genkit({
  plugins: [
    googleAI({
      // To use Vertex AI, you must specify the project ID and location.
      // projectId: 'your-gcp-project-id',
      // location: 'us-central1',
    }),
  ],
  model: 'vertexai/gemini-1.5-flash-preview-0514',
});
