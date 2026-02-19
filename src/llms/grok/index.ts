import { createXai } from "@ai-sdk/xai";
import { generateText } from "ai";

export const name = "Grok";
export const id = "grok";

const MODEL_ID = "grok-4-1-fast-reasoning";

export function createClient(apiKey: string) {
  return createXai({ apiKey });
}

export async function ask(apiKey: string, prompt: string): Promise<string> {
  const xai = createXai({ apiKey });
  const { text } = await generateText({
    model: xai(MODEL_ID),
    prompt,
  });
  if (text == null) throw new Error("No response from Grok");
  return text;
}
