import { meetingHistorySchema } from "@/lib/schemas/meeting-history";
import type { MeetingHistoryItem } from "@/lib/types/meeting-history";

export const MAX_HISTORY_ITEMS = 10;
const HISTORY_STORAGE_KEY = "meeting-ai-history";

export function readMeetingHistory(): MeetingHistoryItem[] {
	try {
		const stored = window.localStorage.getItem(HISTORY_STORAGE_KEY);
		if (!stored) {
			return [];
		}

		const parsed: unknown = JSON.parse(stored);
		const result = meetingHistorySchema.safeParse(parsed);
		return result.success
			? result.data.slice(0, MAX_HISTORY_ITEMS)
			: [];
	} catch {
		return [];
	}
}

export function saveMeetingHistory(
	item: MeetingHistoryItem,
): MeetingHistoryItem[] {
	const history = [item, ...readMeetingHistory()].slice(0, MAX_HISTORY_ITEMS);
	window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
	return history;
}

export function removeMeetingHistoryItem(id: string): MeetingHistoryItem[] {
	const history = readMeetingHistory().filter((item) => item.id !== id);
	window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history));
	return history;
}
