"use client";

import { useState, type FormEvent } from "react";
import type { AIProvider, MeetingSummary } from "@/lib/meeting-summary";
import { AppHeader } from "@/components/meeting-ai/app-header";
import { MeetingIntro } from "@/components/meeting-ai/meeting-intro";
import { MeetingSummaryResult } from "@/components/meeting-ai/meeting-summary";
import { TranscriptForm } from "@/components/meeting-ai/transcript-form";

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
			const response = await fetch("/api/summarize", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ transcript, provider }),
			});
			const data: { summary?: MeetingSummary; error?: string } =
				await response.json();
			if (!response.ok || !data.summary)
				throw new Error(
					data.error ??
						"Не удалось обработать встречу. Попробуйте ещё раз.",
				);
			setSummary(data.summary);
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
		window.scrollTo({ top: 0, behavior: "smooth" });
	}

	return (
		<div className="app-shell">
			<AppHeader />
			<main className="main">
				<MeetingIntro />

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

				{loading && (
					<div className="loading-card" role="status">
						<span className="spinner" />
						<span>
							Разбираем разговор и собираем итоги. Обычно это
							занимает несколько секунд.
						</span>
					</div>
				)}
				{summary && (
					<>
						<MeetingSummaryResult summary={summary} />
						<div
							className="result-heading"
							style={{ justifyContent: "center", marginTop: 20 }}
						>
							<button
								type="button"
								className="secondary-btn"
								onClick={editTranscript}
							>
								← Вернуться к расшифровке
							</button>
						</div>
					</>
				)}
			</main>
		</div>
	);
}
