"use client";

import { useEffect } from "react";
import { CollapsibleSection } from "./collapsible-section";
import type { TranscriptSource } from "@/lib/transcript-sources";

export function TranscriptPreview({
	sources,
	activeSourceId,
	expanded,
	navigationRequest,
	onExpandedChange,
}: {
	sources: TranscriptSource[];
	activeSourceId: string | null;
	expanded: boolean;
	navigationRequest: number;
	onExpandedChange: (expanded: boolean) => void;
}) {
	useEffect(() => {
		if (!activeSourceId || !expanded) {
			return;
		}

		const timeout = window.setTimeout(() => {
			document
				.getElementById(`transcript-source-${activeSourceId}`)
				?.scrollIntoView({
					behavior: window.matchMedia(
						"(prefers-reduced-motion: reduce)",
					).matches
						? "auto"
						: "smooth",
					block: "center",
				});
		}, 300);

		return () => window.clearTimeout(timeout);
	}, [activeSourceId, expanded, navigationRequest]);

	return (
		<CollapsibleSection
			icon="document"
			title="Исходная расшифровка"
			className="transcript-preview"
			headingClassName="transcript-preview-heading"
			contentClassName="transcript-preview-content"
			expanded={expanded}
			onExpandedChange={onExpandedChange}
		>
			{sources.map((source) => (
				<mark
					className={`transcript-source${source.id === activeSourceId ? " transcript-source-active" : ""}`}
					id={`transcript-source-${source.id}`}
					key={source.id}
				>
					{source.text}
				</mark>
			))}
		</CollapsibleSection>
	);
}
