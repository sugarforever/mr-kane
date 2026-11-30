import { lexer, type Tokens } from 'marked';
import { renderMathMarkdown } from './math-markdown';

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
export function renderKnowledgeMarkdown(
	content: string,
	bundleId: string,
	file: string,
	files: string[],
	sessionId?: string | null,
) {
	const linked = content.replace(/\]\(([^)]+)\)/g, (match, href: string) => {
		if (/^(?:https?:|#)/i.test(href)) return match;
		let target: URL, path: string;
		try {
			target = new URL(href, `https://bundle.local/${file}`);
			path = decodeURIComponent(target.pathname.slice(1));
		} catch {
			return match;
		}
		if (target.origin !== 'https://bundle.local') return match;
		if (files.includes(path)) {
			const query = new URLSearchParams({ file: path });
			if (sessionId) query.set('session', sessionId);
			return `](/classroom/${bundleId}?${query}${target.hash})`;
		}
		if (/^assets\/(?:figures\/)?[a-zA-Z0-9-]+\.png$/.test(path))
			return `](/api/math/knowledge/${bundleId}/${path})`;
		return match;
	});
	return renderMathMarkdown(linked, {
		headingIds: knowledgeHeadings(content).map((h) => h.id),
		sourceDetails: true,
	});
}
