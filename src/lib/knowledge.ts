export type KnowledgeBundle = {
	id: string;
	title: string;
	description: string;
	scope: string;
	kind: 'textbook' | 'study-guide' | 'problem-set';
};

export function isIrmo2009Problem(value: unknown): value is string {
	return typeof value === 'string' && /^(?:[1-9]|10)$/.test(value);
}

/** Reader URL for a bundle file: `ch/2020.md` → `/classroom/id/ch/2020`, `ch/index.md` → `/classroom/id/ch`. */
export function classroomDocumentUrl(
	bundleId: string,
	file: string,
	sessionId?: string | null,
) {
	const slug = file.replace(/\.md$/, '').replace(/(?:^|\/)index$/, '');
	const path = slug ? `/${slug.split('/').map(encodeURIComponent).join('/')}` : '';
	const query = sessionId ? `?${new URLSearchParams({ session: sessionId })}` : '';
	return `/classroom/${encodeURIComponent(bundleId)}${path}${query}`;
}

/** Inverse of classroomDocumentUrl: the registered file a reader path names, if any. */
export function knowledgeFileForPath(path: string, files: string[]) {
	const slug = path.replace(/^\/+|\/+$/g, '');
	const candidates = slug ? [`${slug}.md`, `${slug}/index.md`] : ['index.md'];
	return candidates.find((file) => files.includes(file)) ?? null;
}
