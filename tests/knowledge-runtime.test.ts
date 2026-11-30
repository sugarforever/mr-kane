import { afterEach, expect, it, vi } from 'vitest';
import { createServer, type Server } from 'node:http';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import {
	saveConnection,
	selectConnection,
} from '../src/lib/server/providers-store';
import {
	createMathSession,
	runMathTurn,
	getMathSession,
} from '../src/lib/server/math/study';
let server: Server | undefined;
let dir = '';
afterEach(async () => {
	server?.closeAllConnections();
	if (server) await new Promise<void>((r) => server!.close(() => r()));
	server = undefined;
	vi.unstubAllEnvs();
	if (dir) rmSync(dir, { recursive: true, force: true });
});
it('runs bundle teaching and source retrieval through the real durable runtime and replays once', async () => {
	dir = mkdtempSync(join(tmpdir(), 'knowledge-runtime-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
	vi.stubEnv('PI_API_KEY', '');
	let calls = 0;
	const requests: any[] = [];
	server = createServer(async (req, res) => {
		let body = '';
		for await (const chunk of req) body += chunk;
		const input = JSON.parse(body);
		requests.push(input);
		calls++;
		const delta =
			calls === 1
				? {
						role: 'assistant',
						tool_calls: [
							{
								index: 0,
								id: 'bundle-read',
								type: 'function',
								function: {
									name: 'knowledge_read',
									arguments: JSON.stringify({
										file: 'chapters/05-using-the-integers.md',
										startLine: 1,
										lineCount: 25,
									}),
								},
							},
						],
					}
				: {
						role: 'assistant',
						content:
							'A remainder is what is left after making equal groups. What remains when you divide 17 by 5?',
					};
		const chunk = (delta: unknown, finish_reason: string | null) =>
			JSON.stringify({
				id: 'bundle-fixture',
				object: 'chat.completion.chunk',
				created: 1,
				model: 'fixture',
				choices: [{ index: 0, delta, finish_reason }],
			});
		res.writeHead(200, { 'Content-Type': 'text/event-stream' });
		res.end(
			`data: ${chunk(delta, null)}\n\ndata: ${chunk({}, calls === 1 ? 'tool_calls' : 'stop')}\n\ndata: [DONE]\n\n`,
		);
	});
	await new Promise<void>((r) => server!.listen(0, '127.0.0.1', r));
	const connection = saveConnection(
		{
			name: 'Bundle fixture',
			service: 'custom',
			authMode: 'api_key',
			baseUrl: `http://127.0.0.1:${(server.address() as { port: number }).port}/v1`,
			modelId: 'fixture',
			models: ['fixture'],
			protocol: 'openai-completions',
		},
		'fixture-key',
	);
	selectConnection(connection.id);
	const session = await createMathSession({ knowledgeBundleId: 'aops-v1' });
	const request = randomUUID();
	await runMathTurn(session.id, request, 'Teach me remainders');
	await runMathTurn(session.id, request, 'Teach me remainders');
	expect(calls).toBe(2);
	const system = requests[0].messages
		.filter((m: any) => m.role === 'system')
		.map((m: any) => m.content)
		.join('\n');
	expect(system).toContain('# Adaptive knowledge tutor');
	expect(system).toContain('aops-v1');
	expect(requests[0].tools.map((t: any) => t.function.name)).toContain(
		'knowledge_read',
	);
	expect(requests[0].tools.map((t: any) => t.function.name)).not.toContain(
		'aops_read',
	);
	expect(
		requests[1].messages.find((m: any) => m.role === 'tool').content,
	).toContain('integers');
	expect((await getMathSession(session.id)).messages[1].content).toContain(
		'17 by 5',
	);
});
