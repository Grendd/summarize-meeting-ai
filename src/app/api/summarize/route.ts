import { summarizeRequestSchema } from "@/lib/schemas/summarize-request";
import { createApiErrorResponse, ApiRequestError } from "@/lib/server/api-errors";
import { summarizeMeeting } from "@/lib/server/meeting-summary-service";
import type { AIProvider } from "@/lib/types/ai-provider";

export const runtime = "nodejs";
const MAX_REQUEST_SIZE = 1_000_000;

export async function POST(request: Request) {
	let provider: AIProvider | undefined;
	try {
		const contentLength = Number(request.headers.get("content-length"));
		if (Number.isFinite(contentLength) && contentLength > MAX_REQUEST_SIZE) {
			throw new ApiRequestError(
				"Размер запроса не должен превышать 1 МБ.",
				413,
			);
		}

		let body: unknown;
		try {
			body = await request.json();
		} catch {
			throw new ApiRequestError("Некорректный JSON в запросе.", 400);
		}

		const parsed = summarizeRequestSchema.safeParse(body);
		if (!parsed.success) {
			throw new ApiRequestError(
				parsed.error.issues[0]?.message ??
					"Проверьте текст расшифровки.",
				400,
			);
		}

		provider = parsed.data.provider;
		const summary = await summarizeMeeting(
			parsed.data.transcript,
			provider,
		);
		return Response.json({ summary });
	} catch (error) {
		return createApiErrorResponse(error, provider);
	}
}
