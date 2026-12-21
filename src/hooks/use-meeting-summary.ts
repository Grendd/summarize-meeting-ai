"use client";

import { useMemo, useState, type FormEvent } from "react";
import { useMeetingHistory } from "@/hooks/use-meeting-history";
import { useTranscriptNavigation } from "@/hooks/use-transcript-navigation";
import { summarizeMeeting } from "@/lib/api/summarize-meeting";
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
	const { history, addHistoryItem, deleteHistoryItem } = useMeetingHistory();
	const {
		activeSourceId,
		transcriptExpanded,
		sideBySideLayout,
		sourceNavigationRequest,
		resetTranscriptNavigation,
		selectTranscriptSource,
		setTranscriptExpanded,
	} = useTranscriptNavigation(summary);

	const transcriptSources = useMemo(
		() => createTranscriptSources(transcript),
		[transcript],
	);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError("");
		setSummary(null);

		const normalizedTranscript = transcript.trim();
		if (!normalizedTranscript) {
			setError("Введите текст расшифровки.");
			return;
		}

		resetTranscriptNavigation();
		setLoading(true);

		try {
			const result = await summarizeMeeting(
				normalizedTranscript,
				provider,
			);
			setTranscript(normalizedTranscript);
			setSummary(result);
			addHistoryItem({
				...result,
				id: crypto.randomUUID(),
				transcript: normalizedTranscript,
				provider,
				createdAt: new Date().toISOString(),
			});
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

	function resetMeeting() {
		setTranscript("");
		setSummary(null);
		resetTranscriptNavigation();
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
			resetMeeting();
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
		resetTranscriptNavigation();
		setError("");
		window.scrollTo({ top: 0, behavior: "smooth" });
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
		resetMeeting,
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
