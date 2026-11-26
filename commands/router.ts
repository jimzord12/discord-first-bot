import type { ChatInputCommandInteraction } from "discord.js";
import { err, ok, type Result } from "neverthrow";
import { AppError } from "../errors/errors";
import * as commands from ".";
import type { DiscordCommand } from "./types";

const _commands = Object.entries(commands).map(
	([, v]) => [v.data.name, v] as const,
);

const commandsMap = new Map(_commands); // ChatGPT #2 Issue Fix

export const commandsRouter = (
	interaction: ChatInputCommandInteraction,
): Result<DiscordCommand, AppError> => {
	const name = interaction.commandName;
	const command = commandsMap.get(name);

	if (command) return ok(command);
	return err(new AppError(`command not found: ${name}`, "INVALID_INPUT"));
};
