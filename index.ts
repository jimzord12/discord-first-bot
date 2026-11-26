import { Client, Events, GatewayIntentBits, MessageFlags } from "discord.js";
import { DiscordClientWrapper } from "@/client/index.ts";
import { handleCommandError } from "@/errors/handlers.ts";
import { commandsRouter } from "./commands/router.ts";
import { logger } from "./logger.ts";

const client = new Client({ intents: [GatewayIntentBits.Guilds] });
logger.info("Created Discord client");

const clientManager = new DiscordClientWrapper(client);
clientManager.getReady();
clientManager.login();

client.on(Events.InteractionCreate, async (interaction) => {
	if (!interaction.isChatInputCommand()) return;

	const { commandName } = interaction;

	try {
		const lookup = commandsRouter(interaction);
		// await interaction.reply("Artificial Error");

		if (lookup.isErr()) {
			handleCommandError(commandName, lookup.error);
			await interaction.reply({
				content: "I could not find the command.",
				flags: MessageFlags.Ephemeral,
			});
			return;
		}

		const execution = await lookup.value.execute(interaction); // Asume we take user's input, e.g, prompt for AI Agent

		if (execution.isErr()) {
			handleCommandError(commandName, execution.error);

			if (!interaction.deferred && !interaction.replied) {
				await interaction.reply({
					content: "Something went wrong while trying to execute the command.",
					flags: MessageFlags.Ephemeral,
				});
				return;
			}

			if (interaction.deferred && !interaction.replied) {
				await interaction.editReply(
					"Something went wrong while trying to execute the command.",
				);
			}
		}
	} catch (error) {
		// Last line of defence: replying itself failed (expired token, network, ...).
		// We can't tell the user anything, so log it and keep the process alive.
		handleCommandError(commandName, error);
	}
});
