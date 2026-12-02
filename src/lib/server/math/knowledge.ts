import { readFile, readdir, realpath } from 'node:fs/promises';
import { resolve, join, sep } from 'node:path';
import { z } from 'zod';
import { knowledgeHeadings } from '$lib/knowledge-markdown';
import {
	classroomDocumentUrl,
	isIrmo2009Problem,
	type KnowledgeBundle,
} from '$lib/knowledge';

const irmoPastPapers = 'irmo-past-papers';
const irmo2009Paper = '2000-2009/2009.md';
const irmo2009Solutions = '2000-2009/2009-solutions.md';

export function irmo2009ExtractionPrompt(
	bundle: string,
	file: string,
	problem?: string | null,
) {
	if (
		bundle !== irmoPastPapers ||
		(file !== irmo2009Paper && file !== irmo2009Solutions) ||
		(problem != null && !isIrmo2009Problem(problem))
	)
		return null;

	const anchor = `#problem-${problem ?? '<number>'}`;
	const paperUrl = classroomDocumentUrl(bundle, irmo2009Paper) + anchor;
	const solutionsUrl = classroomDocumentUrl(bundle, irmo2009Solutions) + anchor;
	const scope = problem
		? `Extract the key concepts and methods from IrMO 2009 Problem ${problem} only.`
		: 'Extract the key concepts and methods from IrMO 2009. Start with a few representative problems unless I specify problem numbers below.';
	const citation = problem
		? ''
		: ', replacing <number> with the problem number in the bundle (1–10)';
	return `${scope} My current document is ${file}.

Use knowledge_read to inspect the relevant problems in ${irmo2009Paper} and their matching official solutions in ${irmo2009Solutions}. Continue with nextLine as needed. For each method, explain when to use it and give only the definitions, theorems or formulas needed to understand it. Keep the notes concise and skip final answers and full proofs unless I ask for them.

Under "Official solution methods", include only methods supported by the official solution text you actually read. Link each item to ${solutionsUrl}${citation}. Say which official methods you could not verify if the source is missing or incomplete.

Under "Coach-derived methods", label any useful alternative you derive yourself and link to ${paperUrl}. Keep these separate from the official methods. Omit this heading if you have no alternative to add.`;
}

const root = resolve('knowledge');
const relativeFile = z
	.string()
	.regex(/^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_.-]+)*\.md$/)
	.refine((p) => !p.split('/').includes('..'));
const manifestSchema = z.object({
	id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
	title: z.string(),
	description: z.string(),
	scope: z.string(),
	kind: z.enum(['textbook', 'study-guide', 'problem-set']),
	index: relativeFile,
	files: z.array(relativeFile),
	attribution: z.string(),
	source: z.string(),
});
export async function getKnowledgeBundle(id: string) {
	if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))
		throw new Error('Invalid knowledge bundle.');
	const manifest = manifestSchema.parse(
		JSON.parse(await readFile(join(root, id, 'package.json'), 'utf8')),
	);
	if (manifest.id !== id || !manifest.files.includes(manifest.index))
		throw new Error('Invalid knowledge package.');
	return manifest;
}
export async function listKnowledgeBundles(): Promise<KnowledgeBundle[]> {
	const entries = await readdir(root, { withFileTypes: true });
	return Promise.all(
		entries
			.filter((e) => e.isDirectory())
			.sort((a, b) => a.name.localeCompare(b.name))
			.map(async (e) => {
				const { id, title, description, scope, kind } =
					await getKnowledgeBundle(e.name);
				return { id, title, description, scope, kind };
			}),
	);
}
async function packagePath(id: string, file: string) {
	const dir = await realpath(join(root, id));
	const path = await realpath(join(dir, file));
	if (!path.startsWith(dir + sep)) throw new Error('Invalid package path.');
	return path;
}
export async function knowledgeAssetPath(id: string, file: string) {
	await getKnowledgeBundle(id);
	if (!/^assets\/(?:figures\/)?[a-zA-Z0-9-]+\.png$/.test(file))
		throw new Error('Invalid package image.');
	return packagePath(id, file);
}
export async function readKnowledgePassage(
	id: string,
	file: string,
	startLine = 1,
	lineCount = 100,
) {
	const manifest = await getKnowledgeBundle(id);
	if (!manifest.files.includes(file))
		throw new Error('Passage is outside this knowledge bundle.');
	z.number().int().min(1).parse(startLine);
	z.number().int().min(1).max(200).parse(lineCount);
	const lines = (await readFile(await packagePath(id, file), 'utf8')).split(
		'\n',
	);
	if (startLine > lines.length)
		throw new Error('Line is outside this passage.');
	const selected: string[] = [];
	let size = 0;
	for (const line of lines.slice(startLine - 1, startLine - 1 + lineCount)) {
		if (size + line.length > 18000 && selected.length) break;
		selected.push(line.slice(0, 18000));
		size += line.length + 1;
	}
	const endLine = startLine + selected.length - 1;
	const content = selected
		.join('\n')
		.replace(
			/\]\(((?:\.\.\/)*assets\/(?:figures\/)?[a-zA-Z0-9-]+\.png)\)/g,
			(link, relativePath: string) => {
				const resolved = new URL(relativePath, 'https://bundle.local/' + file)
					.pathname;
				return resolved.startsWith('/assets/')
					? '](/api/math/knowledge/' + id + resolved + ')'
					: link;
			},
		);
	return {
		bundleId: id,
		file,
		attribution: manifest.attribution,
		startLine,
		endLine,
		totalLines: lines.length,
		nextLine: endLine < lines.length ? endLine + 1 : null,
		content,
	};
}

export async function readKnowledgeDocument(id: string, file: string) {
	const manifest = await getKnowledgeBundle(id);
	if (!manifest.files.includes(file))
		throw new Error('Document is outside this knowledge bundle.');
	const content = await readFile(await packagePath(id, file), 'utf8');
	const headings = knowledgeHeadings(content);
	return {
		file,
		title: headings.find((h) => h.level === 1)?.title ?? file,
		content,
		headings,
	};
}
export async function knowledgeContents(id: string) {
	const manifest = await getKnowledgeBundle(id);
	const entries = await Promise.all(
		manifest.files.map(async (file) => {
			const content = await readFile(await packagePath(id, file), 'utf8');
			return { file, title: content.match(/^# (.+)$/m)?.[1] ?? file };
		}),
	);
	return {
		id: manifest.id,
		title: manifest.title,
		description: manifest.description,
		scope: manifest.scope,
		index: manifest.index,
		attribution: manifest.attribution,
		entries,
	};
}
