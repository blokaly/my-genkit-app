import { googleAI } from '@genkit-ai/google-genai';
import { genkit } from "genkit";
import { dirname } from "path";
import { fileURLToPath } from "url";
import {config} from "./config.js";

export const ai = genkit({
  plugins: [googleAI({apiKey:config.GEMINI_API_KEY})],
  model: googleAI.model("gemini-2.5-flash-lite"),
  promptDir: dirname(fileURLToPath(import.meta.url)),
});

export { z } from "genkit";
