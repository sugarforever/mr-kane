import { recordingAccess } from '$lib/server/recording-http';
import { error, redirect } from '@sveltejs/kit';
import { configured } from '$lib/server/agent';
import {
	classroomDocumentUrl,
	isIrmo2009Problem,
	knowledgeFileForPath,
} from '$lib/knowledge';
import type { RequestEvent } from './$types';
import {
	knowledgeContents,
	getKnowledgeBundle,
	irmo2009ExtractionPrompt,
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
		return session;
	} catch (e) {
		if (e instanceof MathStudyError) error(e.status, e.message);
		throw e;
	}
}
export async function load({ params, url }) {
	const id = url.searchParams.get('session');
	const legacyFile = params.path ? null : url.searchParams.get('file');
	const unavailable = () => {
		error(404, 'This bundle or document is not available.');
	};
	const contents = await knowledgeContents(params.bundle).catch(unavailable);
	const files = contents.entries.map((entry) => entry.file);
	if (legacyFile !== null) {
		if (!files.includes(legacyFile)) unavailable();
		// Browsers inherit the original fragment when Location has no fragment.
		redirect(307, classroomDocumentUrl(params.bundle, legacyFile, id));
	}
	const file = knowledgeFileForPath(params.path, files) ?? unavailable();
	const document = await readKnowledgeDocument(params.bundle, file).catch(
		unavailable,
	);
	const coachSession = id ? await bundleSession(id, params.bundle) : null;
	return {
		contents,
		document,
		sessionId: coachSession?.id ?? null,
		coachSession,
		aiConfigured: configured(),
		canExtract: irmo2009ExtractionPrompt(params.bundle, file) !== null,
	};
}

async function openCoach(
	{ params, url, request }: RequestEvent,
	extract = false,
) {
	recordingAccess(request, url);
	let file: string | null;
	try {
		const bundle = await getKnowledgeBundle(params.bundle);
		file = knowledgeFileForPath(params.path, bundle.files);
	} catch {
		error(404, 'Knowledge bundle not found.');
	}
	if (!file) error(404, 'Document not found.');
	let problem: string | null = null;
	if (extract) {
		if (!irmo2009ExtractionPrompt(params.bundle, file))
			error(404, 'Extraction is unavailable for this document.');
		const form = await request
			.formData()
			.catch(() => error(400, 'Invalid extraction request.'));
		const selected = form.get('problem');
		if (selected !== null && !isIrmo2009Problem(selected))
			error(400, 'Choose a problem from 1 to 10.');
		problem = selected;
	}
	const existing = url.searchParams.get('session');
	const session = existing
		? await bundleSession(existing, params.bundle)
		: await createMathSession({ knowledgeBundleId: params.bundle });
	const document = extract
		? null
		: await readKnowledgeDocument(params.bundle, file);
	const prompt = document
		? `Help me understand ${document.title} (${file}) from this bundle.${session.learner.goal ? ` My goal: ${session.learner.goal}` : ''}`
		: irmo2009ExtractionPrompt(params.bundle, file, problem);
	return { session, prompt };
}

export const actions = {
	chat: (event: RequestEvent) => openCoach(event),
	extract: (event: RequestEvent) => openCoach(event, true),
};
