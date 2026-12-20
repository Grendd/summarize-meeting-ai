"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import type { MeetingSummary } from "@/lib/meeting-summary";
import { CollapsibleSection } from "./collapsible-section";
import { Icon } from "./icon";
import { SourceLinks } from "./source-links";
import { TaskList } from "./task-list";

export function MeetingSummaryResult({
	summary,
	sideBySideLayout,
	onBackToInput,
	onSourceSelect,
}: {
	summary: MeetingSummary;
	sideBySideLayout: boolean;
	onBackToInput: () => void;
	onSourceSelect: (sourceId: string) => void;
}) {
	const [copyState, setCopyState] = useState<"idle" | "copied" | "error">(
		"idle",
	);
	const [showBottomBack, setShowBottomBack] = useState(false);
	const summaryText =
		summary.summary ||
		"В расшифровке недостаточно информации для краткого резюме.";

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
		const taskLines = summary.tasks.length
			? summary.tasks.map((task) => {
				const details = [task.assignee, task.deadline]
					.filter(Boolean)
					.join(" · ");
				return `- ${task.title}${details ? ` (${details})` : ""}`;
			})
			: ["- На встрече не обсуждали задачи."];
		const text = [
			`Итоги встречи: ${summary.title}`,
			"",
			"Краткое резюме:",
			summary.summary ||
				"В расшифровке недостаточно информации для краткого резюме.",
			"",
			"Задачи:",
			...taskLines,
		].join("\n");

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
					{copyState === "copied"
						? "Скопировано"
						: copyState === "error"
							? "Не удалось скопировать"
							: "Поделиться"}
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
						{summary.summarySections ? (
							summary.summarySections.length > 0 ? (
								summary.summarySections.map((section, index) => (
									<div
										className="summary-section"
										key={`${section.heading ?? "summary"}-${index}`}
									>
										{section.heading && (
											<strong>{section.heading}</strong>
										)}
										<ReactMarkdown>
											{section.content}
										</ReactMarkdown>
										<SourceLinks
											sourceIds={section.sourceIds}
											onSelect={onSourceSelect}
										/>
									</div>
								))
							) : (
								<p>{summaryText}</p>
							)
						) : (
							<ReactMarkdown>{summaryText}</ReactMarkdown>
						)}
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
