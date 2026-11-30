import { loadStudyPage } from '../src/lib/server/math/page';
import { listMathSessions } from '../src/lib/server/math/study';
import { expect, it, afterEach, vi } from 'vitest';
import { readFile, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import {
	knowledgeContents,
	readKnowledgeDocument,
} from '../src/lib/server/math/knowledge';
import { renderKnowledgeMarkdown } from '../src/lib/knowledge-markdown';
import { GET } from '../src/routes/api/math/knowledge/[id]/[...path]/+server';
import { render } from 'svelte/server';
import Reader from '../src/routes/classroom/[bundle]/+page.svelte';
import { load, actions } from '../src/routes/classroom/[bundle]/+page.server';
import {
	createMathSession,
	getMathSession,
} from '../src/lib/server/math/study';
let dir = '';
afterEach(async () => {
	vi.unstubAllEnvs();
	if (dir) await rm(dir, { recursive: true, force: true });
});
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
	expect(html).toContain('href="/classroom/aops-v1?file=index.md"');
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
	const event = {
		params: { bundle: 'irmo-number-theory' },
		url: new URL('http://localhost/classroom/irmo-number-theory'),
	} as any;
	const page = await load(event);
	expect(page.document.file).toBe('index.md');
	expect(page.sessionId).toBeNull();
	expect(await listMathSessions()).toEqual([]);
	expect(page.contents.entries.map((e) => e.file)).toEqual([
		'index.md',
		'number-theory.md',
		'teaching-map.md',
	]);
	const session = await createMathSession({
		knowledgeBundleId: 'irmo-number-theory',
	});
	const resumed = await load({
		...event,
		url: new URL(`${event.url}?session=${session.id}&file=teaching-map.md`),
	});
	expect(resumed.sessionId).toBe(session.id);
	expect(resumed.document.title).toBe('IrMO Number Theory Teaching Map');
	await expect(
		load({ ...event, url: new URL(`${event.url}?file=../../.env`) }),
	).rejects.toMatchObject({ status: 404 });
	const wrong = await createMathSession({ knowledgeBundleId: 'aops-v1' });
	await expect(
		load({ ...event, url: new URL(`${event.url}?session=${wrong.id}`) }),
	).rejects.toMatchObject({ status: 400 });
	const response = actions.chat({
		...event,
		url: new URL(`${event.url}?file=teaching-map.md`),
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
	).toBe('teaching-map.md');
	const chat = await loadStudyPage(
		new URL(destination, 'http://localhost'),
		true,
	);
	expect(chat.readingDocument?.file).toBe('teaching-map.md');
});

it('renders original reading and conversational learning as separate study modes', async () => {
	dir = await mkdtemp(join(tmpdir(), 'kane-reader-ui-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
	const data = await load({
		params: { bundle: 'irmo-number-theory' },
		url: new URL(
			'http://localhost/classroom/irmo-number-theory?file=teaching-map.md',
		),
	} as any);
	const { body } = render(Reader, { props: { data } });
	expect(body).toContain('aria-label="Bundle contents"');
	expect(body).toContain('Read original');
	expect(body).toContain('Chat with coach');
	expect(body).toContain('IrMO Number Theory Teaching Map');
	expect(body).toContain('Download Markdown');
	expect(body).toContain('Perfect squares');
	expect(body).toContain('method="POST"');
});

it('rejects cross-origin chat creation before saving a conversation', async () => {
	dir = await mkdtemp(join(tmpdir(), 'kane-reader-origin-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
	const url = new URL('http://localhost/classroom/aops-v1');
	await expect(
		actions.chat({
			params: { bundle: 'aops-v1' },
			url,
			request: new Request(url, {
				method: 'POST',
				headers: { origin: 'https://elsewhere.test' },
			}),
		} as any),
	).rejects.toMatchObject({ status: 403 });
	expect(await listMathSessions()).toEqual([]);
});
