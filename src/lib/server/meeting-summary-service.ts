import "server-only";

import { zodTextFormat } from "openai/helpers/zod";
import { meetingSummaryInstructions } from "@/lib/prompts/meeting-summary";
import { meetingSummarySchema, type AIProvider } from "@/lib/meeting-summary";
import { createProviderClient } from "@/lib/server/ai-providers";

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
) {
	const { client, model } = createProviderClient(provider);
	const response = await client.responses.parse({
		model,
		input: [
			{ role: "system", content: meetingSummaryInstructions },
			{
				role: "user",
				content: `Проанализируй эту расшифровку встречи:\n\n${transcript}`,
			},
		],
		text: {
			format: zodTextFormat(meetingSummarySchema, "meeting_summary"),
		},
	});

	if (!response.output_parsed) {
		throw new EmptyMeetingSummaryError();
	}

	return response.output_parsed;
}
