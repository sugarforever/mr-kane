import { Marked } from 'marked';
import katex from 'katex';
function escape(s: string) {
	return s.replace(
		/[&<>"']/g,
		(c) =>
			({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
				c
			]!,
	);
}
function safeLink(href: string) {
	return (
		/^https?:\/\//i.test(href) ||
		/^\/classroom\/[a-z0-9-]+(?:\/[\w.%-]+)*(?:\?[\w=&%-]+)?(?:#[\w-]+)?$/.test(
			href,
		) ||
		/^#[a-zA-Z0-9_-]+$/.test(href) ||
		/^\/api\/math\/(?:library|knowledge)\/[\w/.-]+\.png$/.test(href)
	);
}
type MarkdownOptions = {
	headingIds?: string[];
	sourceDetails?: boolean;
	classroomSession?: { bundleId: string; sessionId: string };
	/** App-authored markup to place beside a heading. */
	trustedHeadingAction?: (id: string, depth: number) => string | undefined;
};
function markdown(options: MarkdownOptions = {}) {
	let headingIndex = 0;
	return new Marked({
		gfm: true,
		breaks: true,
		renderer: {
			html({ text }) {
				if (options.sourceDetails) {
					if (/^\s*<!--[\s\S]*?-->\s*$/.test(text)) return '';
					if (
						/^(?:\s|<\/?details>|<summary>Original scan — PDF page \d+<\/summary>)+$/.test(
							text,
						)
					)
						return text;
				}
				return escape(text);
			},
			heading({ tokens, depth }) {
				const id = options.headingIds?.[headingIndex++];
				const heading = `<h${depth}${id ? ` id="${escape(id)}"` : ''}>${this.parser.parseInline(tokens)}</h${depth}>`;
				const action = id && options.trustedHeadingAction?.(id, depth);
				return action
					? `<div class="knowledge-heading-row">${heading}${action}</div>\n`
					: `${heading}\n`;
			},
			link({ href, tokens }) {
				const label = this.parser.parseInline(tokens);
				if (!safeLink(href)) return label;
				const session = options.classroomSession;
				if (session && href.startsWith('/classroom/')) {
					const url = new URL(href, 'https://reader.local');
					const bundle = `/classroom/${encodeURIComponent(session.bundleId)}`;
					if (
						url.pathname === bundle ||
						url.pathname.startsWith(bundle + '/')
					) {
						url.searchParams.set('session', session.sessionId);
						href = url.pathname + url.search + url.hash;
					}
				}
				return `<a href="${escape(href)}"${/^https?:\/\//i.test(href) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
			},
			image({ href, text }) {
				return /^\/api\/math\/(?:library|knowledge)\/[\w/-]+\.png$/.test(href)
					? `<img src="${escape(href)}" alt="${escape(text)}" loading="lazy" />`
					: escape(text);
			},
		},
	});
}
const md = markdown();
export function renderMathMarkdown(text: string, options?: MarkdownOptions) {
	// HTML is escaped by default; source readers allow only fixed scan disclosure tags. KaTeX markup is inserted afterward.
	const equations: string[] = [];
	let marker = 'KANEMATHEXPRESSION';
	while (text.includes(marker)) marker += 'X';
	const prepared = text.replace(
		/(?<!\\)\$\$([\s\S]*?)(?<!\\)\$\$|(?<!\\)\$((?:\\[^\n]|[^$\\\n])+?)\$|\\\[([\s\S]*?)\\\]|\\\(([^\n]*?)\\\)/g,
		(_all, display, inline, bracket, paren) => {
			const formula = display ?? inline ?? bracket ?? paren;
			const index = equations.length;
			equations.push(
				katex.renderToString(formula, {
					displayMode: display !== undefined || bracket !== undefined,
					throwOnError: false,
					trust: false,
					strict: 'ignore',
					maxExpand: 500,
					maxSize: 20,
				}),
			);
			return `${marker}${index}END`;
		},
	);
	return (
		(options ? markdown(options) : md).parse(prepared, {
			async: false,
		}) as string
	).replace(new RegExp(`${marker}(\\d+)END`, 'g'), (_m, i) => equations[+i]);
}
