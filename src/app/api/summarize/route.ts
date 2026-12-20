import { APIError } from "openai";
import { summarizeRequestSchema } from "@/lib/meeting-summary";
import {
	EmptyMeetingSummaryError,
	summarizeMeeting,
} from "@/lib/server/meeting-summary-service";
import { ProviderConfigurationError } from "@/lib/server/ai-providers";

export const runtime = "nodejs";
const MAX_REQUEST_SIZE = 1_000_000;

export async function POST(request: Request) {
	const contentLength = Number(request.headers.get("content-length"));
	if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_SIZE) {
		return Response.json(
			{ error: "Размер запроса не должен превышать 1 МБ." },
			{ status: 413 },
		);
	}

	let body: unknown;
	try {
		body = await request.json();
	} catch {
		return Response.json(
			{ error: "Некорректный JSON в запросе." },
			{ status: 400 },
		);
	}

	const parsed = summarizeRequestSchema.safeParse(body);
	if (!parsed.success) {
		return Response.json(
			{
				error:
					parsed.error.issues[0]?.message ??
					"Проверьте текст расшифровки.",
			},
			{ status: 400 },
		);
	}

	try {
		const summary = await summarizeMeeting(
			parsed.data.transcript,
			parsed.data.provider,
		);
		return Response.json({ summary });
	} catch (error) {
		if (error instanceof ProviderConfigurationError) {
			return Response.json({ error: error.message }, { status: 503 });
		}
		if (error instanceof EmptyMeetingSummaryError) {
			return Response.json({ error: error.message }, { status: 502 });
		}
		if (
			parsed.data.provider === "openai" &&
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
}
