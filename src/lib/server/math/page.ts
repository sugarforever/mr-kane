import { error, redirect } from '@sveltejs/kit';
import {
	irmo2009ExtractionPrompt,
	listKnowledgeBundles,
	readKnowledgeDocument,
} from './knowledge';
import { irmoBrowse } from './irmo';
import { configured } from '../agent';
import { publicSettings } from '../providers-store';
import { getMathSession, listMathSessions, MathStudyError } from './study';

export async function loadStudyPage(url: URL, classroom: boolean) {
	const sessions = (await listMathSessions()).filter(
		(s) => !!s.knowledgeBundleId === classroom,
	);
	const id =
		url.searchParams.get('session') ||
		(classroom ? undefined : sessions[0]?.id);
	try {
		const session = id ? await getMathSession(id) : null;
		if (session && !!session.knowledgeBundleId !== classroom)
			redirect(
				307,
				`${session.knowledgeBundleId ? '/classroom' : '/math'}?session=${session.id}`,
			);
		let readingDocument: { file: string; title: string } | null = null;
		let readingPrompt: string | null = null;
		const file = url.searchParams.get('reading');
		if (classroom && session?.knowledgeBundleId && file) {
			try {
				const doc = await readKnowledgeDocument(
					session.knowledgeBundleId,
					file,
				);
				readingDocument = { file: doc.file, title: doc.title };
				if (url.searchParams.get('intent') === 'extract')
					readingPrompt = irmo2009ExtractionPrompt(
						session.knowledgeBundleId,
						doc.file,
						url.searchParams.get('problem'),
					);
			} catch {
				error(404, 'This document is not available in the selected bundle.');
			}
		}
		return {
			readingDocument,
			readingPrompt,
			sessions,
			bundles: classroom ? await listKnowledgeBundles() : [],
			irmo: classroom ? null : await irmoBrowse(),
			session,
			aiConfigured: configured(),
			aiSettings: publicSettings(),
		};
	} catch (e) {
		if (e instanceof MathStudyError) error(e.status, e.message);
		throw e;
	}
}
export type StudyPageData = Awaited<ReturnType<typeof loadStudyPage>>;
