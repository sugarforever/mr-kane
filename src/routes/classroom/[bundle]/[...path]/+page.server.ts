import { recordingAccess } from '$lib/server/recording-http';
import { error, redirect } from '@sveltejs/kit';
import { knowledgeFileForPath } from '$lib/knowledge';
import {
	knowledgeContents,
	getKnowledgeBundle,
	readKnowledgeDocument,
} from '$lib/server/math/knowledge';
import {
	createMathSession,
	getMathSession,
	MathStudyError,
} from '$lib/server/math/study';

async function bundleSession(id: string, bundle: string) {
	try {
		const session = await getMathSession(id);
		if (session.knowledgeBundleId !== bundle)
			error(400, 'This conversation belongs to another bundle.');
		return session.id;
	} catch (e) {
		if (e instanceof MathStudyError) error(e.status, e.message);
		throw e;
	}
}
export async function load({ params, url }) {
	let contents, document;
	try {
		contents = await knowledgeContents(params.bundle);
		const file = knowledgeFileForPath(
			params.path,
			contents.entries.map((e) => e.file),
		);
		if (!file) throw new Error('not found');
		document = await readKnowledgeDocument(params.bundle, file);
	} catch {
		error(404, 'This bundle or document is not available.');
	}
	const id = url.searchParams.get('session');
	const sessionId = id ? await bundleSession(id, params.bundle) : null;
	return { contents, document, sessionId };
}
export const actions = {
	chat: async ({ params, url, request }) => {
		recordingAccess(request, url);
		let file: string | null;
		try {
			const bundle = await getKnowledgeBundle(params.bundle);
			file = knowledgeFileForPath(params.path, bundle.files);
		} catch {
			error(404, 'Knowledge bundle not found.');
		}
		if (!file) error(404, 'Document not found.');
		const existing = url.searchParams.get('session');
		const id = existing
			? await bundleSession(existing, params.bundle)
			: (await createMathSession({ knowledgeBundleId: params.bundle })).id;
		redirect(
			303,
			`/classroom?${new URLSearchParams({ session: id, reading: file })}`,
		);
	},
};
