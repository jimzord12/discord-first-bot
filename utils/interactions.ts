import { type ChatInputCommandInteraction, MessageFlags } from "discord.js";
import type { ReplyContent } from "@/commands/types";

const DEFER_AFTER_MS = 1_000;

type ReplyWhenReadyOptions = {
	ephemeral?: boolean;
};

export async function replyWhenReady(
	interaction: ChatInputCommandInteraction,
	work: () => ReplyContent | Promise<ReplyContent>,
	{ ephemeral = false }: ReplyWhenReadyOptions = {},
): Promise<void> {
	const shouldDefer = Symbol("defer");
	const { promise: deferAfterDelay, resolve: resolveDelay } =
		Promise.withResolvers<typeof shouldDefer>();

	const timer = setTimeout(() => resolveDelay(shouldDefer), DEFER_AFTER_MS);

	const replyPayload = Promise.try(work).then((result) =>
		typeof result === "string" ? { content: result } : result,
	);

	const firstResult = await Promise.race([
		replyPayload,
		deferAfterDelay,
	]).finally(() => clearTimeout(timer));

	const visibility = ephemeral
		? ({ flags: MessageFlags.Ephemeral } as const)
		: {};

	if (firstResult === shouldDefer) {
		await interaction.deferReply(visibility);
		const payload = await replyPayload;
		await interaction.editReply(payload);
		return;
	}

	await interaction.reply({ ...firstResult, ...visibility });
}
