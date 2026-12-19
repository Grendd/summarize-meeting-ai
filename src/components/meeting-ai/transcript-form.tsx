"use client";

import type { FormEvent } from "react";
import type { AIProvider } from "@/lib/meeting-summary";
import { Icon } from "./icon";

type TranscriptFormProps = {
	availableProviders: AIProvider[];
	transcript: string;
	provider: AIProvider;
	loading: boolean;
	error: string;
	onSubmit: (event: FormEvent<HTMLFormElement>) => void;
	onTranscriptChange: (value: string) => void;
	onProviderChange: (provider: AIProvider) => void;
	onClear: () => void;
};

export function TranscriptForm({
	availableProviders,
	transcript,
	provider,
	loading,
	error,
	onSubmit,
	onTranscriptChange,
	onProviderChange,
	onClear,
}: TranscriptFormProps) {
	return (
		<form className="editor-card" onSubmit={onSubmit}>
			{availableProviders.length === 0 && (
				<p className="setup-note">
					Добавьте API-ключ и модель OpenAI или OpenRouter в
					.env.local, чтобы включить суммирование.
				</p>
			)}
			<div className="transcript-wrap">
				<textarea
					id="transcript"
					className="transcript"
					value={transcript}
					onChange={(event) => onTranscriptChange(event.target.value)}
					placeholder="Вставьте сюда расшифровку встречи…&#10;&#10;Например: обсудили запуск проекта, сроки, ответственных и следующие шаги."
					maxLength={100_000}
					aria-describedby="transcript-hint"
				/>
				{transcript.length > 0 && (
					<button
						className="clear-transcript"
						type="button"
						aria-label="Очистить расшифровку"
						aria-controls="transcript"
						onClick={onClear}
						disabled={loading}
					>
						<Icon name="close" size={15} />
					</button>
				)}
			</div>
			<div className="form-bottom">
				<span className="hint" id="transcript-hint">
					{transcript.length.toLocaleString("ru-RU")} / 100 000
					символов
				</span>
				<div className="submit-actions">
					{availableProviders.length > 1 && (
						<select
							className="provider-select"
							aria-label="AI-провайдер"
							value={provider}
							onChange={(event) =>
								onProviderChange(
									event.target.value as AIProvider,
								)
							}
							disabled={loading}
						>
							{availableProviders.includes("openai") && (
								<option value="openai">OpenAI</option>
							)}
							{availableProviders.includes("openrouter") && (
								<option value="openrouter">OpenRouter</option>
							)}
						</select>
					)}
					<button
						className="primary-btn"
						type="submit"
						disabled={loading || availableProviders.length === 0}
					>
						<Icon name={loading ? "question" : "spark"} size={16} />
						{loading ? (
							"Анализируем…"
						) : (
							<>
								<span className="submit-label-full">
									Суммировать встречу
								</span>
								<span className="submit-label-mobile">
									Суммировать
								</span>
							</>
						)}
					</button>
				</div>
			</div>
			{error && (
				<div className="error-box" role="alert">
					{error}
				</div>
			)}
		</form>
	);
}
