import { readFile } from 'node:fs/promises';
import { error } from '@sveltejs/kit';
import { recordingAccess } from '$lib/server/recording-http';
import {
	knowledgeAssetPath,
	readKnowledgeDocument,
} from '$lib/server/math/knowledge';
export async function GET({ request, url, params }) {
	recordingAccess(request, url);
	try {
		if (params.path.endsWith('.md')) {
			const doc = await readKnowledgeDocument(params.id, params.path);
			return new Response(doc.content, {
				headers: {
					'Content-Type': 'text/markdown; charset=utf-8',
					'Content-Disposition': `attachment; filename="${params.path.split('/').pop()}"`,
					'Cache-Control': 'private, max-age=86400',
					'X-Content-Type-Options': 'nosniff',
				},
			});
		}
		const path = await knowledgeAssetPath(params.id, params.path);
		return new Response(new Uint8Array(await readFile(path)), {
			headers: {
				'Content-Type': 'image/png',
				'Cache-Control': 'private, max-age=86400',
				'X-Content-Type-Options': 'nosniff',
			},
		});
	} catch {
		error(404, 'Image not found.');
	}
}
