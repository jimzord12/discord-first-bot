import { Client, Events, GatewayIntentBits } from "discord.js";
import { err, ok } from "neverthrow";
import { config } from "@/config.ts";
import { AppError } from "@/errors/errors";
import { handleAppError } from "@/errors/handlers";
import { logger } from "@/logger.ts";
import type { IDiscordClient } from "./types";

export class DiscordClientWrapper implements IDiscordClient {
	constructor(public client: Client) {}

	getReady() {
		client.once(Events.ClientReady, (readyClient) => {
			logger.info({ userTag: readyClient.user.tag }, "Discord client ready");
		});
	}

	async login() {
		if (!this.client.login)
			return err(new AppError("client login failed", "UNEXPECTED_ERROR"));

		try {
			await this.client.login(token);
			return ok();
		} catch (error) {
			handleAppError("client login failed", error);
			return err(new AppError("client login failed", "UNEXPECTED_ERROR"));
		}
	}

	subscribeToEvents() {
		if (!this.client)
			return err(
				new AppError("client is not initiated. use ", "UNEXPECTED_ERROR"),
			);

		eventSubs(this.client);
		return ok();
	}
}

const { token } = config;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

logger.info("Starting Discord client");

const eventSubs = (client: Client) => {
	client.on(Events.ShardReconnecting, (shardId) => {
		logger.info({ shardId }, "Gateway reconnecting");
	});

	client.on(Events.ShardReady, (shardId) => {
		logger.info({ shardId }, "Gateway session ready");
	});

	client.on(Events.ShardResume, (shardId) => {
		logger.info({ shardId }, "Gateway session resumed");
	});

	client.on(Events.ShardDisconnect, (event, shardId) => {
		logger.warn({ shardId, closeCode: event.code }, "Gateway disconnected");
	});

	client.on(Events.ShardError, (error, shardId) => {
		logger.error({ shardId, errorMessage: error.message }, "Gateway error");
	});
};
