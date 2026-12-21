import "server-only";

import { zodTextFormat } from "openai/helpers/zod";
import { meetingSummaryInstructions } from "@/lib/prompts/meeting-summary";
import { meetingSummarySchema } from "@/lib/schemas/meeting-summary";
import type { AIProvider } from "@/lib/types/ai-provider";
import { createTranscriptSources } from "@/lib/transcript-sources";
import { createProviderClient } from "@/lib/server/ai-providers";
import { normalizeMeetingSummary } from "@/lib/server/normalize-meeting-summary";
import type { MeetingSummary } from "@/lib/types/meeting-summary";

export class EmptyMeetingSummaryError extends Error {
	constructor() {
		super(
			"Не удалось получить структурированное резюме. Попробуйте ещё раз.",
		);
		this.name = "EmptyMeetingSummaryError";
	}
}

export async function summarizeMeeting(
	transcript: string,
	provider: AIProvider,
): Promise<MeetingSummary> {
	const { client, model } = createProviderClient(provider);
	const sources = createTranscriptSources(transcript);
	const response = await client.responses.parse({
		model,
		input: [
			{ role: "system", content: meetingSummaryInstructions },
			{
				role: "user",
				content: `Проанализируй расшифровку встречи. Используй фрагменты с указанными ID:\n\n${JSON.stringify(sources)}`,
			},
		],
		text: {
			format: zodTextFormat(meetingSummarySchema, "meeting_summary"),
		},
	});

	if (!response.output_parsed) {
		throw new EmptyMeetingSummaryError();
	}

	return normalizeMeetingSummary(response.output_parsed, sources);
}
