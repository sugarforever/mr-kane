import { readFile, readdir, realpath } from 'node:fs/promises';
import { resolve, join, sep } from 'node:path';
import { z } from 'zod';
import { knowledgeHeadings, lessonNoteSections } from '$lib/knowledge-markdown';
import type { KnowledgeBundle } from '$lib/knowledge';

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
	studyNotes: z.array(relativeFile).default([]),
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
	const notes = new Set(manifest.studyNotes);
	if (
		notes.size !== manifest.studyNotes.length ||
		[...notes].some(
			(file) => file === manifest.index || !manifest.files.includes(file),
		)
	)
		throw new Error('Invalid study notes in knowledge package.');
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
		studyNotes: manifest.studyNotes,
		entries,
	};
}

export async function readLessonNotes(
	id: string,
	sourceFile: string,
	studyNotes: string[],
) {
	return (
		await Promise.all(
			studyNotes.map(async (file) => {
				if (file === sourceFile) return [];
				const content = await readFile(await packagePath(id, file), 'utf8');
				return lessonNoteSections(content, file, sourceFile);
			}),
		)
	).flat();
}
