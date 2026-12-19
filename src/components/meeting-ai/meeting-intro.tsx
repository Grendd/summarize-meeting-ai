import { Icon } from "./icon";

export function MeetingIntro() {
	return (
		<div>
			<div className="eyebrow">
				<span className="eyebrow-mark">
					<Icon name="spark" size={13} />
				</span>
				Умный помощник встреч
			</div>
			<h1>
				Встреча закончилась.
				<br />
				Пусть важное останется.
			</h1>
			<p className="intro">
				Вставьте расшифровку — и получите краткое резюме и список задач с
				ответственными.
			</p>
		</div>
	);
}
