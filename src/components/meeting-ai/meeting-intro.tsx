import { Icon } from "@/components/ui/icon";

export function MeetingIntro({
	meetingTitle,
	onBackToInput,
}: {
	meetingTitle?: string;
	onBackToInput?: () => void;
}) {
	const hasSummary = Boolean(meetingTitle);

	return (
		<div>
			<div className="eyebrow">
				<span className="eyebrow-mark">
					<Icon name="spark" size={13} />
				</span>
				<span>
					{hasSummary ? "Итоги встречи" : "Умный помощник для встреч"}
				</span>
				{hasSummary && onBackToInput && (
					<button
						className="intro-back"
						type="button"
						onClick={onBackToInput}
						aria-label="Вернуться к полю ввода"
					>
						Вернуться к вводу
					</button>
				)}
			</div>
			{hasSummary ? (
				<h1>{meetingTitle}</h1>
			) : (
				<h1>
					Превратите разговор
					<br />в понятный план действий.
				</h1>
			)}
			<p className="intro">
				{hasSummary
					? "Краткое резюме, ключевые темы и список задач по этой встрече."
					: "Вставьте расшифровку или перетащите файл - AI выделит главное, сформулирует решения и соберёт список задач с ответственными и сроками."}
			</p>
		</div>
	);
}
