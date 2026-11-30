import { z } from 'zod';
import { MathStudyError } from '$lib/server/math/study';
import { json, error } from '@sveltejs/kit';
import { readInput } from '$lib/server/http';
import { recordingAccess } from '$lib/server/recording-http';
import { createMathSession, listMathSessions } from '$lib/server/math/study';
export async function GET({ request, url }) {
	recordingAccess(request, url);
	return json(await listMathSessions(), {
		headers: { 'Cache-Control': 'no-store' },
	});
}
export async function POST({ request, url }) {
	const input = z
		.object({
			knowledgeBundleId: z.string().min(1).max(100).optional(),
			goal: z.string().trim().max(1200).optional(),
		})
		.strict()
		.safeParse(await readInput(request, url));
	if (!input.success) error(400, 'Choose a valid knowledge bundle.');
	let session;
	try {
		session = await createMathSession(input.data);
	} catch (e) {
		if (e instanceof MathStudyError) error(e.status, e.message);
		throw e;
	}
	return json(session, {
		status: 201,
		headers: { 'Cache-Control': 'no-store' },
	});
}
