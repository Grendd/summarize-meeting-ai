"use client";

import { CollapsibleSection } from "./collapsible-section";

export function TranscriptPreview({ transcript }: { transcript: string }) {
	return (
		<CollapsibleSection
			icon="document"
			title="Исходная расшифровка"
			className="transcript-preview"
			headingClassName="transcript-preview-heading"
			contentClassName="transcript-preview-content"
		>
			{transcript}
		</CollapsibleSection>
	);
}
