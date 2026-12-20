import type { MeetingSummary } from "@/lib/types/meeting-summary";
import { SourceLinks } from "./source-links";

function Empty({ children }: { children: string }) {
	return <div className="empty">{children}</div>;
}

export function TaskList({
	tasks,
	onSourceSelect,
}: {
	tasks: MeetingSummary["tasks"];
	onSourceSelect: (sourceId: string) => void;
}) {
	if (!tasks.length) {
		return <Empty>На встрече не обсуждали задачи.</Empty>;
	}

	return (
		<div className="task-list">
			{tasks.map((task, i) => (
				<div className="task" key={`${i}-${task.title}`}>
					<span className="task-check" />
					<div className="task-content">
						<span className="task-title">{task.title}</span>
						{(task.assignee || task.deadline) && (
							<div className="task-badges">
								{task.assignee && (
									<span className="task-badge task-assignee">
										Исполнитель: {task.assignee}
									</span>
								)}
								{task.deadline && (
									<span className="task-badge task-deadline">
										Дедлайн: {task.deadline}
									</span>
								)}
							</div>
						)}
						<SourceLinks
							sourceIds={task.sourceIds}
							onSelect={onSourceSelect}
						/>
					</div>
				</div>
			))}
		</div>
	);
}
