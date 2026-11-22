import type { AppErrorCode } from "./enums";

export class AppError extends Error {
	override name = "AppError";

	constructor(
		message: string,
		public code: AppErrorCode,
	) {
		super(message);
	}
}
