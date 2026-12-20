export const MAX_TRANSCRIPT_LENGTH = 100_000;
export const MAX_TRANSCRIPT_FILE_SIZE = 1_000_000;

export type TranscriptFileResult =
	| { ok: true; text: string }
	| { ok: false; error: string };

export function validateTranscriptFile(file: File): string | null {
	if (!/\.(txt|md)$/i.test(file.name)) {
		return "Поддерживаются только файлы .txt и .md.";
	}
	if (file.size > MAX_TRANSCRIPT_FILE_SIZE) {
		return "Размер файла не должен превышать 1 МБ.";
	}
	return null;
}

export async function readTranscriptFile(
	file: File,
): Promise<TranscriptFileResult> {
	const validationError = validateTranscriptFile(file);
	if (validationError) {
		return { ok: false, error: validationError };
	}

	try {
		const text = await file.text();
		if (text.length > MAX_TRANSCRIPT_LENGTH) {
			return {
				ok: false,
				error: "Текст файла не должен превышать 100 000 символов.",
			};
		}
		return { ok: true, text };
	} catch {
		return { ok: false, error: "Не удалось прочитать файл." };
	}
}
