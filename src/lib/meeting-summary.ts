import { z } from "zod";

export const aiProviderSchema = z.enum(["openai", "openrouter"]);

const summarySectionSchema = z.object({
	heading: z
		.string()
		.nullable()
		.describe("Short topic heading, or null for a single-topic summary."),
	content: z.string().describe("Concise findings for this topic."),
	sourceIds: z
		.array(z.string())
		.describe("IDs of transcript fragments supporting this section."),
});

const meetingTaskSchema = z.object({
	title: z
		.string()
		.describe("An action item explicitly agreed in the transcript."),
	assignee: z
		.string()
		.nullable()
		.describe("Named assignee, or null if not stated."),
	deadline: z
		.string()
		.nullable()
		.describe("Stated deadline, or null if not stated."),
	sourceIds: z
		.array(z.string())
		.describe("IDs of transcript fragments that explicitly support this task."),
});

export const meetingSummarySchema = z.object({
	title: z
		.string()
		.describe("A concise meeting title grounded in the transcript."),
	summarySections: z
		.array(summarySectionSchema)
		.describe("Summary organized by topic, with transcript evidence."),
	tasks: z.array(meetingTaskSchema),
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
export type MeetingSummarySection = z.infer<typeof summarySectionSchema>;
export type MeetingTask = Omit<
	z.infer<typeof meetingTaskSchema>,
	"sourceIds"
> & {
	sourceIds?: string[];
};
export type MeetingSummary = {
	title: string;
	summary: string;
	summarySections?: MeetingSummarySection[];
	tasks: MeetingTask[];
};

export type MeetingHistoryItem = MeetingSummary & {
	id: string;
	transcript: string;
	provider: AIProvider;
	createdAt: string;
};
