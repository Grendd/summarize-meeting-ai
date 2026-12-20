import "server-only";

import { zodTextFormat } from "openai/helpers/zod";
import { meetingSummaryInstructions } from "@/lib/prompts/meeting-summary";
import { meetingSummarySchema } from "@/lib/schemas/meeting-summary";
import type { AIProvider } from "@/lib/types/ai-provider";
import { createTranscriptSources } from "@/lib/transcript-sources";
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

	const validSourceIds = new Set(sources.map((source) => source.id));
	const validateSourceIds = (ids: string[]) => {
		const validIds = ids.filter((id) => validSourceIds.has(id));
		if (validIds.length !== ids.length) {
			console.error("Meeting summary returned unknown source IDs:", ids);
		}
		return [...new Set(validIds)];
	};
	const summarySections = response.output_parsed.summarySections.map(
		(section) => ({
			...section,
			sourceIds: validateSourceIds(section.sourceIds),
		}),
	);
	const tasks = response.output_parsed.tasks.map((task) => ({
		...task,
		sourceIds: validateSourceIds(task.sourceIds),
	}));
	const summary = summarySections
		.map(({ heading, content }) =>
			heading ? `**${heading}**\n${content}` : content,
		)
		.join("\n\n");

	return {
		title: response.output_parsed.title,
		summary,
		summarySections,
		tasks,
	};
}
