import chalk from "chalk";
import prompts from "prompts";

import * as claude from "./llms/claude";
import * as gemini from "./llms/gemini";
import * as grok from "./llms/grok";
import * as openai from "./llms/openai";

const LLMS = [openai, gemini, claude, grok];

const cancelHandler = () => {
	process.exit(1);
};

const main = async () => {
	console.log(chalk.cyan("\n  Choose your LLM\n"));

	const { model } = await prompts(
		{
			type: "select",
			name: "model",
			message: "Select a model (use ↑/↓ and Enter)",
			choices: LLMS.map((llm) => ({
				title: chalk.white(llm.name),
				value: llm,
			})),
			initial: 0,
		},
		{ onCancel: cancelHandler },
	);

	if (!model) {
		console.log(chalk.red("  Cancelled. Exiting.\n"));
		process.exit(1);
	}

	const selectedApiKey: string | undefined = await inputAPIKey(model);

	if (!selectedApiKey?.trim()) {
		console.log(chalk.red("  No API key provided. Exiting.\n"));

		process.exit(1);
	}

	model.createClient(selectedApiKey.trim());

	const question = "What is today's date?";
	console.log(chalk.cyan(`\n  Asking ${model.name}: ${chalk.italic(question)}\n`));

	try {
		const response = await model.ask(selectedApiKey.trim(), question);
		console.log(chalk.green("  Response:\n"));
		console.log(chalk.white(`  ${response.trim().replace(/\n/g, "\n  ")}\n`));
	} catch (err) {
		console.error(chalk.red("  Error:"), err instanceof Error ? err.message : err);
		process.exit(1);
	}

	process.exit(0);
};

const inputAPIKey = async (model: (typeof LLMS)[number]): Promise<string> => {
	const { apiKey } = await prompts(
		{
			type: "text",
			name: "apiKey",
			message: `Enter API key for ${model.name}:`,
			validate: (v) => (v.trim() ? true : "API key is required"),
		},
		{ onCancel: cancelHandler },
	);

	if (!apiKey) {
		return "";
	}

	return apiKey.trim();
};

main();
