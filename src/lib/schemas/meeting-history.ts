import { z } from "zod";
import { aiProviderSchema } from "./ai-provider";
import {
	meetingSummarySectionSchema,
	meetingTaskSchema,
} from "./meeting-summary";

const historyTaskSchema = meetingTaskSchema.partial({ sourceIds: true });

export const meetingHistoryItemSchema = z.object({
	id: z.string(),
	transcript: z.string(),
	provider: aiProviderSchema,
	createdAt: z.string(),
	title: z.string(),
	summary: z.string(),
	summarySections: z.array(meetingSummarySectionSchema).optional(),
	tasks: z.array(historyTaskSchema),
});

export const meetingHistorySchema = z.array(meetingHistoryItemSchema);
