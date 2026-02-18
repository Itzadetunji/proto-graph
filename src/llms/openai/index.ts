export const name = "OpenAI";
export const id = "openai";

export function createClient(apiKey: string) {
  return { apiKey, name };
}
