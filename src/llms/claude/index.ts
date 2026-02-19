import Anthropic from "@anthropic-ai/sdk";

export const name = "Claude";
export const id = "claude";

export function createClient(apiKey: string) {
  return new Anthropic({ apiKey });
}

export async function ask(apiKey: string, prompt: string): Promise<string> {
  const client = createClient(apiKey);
  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });
  const block = message.content.find((b) => b.type === "text");
  if (!block || block.type !== "text") throw new Error("No response from Claude");
  return block.text;
}
