import { expect, it } from 'vitest';
import { readFile } from 'node:fs/promises';
import {
	listKnowledgeBundles,
	getKnowledgeBundle,
	readKnowledgePassage,
	knowledgeAssetPath,
} from '../src/lib/server/math/knowledge';

it('discovers independent packages with readable indexes and original volume content', async () => {
	const bundles = await listKnowledgeBundles();
	expect(bundles.map((b) => b.id).sort()).toEqual([
		'aops-v1',
		'aops-v2',
		'irmo-number-theory',
		'irmo-past-papers',
	]);
	for (const bundle of bundles) {
		const detail = await getKnowledgeBundle(bundle.id);
		expect(detail.files).toContain('index.md');
		expect(
			(await readKnowledgePassage(bundle.id, 'index.md')).content.length,
		).toBeGreaterThan(50);
	}
	const v1 = await getKnowledgeBundle('aops-v1');
	expect(v1.files).toContain('chapters/05-using-the-integers.md');
	expect(v1.files).not.toContain('chapters/23-number-theory.md');
	const v2 = await getKnowledgeBundle('aops-v2');
	expect(v2.files).toContain('chapters/23-number-theory.md');
	expect(
		await readFile('knowledge/aops-v2/chapters/23-number-theory.md', 'utf8'),
	).toBe(
		await readFile(
			'skills/aops-study/references/library/volume-2-and-beyond/chapters/23-number-theory.md',
			'utf8',
		),
	);
	const page = await readKnowledgePassage(
		'aops-v1',
		'chapters/05-using-the-integers.md',
		1,
		25,
	);
	expect(page.content).toContain('integers');
	expect(page.nextLine).toBe(26);
	const rest = await readKnowledgePassage(
		'aops-v1',
		'chapters/05-using-the-integers.md',
		26,
		25,
	);
	expect(rest.startLine).toBe(26);
	expect(rest.content).not.toBe(page.content);
});

it('bounds retrieval to registered package files and valid line ranges', async () => {
	await expect(getKnowledgeBundle('missing')).rejects.toThrow();
	for (const path of [
		'../README.md',
		'/etc/passwd',
		'chapters/../../aops-v2/index.md',
		'package.json',
		'assets/no.png',
	]) {
		await expect(readKnowledgePassage('aops-v1', path)).rejects.toThrow();
	}
	await expect(
		readKnowledgePassage('aops-v1', 'index.md', 0),
	).rejects.toThrow();
	await expect(
		readKnowledgePassage('aops-v1', 'index.md', 1, 10000),
	).rejects.toThrow();
	await expect(
		knowledgeAssetPath('aops-v1', '../package.json'),
	).rejects.toThrow();
	const image = await readFile(
		await knowledgeAssetPath('aops-v1', 'assets/pdf-page-056.png'),
	);
	expect(image.subarray(1, 4).toString()).toBe('PNG');
});

it('lets the coach follow every package index link and view front matter images', async () => {
	for (const id of ['aops-v1', 'aops-v2']) {
		const index = await readKnowledgePassage(id, 'index.md');
		for (const match of index.content.matchAll(/\]\(([^)]+\.md)\)/g)) {
			expect(
				(await readKnowledgePassage(id, match[1])).content.length,
			).toBeGreaterThan(0);
		}
		expect(
			(await readKnowledgePassage(id, 'front-and-back-matter.md')).content,
		).toContain(`/api/math/knowledge/${id}/assets/pdf-page-001.png`);
	}
});
