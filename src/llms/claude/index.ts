export const name = "Claude";
export const id = "claude";

export function createClient(apiKey: string) {
  return { apiKey, name };
}
