"use client";

import { useEffect, useState } from "react";
import { formatMeetingSummaryForClipboard } from "@/lib/meeting-summary-format";
import type { MeetingSummary } from "@/lib/types/meeting-summary";
import { CollapsibleSection } from "@/components/ui/collapsible-section";
import { Icon } from "@/components/ui/icon";
import { SummaryContent } from "./summary-content";
import { TaskList } from "./task-list";

type MeetingSummaryResultProps = {
	summary: MeetingSummary;
	sideBySideLayout: boolean;
	onBackToInput: () => void;
	onSourceSelect: (sourceId: string) => void;
};

type CopyState = "idle" | "copied" | "error";

export function MeetingSummaryResult({
	summary,
	sideBySideLayout,
	onBackToInput,
	onSourceSelect,
}: MeetingSummaryResultProps) {
	const [copyState, setCopyState] = useState<CopyState>("idle");
	const [showBottomBack, setShowBottomBack] = useState(false);

	useEffect(() => {
		const updateBottomBackVisibility = () => {
			setShowBottomBack(
				document.documentElement.scrollHeight > window.innerHeight + 1,
			);
		};

		updateBottomBackVisibility();
		window.addEventListener("resize", updateBottomBackVisibility);
		const observer = new ResizeObserver(updateBottomBackVisibility);
		observer.observe(document.documentElement);

		return () => {
			window.removeEventListener("resize", updateBottomBackVisibility);
			observer.disconnect();
		};
	}, [summary]);

	async function copyResults() {
		const text = formatMeetingSummaryForClipboard(summary);

		try {
			await navigator.clipboard.writeText(text);
			setCopyState("copied");
		} catch {
			setCopyState("error");
		}

		window.setTimeout(() => setCopyState("idle"), 2000);
	}

	return (
		<div className="results" aria-live="polite">
			<div className="result-heading">
				<div className="result-title">
					<span className="result-dot" aria-hidden="true" />
					<span>Итоги встречи</span>
				</div>
				<button
					className="secondary-btn"
					type="button"
					onClick={copyResults}
					aria-label="Поделиться"
				>
					<Icon
						name={copyState === "copied" ? "check" : "copy"}
						size={14}
					/>
					{copyState === "copied" && "Скопировано"}
					{copyState === "error" && "Не удалось скопировать"}
					{copyState === "idle" && "Поделиться"}
				</button>
			</div>
			<div className="result-grid">
				<CollapsibleSection
					icon="summary"
					title="Краткое резюме"
					className="result-card wide"
					contentClassName="summary-collapsible-content"
					defaultExpanded
					collapsible={!sideBySideLayout}
				>
					<div className="summary-text">
						<SummaryContent summary={summary} onSourceSelect={onSourceSelect} />
					</div>
				</CollapsibleSection>
				<section className="result-card wide">
					<div className="card-head">
						<span className="card-icon">
							<Icon name="task" size={15} />
						</span>
						Список задач
					</div>
					<TaskList
						tasks={summary.tasks}
						onSourceSelect={onSourceSelect}
					/>
				</section>
			</div>
			{showBottomBack && (
				<div
					className="result-heading"
					style={{ justifyContent: "center", marginTop: 20 }}
				>
					<button
						type="button"
						className="secondary-btn"
						onClick={onBackToInput}
					>
						Вернуться к вводу
					</button>
				</div>
			)}
		</div>
	);
}
