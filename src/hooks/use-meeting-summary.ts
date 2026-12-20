"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { summarizeMeeting } from "@/lib/api/summarize-meeting";
import {
	readMeetingHistory,
	removeMeetingHistoryItem,
	saveMeetingHistory,
} from "@/lib/meeting-history";
import { createTranscriptSources } from "@/lib/transcript-sources";
import type { AIProvider } from "@/lib/types/ai-provider";
import type { MeetingHistoryItem } from "@/lib/types/meeting-history";
import type { MeetingSummary } from "@/lib/types/meeting-summary";

export function useMeetingSummary(availableProviders: AIProvider[]) {
	const [transcript, setTranscript] = useState("");
	const [provider, setProvider] = useState<AIProvider>(
		availableProviders[0] ?? "openai",
	);
	const [summary, setSummary] = useState<MeetingSummary | null>(null);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const [history, setHistory] = useState<MeetingHistoryItem[]>([]);
	const [activeSourceId, setActiveSourceId] = useState<string | null>(null);
	const [transcriptExpanded, setTranscriptExpanded] = useState(false);
	const [sideBySideLayout, setSideBySideLayout] = useState(false);
	const [sourceNavigationRequest, setSourceNavigationRequest] = useState(0);

	const transcriptSources = useMemo(
		() => createTranscriptSources(transcript),
		[transcript],
	);

	useEffect(() => {
		setHistory(readMeetingHistory());
	}, []);

	useEffect(() => {
		if (!summary) {
			return;
		}

		const wideScreen = window.matchMedia("(min-width: 1024px)");
		const updateTranscriptExpansion = () => {
			setSideBySideLayout(wideScreen.matches);
			setTranscriptExpanded(wideScreen.matches);
		};

		updateTranscriptExpansion();
		wideScreen.addEventListener("change", updateTranscriptExpansion);

		return () =>
			wideScreen.removeEventListener("change", updateTranscriptExpansion);
	}, [summary]);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError("");
		setSummary(null);

		const normalizedTranscript = transcript.trim();
		if (!normalizedTranscript) {
			setError("Введите текст расшифровки.");
			return;
		}

		setActiveSourceId(null);
		setTranscriptExpanded(false);
		setLoading(true);

		try {
			const result = await summarizeMeeting(
				normalizedTranscript,
				provider,
			);
			setTranscript(normalizedTranscript);
			setSummary(result);
			setHistory(
				saveMeetingHistory({
					...result,
					id: crypto.randomUUID(),
					transcript: normalizedTranscript,
					provider,
					createdAt: new Date().toISOString(),
				}),
			);
		} catch (err) {
			setError(
				err instanceof Error
					? err.message
					: "Не удалось обработать встречу. Попробуйте ещё раз.",
			);
		} finally {
			setLoading(false);
		}
	}

	function editTranscript() {
		setTranscript("");
		setSummary(null);
		setActiveSourceId(null);
		setTranscriptExpanded(false);
		setError("");
		window.scrollTo({ top: 0, behavior: "smooth" });
	}

	function clearTranscript() {
		setTranscript("");
		setError("");
		setSummary(null);
	}

	function returnToInput() {
		if (summary) {
			editTranscript();
			return;
		}
		window.scrollTo({ top: 0, behavior: "smooth" });
	}

	function selectHistoryItem(item: MeetingHistoryItem) {
		setTranscript(item.transcript);
		setProvider(item.provider);
		setSummary({
			title: item.title,
			summary: item.summary,
			summarySections: item.summarySections,
			tasks: item.tasks,
		});
		setActiveSourceId(null);
		setTranscriptExpanded(false);
		setError("");
		window.scrollTo({ top: 0, behavior: "smooth" });
	}

	function selectTranscriptSource(sourceId: string) {
		setActiveSourceId(sourceId);
		setTranscriptExpanded(true);
		setSourceNavigationRequest((request) => request + 1);
	}

	function deleteHistoryItem(id: string) {
		setHistory(removeMeetingHistoryItem(id));
	}

	return {
		availableProviders,
		transcript,
		provider,
		summary,
		error,
		loading,
		history,
		activeSourceId,
		transcriptExpanded,
		sideBySideLayout,
		sourceNavigationRequest,
		transcriptSources,
		handleSubmit,
		editTranscript,
		clearTranscript,
		returnToInput,
		selectHistoryItem,
		selectTranscriptSource,
		deleteHistoryItem,
		setTranscript,
		setProvider,
		setTranscriptExpanded,
	};
}
