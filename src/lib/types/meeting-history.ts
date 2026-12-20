import type { AIProvider } from "./ai-provider";
import type { MeetingSummary } from "./meeting-summary";

export type MeetingHistoryItem = MeetingSummary & {
	id: string;
	transcript: string;
	provider: AIProvider;
	createdAt: string;
};
