import "server-only";

import { formatSummarySections } from "@/lib/meeting-summary-format";
import type { TranscriptSource } from "@/lib/transcript-sources";
import type {
	MeetingSummary,
	ParsedMeetingSummary,
} from "@/lib/types/meeting-summary";

function normalizeSourceIds(ids: string[], validSourceIds: ReadonlySet<string>) {
	const validIds = ids.filter((id) => validSourceIds.has(id));
	if (validIds.length !== ids.length) {
		console.error("Meeting summary returned unknown source IDs:", ids);
	}
	return [...new Set(validIds)];
}

export function normalizeMeetingSummary(
	parsedSummary: ParsedMeetingSummary,
	sources: TranscriptSource[],
): MeetingSummary {
	const validSourceIds = new Set(sources.map((source) => source.id));
	const summarySections = parsedSummary.summarySections.map((section) => ({
		...section,
		sourceIds: normalizeSourceIds(section.sourceIds, validSourceIds),
	}));
	const tasks = parsedSummary.tasks.map((task) => ({
		...task,
		sourceIds: normalizeSourceIds(task.sourceIds, validSourceIds),
	}));

	return {
		title: parsedSummary.title,
		summary: formatSummarySections(summarySections),
		summarySections,
		tasks,
	};
}
