import OpenAI from "openai";

export const name = "OpenAI";
export const id = "openai";

export const createClient = (apiKey: string) => {
	return new OpenAI({ apiKey });
};

export const ask = async (apiKey: string, prompt: string): Promise<string> => {
	const client = createClient(apiKey);
	const completion = await client.chat.completions.create({
		model: "gpt-5.2",
		messages: [{ role: "user", content: prompt }],
	});
	const text = completion.choices[0]?.message?.content;
	if (text == null) throw new Error("No response from OpenAI");
	return text;
};
