import { recordingAccess } from '$lib/server/recording-http';
import { error, redirect } from '@sveltejs/kit';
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
		document = await readKnowledgeDocument(
			params.bundle,
			url.searchParams.get('file') ?? contents.index,
		);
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
		let file: string;
		try {
			const bundle = await getKnowledgeBundle(params.bundle);
			file = url.searchParams.get('file') ?? bundle.index;
			if (!bundle.files.includes(file)) error(404, 'Document not found.');
		} catch {
			error(404, 'Knowledge bundle not found.');
		}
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
