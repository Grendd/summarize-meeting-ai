import type { AIProvider } from "@/lib/types/ai-provider";
import type { MeetingSummary } from "@/lib/types/meeting-summary";

type SummarizeResponse = {
	summary?: MeetingSummary;
	error?: string;
};

export async function summarizeMeeting(
	transcript: string,
	provider: AIProvider,
): Promise<MeetingSummary> {
	const response = await fetch("/api/summarize", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify({ transcript, provider }),
	});
	const data = (await response.json()) as SummarizeResponse;

	if (!response.ok || !data.summary) {
		throw new Error(
			data.error ?? "Не удалось обработать встречу. Попробуйте ещё раз.",
		);
	}

	return data.summary;
}
