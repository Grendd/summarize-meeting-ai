import { z } from "zod";

export const aiProviderSchema = z.enum(["openai", "openrouter"]);

export const meetingSummarySchema = z.object({
	title: z
		.string()
		.describe("A concise meeting title grounded in the transcript."),
	summary: z
		.string()
		.describe(
			"A concise, factual summary of the meeting, including key conclusions.",
		),
	tasks: z.array(
		z.object({
			title: z
				.string()
				.describe(
					"An action item explicitly agreed in the transcript.",
				),
			assignee: z
				.string()
				.nullable()
				.describe("Named assignee, or null if not stated."),
			deadline: z
				.string()
				.nullable()
				.describe("Stated deadline, or null if not stated."),
		}),
	),
});

export const summarizeRequestSchema = z.object({
	transcript: z
		.string()
		.trim()
		.min(1, "Введите текст расшифровки.")
		.max(100_000, "Текст не должен превышать 100 000 символов."),
	provider: aiProviderSchema.default("openai"),
});

export type AIProvider = z.infer<typeof aiProviderSchema>;
export type MeetingSummary = z.infer<typeof meetingSummarySchema>;

export type MeetingHistoryItem = MeetingSummary & {
	id: string;
	transcript: string;
	provider: AIProvider;
	createdAt: string;
};
