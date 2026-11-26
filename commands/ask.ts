import {
	type ChatInputCommandInteraction,
	SlashCommandBuilder,
} from "discord.js";
import { err, ok } from "neverthrow";
import type { DiscordCommand } from "@/commands/types";
import { AppError } from "@/errors/errors";
import { replyWhenReady } from "@/utils";

const data = new SlashCommandBuilder()
	.setName("ask-broski")
	.setDescription("Answers questions in a dripping manner.")
	.addStringOption((option) =>
		option
			.setName("question")
			.setDescription("What would you like to ask?")
			.setRequired(true),
	);

const execute: DiscordCommand["execute"] = async (
	interaction: ChatInputCommandInteraction,
) => {
	const question = interaction.options.getString("question", true);

	try {
		await replyWhenReady(interaction, async () => {
			const response = await askFakeAi(question);
			return {
				embeds: [
					{
						title: "AI Answer",
						description: response,
					},
				],
			};
		});

		return ok();
	} catch (error) {
		const message =
			error instanceof Error ? error.message : "Could not answer question";
		return err(new AppError(message, "UNEXPECTED_ERROR"));
	}
};

async function askFakeAi(question: string): Promise<string> {
	await Bun.sleep(1_500);

	if (question.toLowerCase().includes("typescript")) {
		return "TypeScript checks types before your JavaScript runs.";
	}

	return "This demo has a canned answer for TypeScript. Try asking what TypeScript does.";
}

export const ask = { execute, data } satisfies DiscordCommand;
