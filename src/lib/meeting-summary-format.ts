import type {
	MeetingSummary,
	MeetingSummarySection,
} from "@/lib/types/meeting-summary";

export const SUMMARY_FALLBACK_TEXT =
	"В расшифровке недостаточно информации для краткого резюме.";

export function formatSummarySections(sections: MeetingSummarySection[]): string {
	return sections
		.map(({ heading, content }) =>
			heading ? `**${heading}**\n${content}` : content,
		)
		.join("\n\n");
}

export function formatMeetingSummaryForClipboard(summary: MeetingSummary): string {
	const taskLines = summary.tasks.length
		? summary.tasks.map((task) => {
			const details = [task.assignee, task.deadline]
				.filter(Boolean)
				.join(" · ");
			return `- ${task.title}${details ? ` (${details})` : ""}`;
		})
		: ["- На встрече не обсуждали задачи."];

	return [
		`Итоги встречи: ${summary.title}`,
		"",
		"Краткое резюме:",
		summary.summary || SUMMARY_FALLBACK_TEXT,
		"",
		"Задачи:",
		...taskLines,
	].join("\n");
}
