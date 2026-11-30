export type KnowledgeBundle = {
	id: string;
	title: string;
	description: string;
	scope: string;
	kind: 'textbook' | 'study-guide';
};
