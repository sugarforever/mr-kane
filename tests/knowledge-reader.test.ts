import { loadStudyPage } from '../src/lib/server/math/page';
import { listMathSessions } from '../src/lib/server/math/study';
import { expect, it, afterEach, vi } from 'vitest';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
	knowledgeContents,
	listKnowledgeBundles,
	readKnowledgeDocument,
	readKnowledgePassage,
} from '../src/lib/server/math/knowledge';
import { renderKnowledgeMarkdown } from '../src/lib/knowledge-markdown';
import {
	classroomDocumentUrl,
	knowledgeFileForPath,
} from '../src/lib/knowledge';
import { GET } from '../src/routes/api/math/knowledge/[id]/[...path]/+server';
import { render } from 'svelte/server';
import Reader from '../src/routes/classroom/[bundle]/[...path]/+page.svelte';
import { load, actions } from '../src/routes/classroom/[bundle]/[...path]/+page.server';
import {
	createMathSession,
	getMathSession,
} from '../src/lib/server/math/study';
let dir = '';
afterEach(async () => {
	vi.unstubAllEnvs();
	if (dir) await rm(dir, { recursive: true, force: true });
});
function at(bundle: string, path = '', search = '') {
	return {
		params: { bundle, path },
		url: new URL(
			`http://localhost/classroom/${bundle}${path ? `/${path}` : ''}${search}`,
		),
	} as any;
}

it('shows the package structure and reads a complete chapter with its sections and images', async () => {
	const contents = await knowledgeContents('aops-v1');
	expect(
		contents.entries.find((e) => e.file === 'chapters/05-using-the-integers.md')
			?.title,
	).toBe('Chapter 5: Using the Integers');
	const doc = await readKnowledgeDocument(
		'aops-v1',
		'chapters/05-using-the-integers.md',
	);
	expect(doc.content).toBe(
		await readFile(
			'knowledge/aops-v1/chapters/05-using-the-integers.md',
			'utf8',
		),
	);
	expect(doc.content.length).toBeGreaterThan(18000);
	expect(doc.headings).toContainEqual({
		id: '5-4-modular-arithmetic',
		title: '5.4 Modular Arithmetic',
		level: 3,
	});
	const html = renderKnowledgeMarkdown(
		doc.content,
		'aops-v1',
		doc.file,
		contents.entries.map((e) => e.file),
	);
	expect(html).toContain('id="5-4-modular-arithmetic"');
	expect(html).toContain('katex');
	expect(html).toContain('/api/math/knowledge/aops-v1/assets/pdf-page-053.png');
	expect(html).toContain('href="/classroom/aops-v1"');
	expect(html).toContain('<details>');
	expect(html).not.toContain('&lt;details&gt;');
});
it('keeps script markup and unsafe links out of the reader', () => {
	const html = renderKnowledgeMarkdown(
		'<script>alert(1)</script>\n\n[x](javascript:alert(1)) ![x](https://evil.test/image)\n\n[escape](../../.env)',
		'aops-v1',
		'index.md',
		['index.md'],
	);
	expect(html).not.toContain('<script>');
	expect(html).not.toContain('href="javascript:');
	expect(html).not.toContain('src="https:');
	expect(html).not.toContain('href="../../');
});
it('downloads original Markdown without changing its bytes and rejects files outside the package', async () => {
	const url = new URL(
		'http://localhost/api/math/knowledge/aops-v1/chapters/05-using-the-integers.md',
	);
	const call = (path: string) =>
		GET({
			url,
			request: new Request(url),
			params: { id: 'aops-v1', path },
		} as any);
	const response = await call('chapters/05-using-the-integers.md');
	expect(response.headers.get('content-disposition')).toContain('attachment;');
	expect(await response.text()).toBe(
		await readFile(
			'knowledge/aops-v1/chapters/05-using-the-integers.md',
			'utf8',
		),
	);
	await expect(call('../package.json')).rejects.toMatchObject({ status: 404 });
	await expect(
		readKnowledgeDocument('aops-v1', '../index.md'),
	).rejects.toThrow();
});
it('allows reading without a provider and binds optional chat sessions to the selected bundle', async () => {
	dir = await mkdtemp(join(tmpdir(), 'kane-reader-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
	const event = at('irmo-number-theory');
	const page = await load(event);
	expect(page.document.file).toBe('index.md');
	expect(page.sessionId).toBeNull();
	expect(await listMathSessions()).toEqual([]);
	expect(page.contents.entries.slice(0, 3).map((e) => e.file)).toEqual([
		'index.md',
		'pen-volume-1/index.md',
		'pen-volume-1/chapter-1-problems.md',
	]);
	const session = await createMathSession({
		knowledgeBundleId: 'irmo-number-theory',
	});
	const chapter = at(
		'irmo-number-theory',
		'pen-volume-1/chapter-2-articles',
		`?session=${session.id}`,
	);
	expect(chapter.url.pathname).toBe(
		'/classroom/irmo-number-theory/pen-volume-1/chapter-2-articles',
	);
	const resumed = await load(chapter);
	expect(resumed.sessionId).toBe(session.id);
	expect(resumed.document.title).toBe('Chapter 2 · Articles');
	for (const path of ['../../.env', 'pen-volume-1/missing', 'package', 'index.md'])
		await expect(load(at('irmo-number-theory', path))).rejects.toMatchObject({
			status: 404,
		});
	const wrong = await createMathSession({ knowledgeBundleId: 'aops-v1' });
	await expect(
		load({ ...event, url: new URL(`${event.url}?session=${wrong.id}`) }),
	).rejects.toMatchObject({ status: 400 });
	const response = actions.chat({
		...at('irmo-number-theory', 'pen-volume-1/chapter-2-articles', '?/chat'),
		request: new Request(event.url, {
			method: 'POST',
			headers: { origin: 'http://localhost' },
			body: new FormData(),
		}),
	});
	let destination = '';
	try {
		await response;
	} catch (e: any) {
		expect(e.status).toBe(303);
		destination = e.location;
	}
	const id = new URL(destination, 'http://localhost').searchParams.get(
		'session',
	)!;
	expect((await getMathSession(id)).knowledgeBundleId).toBe(
		'irmo-number-theory',
	);
	expect(
		new URL(destination, 'http://localhost').searchParams.get('reading'),
	).toBe('pen-volume-1/chapter-2-articles/index.md');
	const chat = await loadStudyPage(
		new URL(destination, 'http://localhost'),
		true,
	);
	expect(chat.readingDocument?.file).toBe(
		'pen-volume-1/chapter-2-articles/index.md',
	);
});

it('renders original reading and conversational learning as separate study modes', async () => {
	dir = await mkdtemp(join(tmpdir(), 'kane-reader-ui-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
	const data = await load(
		at('irmo-number-theory', 'pen-volume-1/chapter-2-articles'),
	);
	const { body } = render(Reader, { props: { data } });
	expect(body).toContain('aria-label="Bundle contents"');
	expect(body).toContain('Read original');
	expect(body).toContain('Chat with coach');
	expect(body).toContain('Chapter 2 · Articles');
	expect(body).not.toContain('Download Markdown');
	expect(body).not.toContain('Classroom teaching map');
	expect(body).toContain(
		'href="/classroom/irmo-number-theory/pen-volume-1/chapter-2-articles/2-01-increasing-multiplicative-functions"',
	);
	expect(body).toContain('Increasing multiplicative functions');
	expect(body).toContain('method="POST"');
});

it('shows a linked IrMO 2009 guide on the bundle home and an extraction button on both source pages', async () => {
	const read = async (path = '') => {
		const data = await load(at('irmo-past-papers', path));
		return render(Reader, { props: { data } }).body;
	};
	const home = await read();
	expect(home).toContain('IrMO 2009 study guide');
	expect(home).toContain(
		'/classroom/irmo-past-papers/2000-2009/2009#problem-3',
	);
	expect(home).toContain(
		'/classroom/irmo-past-papers/2000-2009/2009-solutions',
	);
	expect(home).not.toContain('action="?/extract"');
	for (const page of ['2009', '2009-solutions']) {
		const body = await read(`2000-2009/${page}`);
		expect(body).toContain('Extract concepts and methods');
		expect(body).toContain('action="?/extract"');
		const controls = [
			...body.matchAll(
				/id="problem-(\d+)">Problem \1<\/h3>\s*<button[^>]*name="problem" value="\1"/g,
			),
		];
		expect(controls.map((match) => Number(match[1]))).toEqual([
			1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
		]);
	}
	expect(await read('2000-2009/2008')).not.toContain(
		'Extract concepts and methods',
	);
});

it('prefills a source-grounded extraction request in the existing bundle chat', async () => {
	dir = await mkdtemp(join(tmpdir(), 'kane-reader-extract-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
	const bundle = 'irmo-past-papers';
	const session = await createMathSession({ knowledgeBundleId: bundle });
	const post = (page: string, search: string, problem?: string) => {
		const event = at(bundle, page, search);
		return {
			...event,
			request: new Request(event.url, {
				method: 'POST',
				headers: { origin: event.url.origin },
				body: new URLSearchParams(problem === undefined ? {} : { problem }),
			}),
		};
	};
	const file = '2000-2009/2009.md';
	const destination = `/classroom?${new URLSearchParams({
		session: session.id,
		reading: file,
		intent: 'extract',
	})}`;
	await expect(
		actions.extract(post('2000-2009/2009', `?/extract&session=${session.id}`)),
	).rejects.toMatchObject({ status: 303, location: destination });
	const chat = await loadStudyPage(
		new URL(destination, 'http://localhost'),
		true,
	);
	expect(chat.session?.id).toBe(session.id);
	expect(chat.readingDocument?.file).toBe(file);
	expect(chat.readingPrompt).toContain('2000-2009/2009-solutions.md');
	expect(chat.readingPrompt).toContain('Official solution methods');
	expect(chat.readingPrompt).toContain('Coach-derived methods');
	expect(chat.readingPrompt).toContain('#problem-<number>');
	const scopedDestination = `${destination}&problem=3`;
	await expect(
		actions.extract(
			post('2000-2009/2009', `?/extract&session=${session.id}`, '3'),
		),
	).rejects.toMatchObject({ status: 303, location: scopedDestination });
	const scoped = await loadStudyPage(
		new URL(scopedDestination, 'http://localhost'),
		true,
	);
	expect(scoped.session?.id).toBe(session.id);
	expect(scoped.readingPrompt).toContain('Problem 3 only');
	expect(scoped.readingPrompt).toContain('/2009-solutions#problem-3');
	expect(scoped.readingPrompt).toContain('/2009#problem-3');
	expect(scoped.readingPrompt).not.toContain('representative problems');
	await expect(
		actions.extract(post('2000-2009/2009', '?/extract', '11')),
	).rejects.toMatchObject({ status: 400 });
	const normalChat = new URL(destination, 'http://localhost');
	normalChat.searchParams.delete('intent');
	expect((await loadStudyPage(normalChat, true)).readingPrompt).toBeNull();
	await expect(
		actions.extract(post('2000-2009/2008', '?/extract')),
	).rejects.toMatchObject({
		status: 404,
	});
	expect(await listMathSessions()).toHaveLength(1);
});

it('redirects legacy reader URLs for registered files and preserves the session', async () => {
	await expect(
		load(
			at(
				'aops-v1',
				'',
				'?file=chapters%2F05-using-the-integers.md&session=saved-session#5-4-modular-arithmetic',
			),
		),
	).rejects.toMatchObject({
		status: 307,
		location:
			'/classroom/aops-v1/chapters/05-using-the-integers?session=saved-session',
	});
	await expect(
		load(at('aops-v1', '', '?file=..%2Fpackage.json')),
	).rejects.toMatchObject({ status: 404 });
});

it('rejects cross-origin chat creation before saving a conversation', async () => {
	dir = await mkdtemp(join(tmpdir(), 'kane-reader-origin-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
	const { url, params } = at('aops-v1');
	await expect(
		actions.chat({
			params,
			url,
			request: new Request(url, {
				method: 'POST',
				headers: { origin: 'https://elsewhere.test' },
			}),
		} as any),
	).rejects.toMatchObject({ status: 403 });
	expect(await listMathSessions()).toEqual([]);
});

it('opens a nested IrMO module in the reader with its ancestor folders expanded', async () => {
	const file =
		'pen-volume-1/chapter-2-articles/2-01-increasing-multiplicative-functions.md';
	const data = await load(at('irmo-number-theory', file.replace(/\.md$/, '')));
	const { body } = render(Reader, { props: { data } });
	expect(body).toMatch(/<details[^>]*open[^>]*><summary[^>]*>PEN Volume 1/);
	expect(body).toMatch(
		/<details[^>]*open[^>]*><summary[^>]*>Chapter 2 · Articles/,
	);
	expect(body).toContain('aria-current="page"');
	expect(body).toContain('PEN K12');
	expect(body).toContain(
		'href="/classroom/irmo-number-theory/pen-volume-1/chapter-2-articles"',
	);
});

it('renders PEN articles as Markdown with typeset formulas for readers and the coach', async () => {
	for (const [file, text] of [
		[
			'pen-volume-1/chapter-2-articles/2-06-vieta-jumping.md',
			'for the sake of contradiction',
		],
		[
			'pen-volume-2/chapter-2-articles/2-08-fractions-mod-p-and-wolstenholmes-theorem.md',
			'is uniquely determined',
		],
	]) {
		const data = await load(
			at('irmo-number-theory', file.replace(/\.md$/, '')),
		);
		const { body } = render(Reader, { props: { data } });
		expect(body).not.toMatch(/<iframe\b|<pre\b/);
		expect(body).toContain(text);
		expect(body).toContain('class="katex-display"');
		expect(body).not.toContain('katex-error');
		const passage = await readKnowledgePassage(
			'irmo-number-theory',
			file,
			1,
			200,
		);
		expect(passage.content).toContain(text);
	}
});

it('serves every IrMO past paper by decade with typeset problems, diagrams and coach access', async () => {
	const contents = await knowledgeContents('irmo-past-papers');
	const years = contents.entries.filter((e) => /\/\d{4}\.md$/.test(e.file));
	expect(years.map((e) => e.file.slice(-7, -3))).toEqual(
		Array.from({ length: 39 }, (_, i) => String(1988 + i)),
	);
	const data = await load(at('irmo-past-papers', '2010-2019/2012'));
	expect(data.document.file).toBe('2010-2019/2012.md');
	const { body } = render(Reader, { props: { data } });
	expect(body).toContain('Papers 2010–2019');
	expect(body).toContain('Paper 2');
	expect(body).toContain('class="katex-display"');
	expect(body).not.toContain('katex-error');
	expect(body).toContain(
		'/api/math/knowledge/irmo-past-papers/assets/figures/2012-problem-10.png',
	);
	const passage = await readKnowledgePassage(
		'irmo-past-papers',
		'2020-2026/2026.md',
		1,
		200,
	);
	expect(passage.content).toContain('39th Irish Mathematical Olympiad');
});

it('gives every bundle document a clean reader path that resolves back to it', async () => {
	expect(classroomDocumentUrl('irmo-past-papers', '2020-2026/2020.md')).toBe(
		'/classroom/irmo-past-papers/2020-2026/2020',
	);
	expect(classroomDocumentUrl('irmo-past-papers', '2020-2026/index.md')).toBe(
		'/classroom/irmo-past-papers/2020-2026',
	);
	expect(classroomDocumentUrl('aops-v1', 'index.md', 'abc')).toBe(
		'/classroom/aops-v1?session=abc',
	);
	for (const bundle of await listKnowledgeBundles()) {
		const { entries } = await knowledgeContents(bundle.id);
		const files = entries.map((e) => e.file);
		for (const file of files) {
			const { pathname } = new URL(
				classroomDocumentUrl(bundle.id, file),
				'http://localhost',
			);
			expect(pathname).not.toMatch(/\.md$|\/index$/);
			const path = decodeURIComponent(
				pathname.slice(`/classroom/${bundle.id}`.length),
			);
			expect(knowledgeFileForPath(path, files)).toBe(file);
		}
	}
});
