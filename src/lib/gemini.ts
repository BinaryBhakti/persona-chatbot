import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  console.warn(
    "[gemini] GEMINI_API_KEY is not set. The /api/chat endpoint will fail until you add it to .env.local."
  );
}

const client = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ?? "");

// Models tried in order. If a model returns 429 (quota exhausted) we fall
// through to the next. Order is "most generous free quota" first.
const MODEL_FALLBACK_CHAIN = [
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash-lite",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-flash-latest",
];

function isQuotaError(err: unknown): boolean {
  const e = err as { status?: number; message?: string };
  return e?.status === 429 || /quota|rate/i.test(e?.message ?? "");
}

export async function callGemini(
  systemPrompt: string,
  userMessage: string
): Promise<string> {
  let lastError: unknown = null;

  for (const modelName of MODEL_FALLBACK_CHAIN) {
    try {
      const model = client.getGenerativeModel({
        model: modelName,
        systemInstruction: systemPrompt,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        },
      });

      const result = await model.generateContent(userMessage);
      const text = result.response.text();
      if (!text) throw new Error("Empty response from Gemini");

      console.log(`[gemini] used model: ${modelName}`);
      return text;
    } catch (err) {
      lastError = err;
      if (isQuotaError(err)) {
        console.warn(
          `[gemini] ${modelName} quota exhausted, trying next model...`
        );
        continue;
      }
      throw err;
    }
  }

  throw lastError ?? new Error("All Gemini models failed");
}
