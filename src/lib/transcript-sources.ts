export type TranscriptSource = {
	id: string;
	text: string;
};

const MAX_SOURCE_LENGTH = 600;

export function createTranscriptSources(
	transcript: string,
): TranscriptSource[] {
	const sources: TranscriptSource[] = [];
	let start = 0;

	while (start < transcript.length) {
		let end = Math.min(start + MAX_SOURCE_LENGTH, transcript.length);
		if (end < transcript.length) {
			const minimumBoundary = start + Math.floor(MAX_SOURCE_LENGTH * 0.4);
			const chunk = transcript.slice(start, end);
			let sentenceBoundary = -1;

			for (const match of chunk.matchAll(/[.!?…](?=\s|$)/gu)) {
				if (match.index === undefined) {
					continue;
				}
				const boundary = start + match.index + 1;
				if (boundary >= minimumBoundary) {
					sentenceBoundary = boundary;
				}
			}

			if (sentenceBoundary >= 0) {
				end = sentenceBoundary;
			} else {
				const newlineBoundary = transcript.lastIndexOf("\n", end);
				const spaceBoundary = transcript.lastIndexOf(" ", end);
				const boundary = Math.max(newlineBoundary, spaceBoundary);
				if (boundary >= minimumBoundary) {
					end = boundary + 1;
				}
			}
		}

		if (
			end < transcript.length &&
			transcript.charCodeAt(end - 1) >= 0xd800 &&
			transcript.charCodeAt(end - 1) <= 0xdbff &&
			transcript.charCodeAt(end) >= 0xdc00 &&
			transcript.charCodeAt(end) <= 0xdfff
		) {
			end -= 1;
		}

		while (end < transcript.length && /\s/u.test(transcript[end])) {
			end += 1;
		}

		sources.push({
			id: `S${String(sources.length + 1).padStart(3, "0")}`,
			text: transcript.slice(start, end),
		});
		start = end;
	}

	return sources;
}
