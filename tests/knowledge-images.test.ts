import { expect, it } from 'vitest';
import { renderMathMarkdown } from '../src/lib/math-markdown';
import { GET } from '../src/routes/api/math/knowledge/[id]/[...path]/+server';
it('renders protected package diagrams while rejecting remote images', () => {
	expect(
		renderMathMarkdown(
			'![diagram](/api/math/knowledge/aops-v1/assets/pdf-page-056.png)',
		),
	).toContain('<img src="/api/math/knowledge/aops-v1/assets/pdf-page-056.png"');
	expect(
		renderMathMarkdown('![remote](https://example.test/track.png)'),
	).not.toContain('<img');
});
it('serves only valid package images and enforces origin checks', async () => {
	const url = new URL(
		'http://localhost/api/math/knowledge/aops-v1/assets/pdf-page-056.png',
	);
	const call = (
		id: string,
		path: string,
		headers: Record<string, string> = {},
	) =>
		GET({
			url,
			request: new Request(url, { headers }),
			params: { id, path },
		} as any);
	const response = await call('aops-v1', 'assets/pdf-page-056.png');
	expect(response.headers.get('Content-Type')).toBe('image/png');
	expect(
		Buffer.from(await response.arrayBuffer())
			.subarray(1, 4)
			.toString(),
	).toBe('PNG');
	await expect(call('aops-v1', '../../package.json')).rejects.toMatchObject({
		status: 404,
	});
	await expect(
		call('missing', 'assets/pdf-page-056.png'),
	).rejects.toMatchObject({ status: 404 });
	await expect(
		call('aops-v1', 'assets/pdf-page-056.png', {
			origin: 'https://elsewhere.test',
		}),
	).rejects.toMatchObject({ status: 403 });
});
