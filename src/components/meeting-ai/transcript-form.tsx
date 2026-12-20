"use client";

import {
	useRef,
	useState,
	type ChangeEvent,
	type DragEvent,
	type FormEvent,
} from "react";
import type { AIProvider } from "@/lib/meeting-summary";
import { Icon } from "./icon";

const MAX_TRANSCRIPT_LENGTH = 100_000;
const MAX_FILE_SIZE = 1_000_000;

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
	const fileInputRef = useRef<HTMLInputElement>(null);
	const dragDepthRef = useRef(0);
	const [fileError, setFileError] = useState("");
	const [isDragging, setIsDragging] = useState(false);

	async function loadTranscriptFile(file: File) {
		setFileError("");
		if (!/\.(txt|md)$/i.test(file.name)) {
			setFileError("Поддерживаются только файлы .txt и .md.");
			return;
		}
		if (file.size > MAX_FILE_SIZE) {
			setFileError("Размер файла не должен превышать 1 МБ.");
			return;
		}

		try {
			const text = await file.text();
			if (text.length > MAX_TRANSCRIPT_LENGTH) {
				setFileError("Текст файла не должен превышать 100 000 символов.");
				return;
			}
			onTranscriptChange(text);
		} catch {
			setFileError("Не удалось прочитать файл.");
		}
	}

	function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
		const input = event.currentTarget;
		const file = input.files?.[0];
		input.value = "";
		if (file) {
			void loadTranscriptFile(file);
		}
	}

	function handleDragEnter(event: DragEvent<HTMLDivElement>) {
		if (loading || !event.dataTransfer.types.includes("Files")) {
			return;
		}
		event.preventDefault();
		dragDepthRef.current += 1;
		setIsDragging(true);
	}

	function handleDragLeave(event: DragEvent<HTMLDivElement>) {
		if (loading || !event.dataTransfer.types.includes("Files")) {
			return;
		}
		event.preventDefault();
		dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);
		if (dragDepthRef.current === 0) {
			setIsDragging(false);
		}
	}

	function handleDragOver(event: DragEvent<HTMLDivElement>) {
		if (loading || !event.dataTransfer.types.includes("Files")) {
			return;
		}
		event.preventDefault();
		event.dataTransfer.dropEffect = "copy";
	}

	function handleDrop(event: DragEvent<HTMLDivElement>) {
		if (!event.dataTransfer.types.includes("Files")) {
			return;
		}
		event.preventDefault();
		dragDepthRef.current = 0;
		setIsDragging(false);
		if (loading) {
			return;
		}

		const files = Array.from(event.dataTransfer.files);
		if (files.length !== 1) {
			setFileError("Перетащите один файл за раз.");
			return;
		}
		void loadTranscriptFile(files[0]);
	}

	return (
		<form className="editor-card" onSubmit={onSubmit}>
			{availableProviders.length === 0 && (
				<p className="setup-note">
					Добавьте API-ключ и модель OpenAI или OpenRouter в
					.env.local, чтобы включить суммирование.
				</p>
			)}
			<div
				className={`transcript-wrap${isDragging ? " is-dragging" : ""}`}
				onDragEnter={handleDragEnter}
				onDragLeave={handleDragLeave}
				onDragOver={handleDragOver}
				onDrop={handleDrop}
			>
				<textarea
					id="transcript"
					className="transcript"
					value={transcript}
					onChange={(event) => {
						setFileError("");
						onTranscriptChange(event.target.value);
					}}
					placeholder="Вставьте сюда расшифровку встречи…&#10;&#10;Например: обсудили запуск проекта, сроки, ответственных и следующие шаги."
					maxLength={100_000}
					aria-describedby="transcript-hint"
					disabled={loading}
				/>
				{isDragging && (
					<div className="transcript-drop-overlay" aria-hidden="true">
						Перетащите файл .txt или .md сюда
					</div>
				)}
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
					<input
						ref={fileInputRef}
						className="file-input-hidden"
						type="file"
						accept=".txt,.md,text/plain,text/markdown"
						onChange={handleFileChange}
						disabled={loading}
						tabIndex={-1}
						aria-hidden="true"
					/>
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
						className="secondary-btn attach-btn"
						type="button"
						aria-label="Загрузить файл .txt или .md"
						title="Загрузить файл .txt или .md"
						onClick={() => fileInputRef.current?.click()}
						disabled={loading}
					>
						<Icon name="paperclip" size={18} />
					</button>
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
									Подвести итоги
								</span>
								<span className="submit-label-mobile">
									Подвести итоги
								</span>
							</>
						)}
					</button>
				</div>
			</div>
			<div className="form-feedback-slot">
				{fileError || error ? (
					<div className="error-box" role="alert">
						{fileError || error}
					</div>
				) : (
					loading && (
						<div className="form-loading-message" role="status">
							<span className="spinner" />
							<span>
								Разбираем разговор и собираем итоги. Обычно это
								занимает несколько секунд.
							</span>
						</div>
					)
				)}
			</div>
		</form>
	);
}
