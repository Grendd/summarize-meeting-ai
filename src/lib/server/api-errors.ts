import "server-only";

import { APIError } from "openai";
import type { AIProvider } from "@/lib/types/ai-provider";
import { ProviderConfigurationError } from "@/lib/server/ai-providers";
import { EmptyMeetingSummaryError } from "@/lib/server/meeting-summary-service";

export class ApiRequestError extends Error {
	constructor(
		message: string,
		readonly status: 400 | 413,
	) {
		super(message);
		this.name = "ApiRequestError";
	}
}

export function createApiErrorResponse(
	error: unknown,
	provider?: AIProvider,
): Response {
	if (error instanceof ApiRequestError) {
		return Response.json(
			{ error: error.message },
			{ status: error.status },
		);
	}

	if (error instanceof ProviderConfigurationError) {
		return Response.json({ error: error.message }, { status: 503 });
	}

	if (error instanceof EmptyMeetingSummaryError) {
		return Response.json({ error: error.message }, { status: 502 });
	}

	if (
		provider === "openai" &&
		error instanceof APIError &&
		(error.code === "credit_balance_exhausted" ||
			error.code === "insufficient_quota" ||
			error.type === "insufficient_quota")
	) {
		console.error("OpenAI API quota exhausted:", error);
		return Response.json(
			{
				error: "У OpenAI API исчерпан баланс или лимит использования. Проверьте Billing и Limits в OpenAI Platform либо выберите другого провайдера.",
			},
			{ status: 402 },
		);
	}

	console.error("Meeting summary request failed:", error);
	return Response.json(
		{
			error: "Не удалось обработать встречу. Проверьте подключение и попробуйте ещё раз.",
		},
		{ status: 502 },
	);
}
