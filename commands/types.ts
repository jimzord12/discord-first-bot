import type {
	ChatInputCommandInteraction,
	InteractionReplyOptions,
	SlashCommandOptionsOnlyBuilder,
} from "discord.js";
import type { Result } from "neverthrow";
import type { AppError } from "../errors/errors";

export type ReplyContent =
	| string
	| Pick<InteractionReplyOptions, "content" | "embeds" | "files">;

export interface DiscordCommand {
	data: SlashCommandOptionsOnlyBuilder;
	execute: (
		interaction: ChatInputCommandInteraction,
	) => Promise<Result<void, AppError>>;
}
