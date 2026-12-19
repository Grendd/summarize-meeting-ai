import type { ReactNode } from "react";
import type { MeetingSummary } from "@/lib/meeting-summary";
import { Icon } from "./icon";
import { TaskList } from "./task-list";

function SectionCard({
	icon,
	title,
	children,
	wide = false,
}: {
	icon: string;
	title: string;
	children: ReactNode;
	wide?: boolean;
}) {
	return (
		<section className={`result-card${wide ? " wide" : ""}`}>
			<div className="card-head">
				<span className="card-icon">
					<Icon name={icon} size={15} />
				</span>
				{title}
			</div>
			{children}
		</section>
	);
}

export function MeetingSummaryResult({
	summary,
}: {
	summary: MeetingSummary;
}) {
	return (
		<div className="results" aria-live="polite">
			<div className="result-heading">
				<div className="result-title">
					<span className="result-check">
						<Icon name="check" size={14} />
					</span>
					Итоги встречи
				</div>
			</div>
			<div className="result-grid">
				<SectionCard icon="summary" title="Краткое резюме встречи" wide>
					<h2 className="meeting-name">{summary.title}</h2>
					<p className="summary-text">
						{summary.summary ||
							"В расшифровке недостаточно информации для краткого резюме."}
					</p>
				</SectionCard>
				<SectionCard icon="task" title="Список задач" wide>
					<TaskList tasks={summary.tasks} />
				</SectionCard>
			</div>
		</div>
	);
}
