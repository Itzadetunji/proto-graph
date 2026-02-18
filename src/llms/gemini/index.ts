export const name = "Gemini";
export const id = "gemini";

export function createClient(apiKey: string) {
  return { apiKey, name };
}
