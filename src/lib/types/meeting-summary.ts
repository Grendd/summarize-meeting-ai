import type { z } from "zod";
import type {
	meetingSummarySchema,
	meetingSummarySectionSchema,
	meetingTaskSchema,
} from "@/lib/schemas/meeting-summary";

export type MeetingSummarySection = z.infer<
	typeof meetingSummarySectionSchema
>;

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

export type ParsedMeetingSummary = z.infer<typeof meetingSummarySchema>;
