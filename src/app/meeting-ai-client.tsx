"use client";

import { useEffect, useState, type FormEvent } from "react";
import type {
	AIProvider,
	MeetingHistoryItem,
	MeetingSummary,
} from "@/lib/meeting-summary";
import { summarizeMeeting } from "@/lib/api/summarize-meeting";
import {
	readMeetingHistory,
	removeMeetingHistoryItem,
	saveMeetingHistory,
} from "@/lib/meeting-history";
import { AppHeader } from "@/components/meeting-ai/app-header";
import { HistoryList } from "@/components/meeting-ai/history-list";
import { MeetingIntro } from "@/components/meeting-ai/meeting-intro";
import { MeetingSummaryResult } from "@/components/meeting-ai/meeting-summary";
import { TranscriptForm } from "@/components/meeting-ai/transcript-form";
import { TranscriptPreview } from "@/components/meeting-ai/transcript-preview";

export default function MeetingAIClient({
	availableProviders,
}: {
	availableProviders: AIProvider[];
}) {
	const [transcript, setTranscript] = useState("");
	const [provider, setProvider] = useState<AIProvider>(
		availableProviders[0] ?? "openai",
	);
	const [summary, setSummary] = useState<MeetingSummary | null>(null);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const [history, setHistory] = useState<MeetingHistoryItem[]>([]);

	useEffect(() => {
		setHistory(readMeetingHistory());
	}, []);

	async function handleSubmit(event: FormEvent<HTMLFormElement>) {
		event.preventDefault();
		setError("");
		setSummary(null);
		if (!transcript.trim()) {
			setError("Введите текст расшифровки.");
			return;
		}
		setLoading(true);

		try {
			const result = await summarizeMeeting(transcript, provider);
			setSummary(result);
			setHistory(
				saveMeetingHistory({
					...result,
					id: crypto.randomUUID(),
					transcript: transcript.trim(),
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
		setError("");
		window.scrollTo({ top: 0, behavior: "smooth" });
	}

	function selectHistoryItem(item: MeetingHistoryItem) {
		setTranscript(item.transcript);
		setProvider(item.provider);
		setSummary({
			title: item.title,
			summary: item.summary,
			tasks: item.tasks,
		});
		setError("");
		window.scrollTo({ top: 0, behavior: "smooth" });
	}

	function deleteHistoryItem(id: string) {
		setHistory(removeMeetingHistoryItem(id));
	}

	return (
		<div className="app-shell">
			<AppHeader />
			<main className="main">
				<MeetingIntro
					meetingTitle={summary?.title}
					onBackToInput={summary ? editTranscript : undefined}
				/>

				{summary ? (
					<>
						<TranscriptPreview transcript={transcript} />
						<MeetingSummaryResult
							summary={summary}
							onBackToInput={editTranscript}
						/>
					</>
				) : (
					<>
						<TranscriptForm
							availableProviders={availableProviders}
							transcript={transcript}
							provider={provider}
							loading={loading}
							error={error}
							onSubmit={handleSubmit}
							onTranscriptChange={setTranscript}
							onProviderChange={setProvider}
							onClear={() => {
								setTranscript("");
								setError("");
								setSummary(null);
							}}
						/>
						<HistoryList
							history={history}
							onSelect={selectHistoryItem}
							onDelete={deleteHistoryItem}
						/>
					</>
				)}

				{loading && (
					<div className="loading-card" role="status">
						<span className="spinner" />
						<span>
							Разбираем разговор и собираем итоги. Обычно это
							занимает несколько секунд.
						</span>
					</div>
				)}
			</main>
		</div>
	);
}
