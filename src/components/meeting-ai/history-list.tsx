"use client";

import type { MeetingHistoryItem } from "@/lib/types/meeting-history";
import { Icon } from "@/components/ui/icon";

type HistoryListProps = {
	history: MeetingHistoryItem[];
	onSelect: (item: MeetingHistoryItem) => void;
	onDelete: (id: string) => void;
};

export function HistoryList({
	history,
	onSelect,
	onDelete,
}: HistoryListProps) {
	if (!history.length) {
		return null;
	}

	return (
		<section className="history-panel" aria-labelledby="history-title">
			<div className="history-heading">
				<div className="history-heading-title">
					<span className="card-icon">
						<Icon name="history" size={15} />
					</span>
					<h2 id="history-title">История запросов</h2>
				</div>
				<span>{history.length} / 10</span>
			</div>
			<div className="history-list">
				{history.map((item) => (
					<div className="history-item" key={item.id}>
						<button
							className="history-item-open"
							type="button"
							onClick={() => onSelect(item)}
						>
							<strong>{item.title}</strong>
							<time dateTime={item.createdAt}>
								{new Date(item.createdAt).toLocaleString("ru-RU", {
									day: "2-digit",
									month: "2-digit",
									year: "numeric",
									hour: "2-digit",
									minute: "2-digit",
								})}
							</time>
						</button>
						<button
							className="history-item-delete"
							type="button"
							aria-label={`Удалить запись «${item.title}»`}
							onClick={() => onDelete(item.id)}
						>
							<Icon name="close" size={14} />
						</button>
					</div>
				))}
			</div>
		</section>
	);
}
