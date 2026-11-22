import type { Client } from "discord.js";
import type { Result } from "neverthrow";
import type { AppError } from "@/errors/errors";

export interface IDiscordClient {
	getReady: () => void;
	login: () => Promise<Result<void, AppError>>;
	subscribeToEvents: (client: Client) => Result<void, AppError>;
}
