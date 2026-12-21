"use client";

import { useEffect, useState } from "react";
import type { MeetingSummary } from "@/lib/types/meeting-summary";

const SIDE_BY_SIDE_QUERY = "(min-width: 1024px)";

export function useTranscriptNavigation(summary: MeetingSummary | null) {
	const [activeSourceId, setActiveSourceId] = useState<string | null>(null);
	const [transcriptExpanded, setTranscriptExpanded] = useState(false);
	const [sideBySideLayout, setSideBySideLayout] = useState(false);
	const [sourceNavigationRequest, setSourceNavigationRequest] = useState(0);

	useEffect(() => {
		if (!summary) {
			return;
		}

		const wideScreen = window.matchMedia(SIDE_BY_SIDE_QUERY);
		const updateTranscriptExpansion = () => {
			setSideBySideLayout(wideScreen.matches);
			setTranscriptExpanded(wideScreen.matches);
		};

		updateTranscriptExpansion();
		wideScreen.addEventListener("change", updateTranscriptExpansion);

		return () =>
			wideScreen.removeEventListener("change", updateTranscriptExpansion);
	}, [summary]);

	function resetTranscriptNavigation() {
		setActiveSourceId(null);
		setTranscriptExpanded(false);
	}

	function selectTranscriptSource(sourceId: string) {
		setActiveSourceId(sourceId);
		setTranscriptExpanded(true);
		setSourceNavigationRequest((request) => request + 1);
	}

	return {
		activeSourceId,
		transcriptExpanded,
		sideBySideLayout,
		sourceNavigationRequest,
		resetTranscriptNavigation,
		selectTranscriptSource,
		setTranscriptExpanded,
	};
}
