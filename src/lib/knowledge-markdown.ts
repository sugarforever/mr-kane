import { lexer, walkTokens, type Token, type Tokens } from 'marked';
import { renderMathMarkdown } from './math-markdown';
import { classroomDocumentUrl } from './knowledge';

export function knowledgeHeadings(content: string) {
	const seen = new Map<string, number>();
	return lexer(content)
		.filter((token): token is Tokens.Heading => token.type === 'heading')
		.map((token) => {
			const base =
				token.text
					.toLowerCase()
					.replace(/[^\p{L}\p{N}]+/gu, '-')
					.replace(/^-|-$/g, '') || 'section';
			const count = seen.get(base) ?? 0;
			seen.set(base, count + 1);
			return {
				id: count ? `${base}-${count + 1}` : base,
				title: token.text,
				level: token.depth,
			};
		});
}

function bundleLink(href: string, file: string) {
	try {
		const target = new URL(href, `https://bundle.local/${file}`);
		if (target.origin === 'https://bundle.local')
			return {
				path: decodeURIComponent(target.pathname.slice(1)),
				hash: target.hash,
				fragment: decodeURIComponent(target.hash.slice(1)),
			};
	} catch {
		// An invalid link cannot refer to a bundle document.
	}
}

export function lessonNoteSections(
	content: string,
	noteFile: string,
	sourceFile: string,
) {
	const headings = knowledgeHeadings(content);
	const documentTokens = lexer(content);
	const definitions: string[] = [];
	walkTokens(documentTokens, (token) => {
		if (token.type === 'def') definitions.push(token.raw.trim());
	});
	let headingIndex = 0;
	let section:
		{ heading: (typeof headings)[number]; tokens: Token[] } | undefined;
	const sections: NonNullable<typeof section>[] = [];
	for (const token of documentTokens) {
		if (token.type === 'heading') {
			const heading = headings[headingIndex++];
			section = heading.level > 1 ? { heading, tokens: [] } : undefined;
			if (section) sections.push(section);
		} else if (token.type !== 'def') {
			section?.tokens.push(token);
		}
	}
	return sections.flatMap(({ heading, tokens }) => {
		const anchors = new Set<string>();
		walkTokens(tokens, (token) => {
			if (token.type !== 'link') return;
			const target = bundleLink(token.href, noteFile);
			if (target?.path === sourceFile) anchors.add(target.fragment);
		});
		return anchors.size
			? [
					{
						file: noteFile,
						id: heading.id,
						title: heading.title,
						sourceAnchors: [...anchors],
						content: [
							tokens
								.map((token) => token.raw)
								.join('')
								.trim(),
							definitions.join('\n\n'),
						]
							.filter(Boolean)
							.join('\n\n'),
					},
				]
			: [];
	});
}

export function renderKnowledgeMarkdown(
	content: string,
	bundleId: string,
	file: string,
	files: string[],
	sessionId?: string | null,
) {
	return renderMathMarkdown(content, {
		headingIds: knowledgeHeadings(content).map((h) => h.id),
		sourceDetails: true,
		resolveResource(href) {
			if (href.startsWith('#')) return href;
			const target = bundleLink(href, file);
			if (!target) return href;
			const { path } = target;
			if (files.includes(path))
				return classroomDocumentUrl(bundleId, path, sessionId) + target.hash;
			if (/^assets\/(?:figures\/)?[a-zA-Z0-9-]+\.png$/.test(path))
				return `/api/math/knowledge/${bundleId}/${path}`;
			return href;
		},
	});
}
