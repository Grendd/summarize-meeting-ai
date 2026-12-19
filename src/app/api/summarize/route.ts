import { summarizeRequestSchema } from "@/lib/meeting-summary";
import {
	EmptyMeetingSummaryError,
	summarizeMeeting,
} from "@/lib/server/meeting-summary-service";
import { ProviderConfigurationError } from "@/lib/server/ai-providers";

export const runtime = "nodejs";

export async function POST(request: Request) {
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

		console.error("Meeting summary request failed:", error);
		return Response.json(
			{
				error: "Не удалось обработать встречу. Проверьте подключение и попробуйте ещё раз.",
			},
			{ status: 502 },
		);
	}
}
