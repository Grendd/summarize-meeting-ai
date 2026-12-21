import ReactMarkdown from "react-markdown";
import { SUMMARY_FALLBACK_TEXT } from "@/lib/meeting-summary-format";
import type { MeetingSummary } from "@/lib/types/meeting-summary";
import { SourceLinks } from "./source-links";

type SummaryContentProps = {
	summary: MeetingSummary;
	onSourceSelect: (sourceId: string) => void;
};

export function SummaryContent({ summary, onSourceSelect }: SummaryContentProps) {
	const summaryText = summary.summary || SUMMARY_FALLBACK_TEXT;
	const sections = summary.summarySections;

	if (!sections) {
		return <ReactMarkdown>{summaryText}</ReactMarkdown>;
	}

	if (sections.length === 0) {
		return <p>{summaryText}</p>;
	}

	return sections.map((section, index) => (
		<div
			className="summary-section"
			key={`${section.heading ?? "summary"}-${index}`}
		>
			{section.heading && <strong>{section.heading}</strong>}
			<ReactMarkdown>{section.content}</ReactMarkdown>
			<SourceLinks sourceIds={section.sourceIds} onSelect={onSourceSelect} />
		</div>
	));
}
