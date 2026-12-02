import type { MathSession } from '$lib/math';
import { readStudyStream, type StudyProgress } from '$lib/study-stream';

export async function sendMathTurn(
	sessionId: string,
	turn: NonNullable<MathSession['pending']>,
	onProgress: (progress: StudyProgress) => void,
	signal?: AbortSignal,
): Promise<MathSession> {
	const response = await fetch(`/api/math/chat/${sessionId}`, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
			Accept: 'application/x-ndjson',
		},
		body: JSON.stringify({ requestId: turn.id, message: turn.message }),
		signal,
	});
	return readStudyStream<MathSession>(response, onProgress);
}
