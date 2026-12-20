"use client";

import { useEffect } from "react";
import { CollapsibleSection } from "./collapsible-section";
import type { TranscriptSource } from "@/lib/transcript-sources";

export function TranscriptPreview({
	sources,
	activeSourceId,
	expanded,
	collapsible,
	navigationRequest,
	onExpandedChange,
}: {
	sources: TranscriptSource[];
	activeSourceId: string | null;
	expanded: boolean;
	collapsible: boolean;
	navigationRequest: number;
	onExpandedChange: (expanded: boolean) => void;
}) {
	useEffect(() => {
		if (!activeSourceId || !expanded) {
			return;
		}

		const timeout = window.setTimeout(() => {
			const source = document.getElementById(
				`transcript-source-${activeSourceId}`,
			);
			const container = source?.closest(".transcript-preview-content");
			if (!(container instanceof HTMLElement) || !source) {
				return;
			}

			const behavior = window.matchMedia(
				"(prefers-reduced-motion: reduce)",
			).matches
				? "auto"
				: "smooth";
			if (container.scrollHeight <= container.clientHeight) {
				source.scrollIntoView({ behavior, block: "center" });
				return;
			}

			container
				.closest(".transcript-preview")
				?.scrollIntoView({ behavior, block: "start" });

			const sourceRect = source.getBoundingClientRect();
			const containerRect = container.getBoundingClientRect();
			const sourceTop =
				sourceRect.top - containerRect.top + container.scrollTop;
			container.scrollTo({
				top:
					sourceTop -
					(container.clientHeight - sourceRect.height) / 2,
				behavior,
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
			collapsible={collapsible}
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
