"use client";

import {
	useRef,
	useState,
	type ChangeEvent,
	type FormEvent,
} from "react";
import type { AIProvider } from "@/lib/types/ai-provider";
import { FileDropZone } from "@/components/ui/file-drop-zone";
import {
	MAX_TRANSCRIPT_LENGTH,
	readTranscriptFile,
} from "@/lib/transcript-file";
import { Icon } from "@/components/ui/icon";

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
	const [fileError, setFileError] = useState("");

	async function loadTranscriptFile(file: File) {
		setFileError("");
		const result = await readTranscriptFile(file);
		if (result.ok) {
			onTranscriptChange(result.text);
		} else {
			setFileError(result.error);
		}
	}

	function handleFilesDrop(files: File[]) {
		if (files.length !== 1) {
			setFileError("Перетащите один файл за раз.");
			return;
		}
		void loadTranscriptFile(files[0]);
	}

	function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
		const input = event.currentTarget;
		const file = input.files?.[0];
		input.value = "";
		if (file) {
			void loadTranscriptFile(file);
		}
	}

	return (
		<form className="editor-card" onSubmit={onSubmit}>
			{availableProviders.length === 0 && (
				<p className="setup-note">
					Добавьте API-ключ и модель OpenAI или OpenRouter в
					.env.local, чтобы включить суммирование.
				</p>
			)}
			<FileDropZone
				disabled={loading}
				onFilesDrop={handleFilesDrop}
				overlayText="Перетащите файл .txt или .md сюда"
			>
				<textarea
					id="transcript"
					className="transcript"
					value={transcript}
					onChange={(event) => {
						setFileError("");
						onTranscriptChange(event.target.value);
					}}
					placeholder="Вставьте сюда расшифровку встречи или перетащите файл .txt или .md"
					maxLength={MAX_TRANSCRIPT_LENGTH}
					aria-describedby="transcript-hint"
					disabled={loading}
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
			</FileDropZone>
			<div className="form-bottom">
				<span className="hint" id="transcript-hint">
					{transcript.length.toLocaleString("ru-RU")} /{" "}
					{MAX_TRANSCRIPT_LENGTH.toLocaleString("ru-RU")} символов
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
								Анализируем разговор. Обычно это занимает
								несколько секунд.
							</span>
						</div>
					)
				)}
			</div>
		</form>
	);
}
