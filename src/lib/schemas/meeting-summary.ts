import { z } from "zod";

export const meetingSummarySectionSchema = z.object({
	heading: z
		.string()
		.nullable()
		.describe("Short topic heading, or null for a single-topic summary."),
	content: z.string().describe("Concise findings for this topic."),
	sourceIds: z
		.array(z.string())
		.describe("IDs of transcript fragments supporting this section."),
});

export const meetingTaskSchema = z.object({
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
		.array(meetingSummarySectionSchema)
		.describe("Summary organized by topic, with transcript evidence."),
	tasks: z.array(meetingTaskSchema),
});
