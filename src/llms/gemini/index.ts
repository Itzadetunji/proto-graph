import { GoogleGenAI } from "@google/genai";

export const name = "Gemini";
export const id = "gemini";

export const createClient = (apiKey: string) => {
	return new GoogleGenAI({ apiKey });
};

export const ask = async (apiKey: string, prompt: string): Promise<string> => {
	const ai = createClient(apiKey);
	const response = await ai.models.generateContent({
		model: "gemini-3-pro",
		contents: prompt,
	});
	const text = response.text;
	if (text == null) throw new Error("No response from Gemini");
	return text;
};
