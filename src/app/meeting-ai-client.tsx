"use client";

import type { AIProvider } from "@/lib/types/ai-provider";
import { AppHeader } from "@/components/meeting-ai/app-header";
import { HistoryList } from "@/components/meeting-ai/history-list";
import { MeetingIntro } from "@/components/meeting-ai/meeting-intro";
import { MeetingSummaryResult } from "@/components/meeting-ai/meeting-summary";
import { ScrollToTopButton } from "@/components/ui/scroll-to-top-button";
import { TranscriptForm } from "@/components/meeting-ai/transcript-form";
import { TranscriptPreview } from "@/components/meeting-ai/transcript-preview";
import { useMeetingSummary } from "@/hooks/use-meeting-summary";

type MeetingAIClientProps = {
	availableProviders: AIProvider[];
};

export default function MeetingAIClient({
	availableProviders,
}: MeetingAIClientProps) {
	const {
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
	} = useMeetingSummary(availableProviders);

	return (
		<div className={`app-shell${summary ? " app-shell-results" : ""}`}>
			<AppHeader onReturnToInput={returnToInput} />
			<main className={`main${summary ? " main-results" : ""}`}>
				<MeetingIntro
					meetingTitle={summary?.title}
					onBackToInput={summary ? resetMeeting : undefined}
				/>

				{summary ? (
					<>
						<div className="meeting-results-layout">
							<TranscriptPreview
								sources={transcriptSources}
								activeSourceId={activeSourceId}
								expanded={transcriptExpanded}
								collapsible={!sideBySideLayout}
								navigationRequest={sourceNavigationRequest}
								onExpandedChange={setTranscriptExpanded}
							/>
							<MeetingSummaryResult
								summary={summary}
								sideBySideLayout={sideBySideLayout}
								onBackToInput={resetMeeting}
								onSourceSelect={selectTranscriptSource}
							/>
						</div>
						<ScrollToTopButton />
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
							onClear={clearTranscript}
						/>
						<HistoryList
							history={history}
							onSelect={selectHistoryItem}
							onDelete={deleteHistoryItem}
						/>
					</>
				)}
			</main>
		</div>
	);
}
