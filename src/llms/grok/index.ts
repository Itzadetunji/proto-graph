export const name = "Grok";
export const id = "grok";

export function createClient(apiKey: string) {
  return { apiKey, name };
}
