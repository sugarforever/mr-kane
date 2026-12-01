type DocumentEntry = { file: string; title: string };
export type KnowledgeNode =
	| { kind: 'document'; file: string; title: string }
	| { kind: 'folder'; path: string; title: string; children: KnowledgeNode[] };

export function knowledgeTree(entries: DocumentEntry[]): KnowledgeNode[] {
	const tree: KnowledgeNode[] = [];
	const folders = new Map<string, Extract<KnowledgeNode, { kind: 'folder' }>>();
	const indexTitles = new Map(
		entries
			.filter((e) => e.file.endsWith('/index.md'))
			.map((e) => [e.file.slice(0, -'/index.md'.length), e.title]),
	);
	for (const entry of entries) {
		let children = tree;
		let path = '';
		for (const name of entry.file.split('/').slice(0, -1)) {
			path += path ? `/${name}` : name;
			let folder = folders.get(path);
			if (!folder) {
				const label = name.replace(/[-_]/g, ' ');
				folder = {
					kind: 'folder',
					path,
					title:
						indexTitles.get(path) ??
						label.charAt(0).toUpperCase() + label.slice(1),
					children: [],
				};
				folders.set(path, folder);
				children.push(folder);
			}
			children = folder.children;
		}
		children.push({
			kind: 'document',
			file: entry.file,
			title:
				indexTitles.has(path) && entry.file === `${path}/index.md`
					? 'Overview'
					: entry.title,
		});
	}
	return tree;
}
