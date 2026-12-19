import type { MeetingSummary } from "@/lib/meeting-summary";

function Empty({ children }: { children: string }) {
	return <div className="empty">{children}</div>;
}

export function TaskList({ tasks }: { tasks: MeetingSummary["tasks"] }) {
	if (!tasks.length) {
		return <Empty>На встрече не обсуждали задачи.</Empty>;
	}

	return (
		<div className="task-list">
			{tasks.map((task, i) => (
				<div className="task" key={`${i}-${task.title}`}>
					<span className="task-check" />
					<span className="task-title">{task.title}</span>
					<span className="task-meta">
						{[task.assignee, task.deadline]
							.filter(Boolean)
							.join(" · ") || "Без деталей"}
					</span>
				</div>
			))}
		</div>
	);
}
