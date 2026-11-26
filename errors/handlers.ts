import { logger } from "../logger";
import { AppError } from "./errors";

/**
 * Logs any thrown/returned error in one consistent shape.
 * @param message What failed, e.g. "client login failed".
 * @param context Extra fields to attach to the log entry, e.g. `{ commandName }`.
 */
export const handleAppError = (
	message: string,
	error: unknown,
	context: Record<string, unknown> = {},
) => {
	const code = error instanceof AppError ? error.code : "UNEXPECTED_ERROR";
	const errorMessage = error instanceof Error ? error.message : String(error);

	logger.error(message, { ...context, code, errorMessage });
};

export const handleCommandError = (commandName: string, error: unknown) =>
	handleAppError("Command failed", error, { commandName });
