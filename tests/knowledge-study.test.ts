import { afterEach, expect, it, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { randomUUID } from 'node:crypto';
import {
	createMathSession,
	getMathSession,
	listMathSessions,
	runMathTurn,
} from '../src/lib/server/math/study';
import { createKnowledgeAgent } from '../src/lib/server/math/knowledge-agent';
import { POST } from '../src/routes/api/math/sessions/+server';
let dir = '';
afterEach(() => {
	vi.unstubAllEnvs();
	if (dir) rmSync(dir, { recursive: true, force: true });
});
function setup() {
	dir = mkdtempSync(join(tmpdir(), 'kane-bundles-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
}
it('retains the selected bundle through reload, failed turns and replay', async () => {
	setup();
	const session = await createMathSession({ knowledgeBundleId: 'aops-v1' });
	expect((await getMathSession(session.id)).knowledgeBundleId).toBe('aops-v1');
	expect((await listMathSessions())[0].knowledgeBundleId).toBe('aops-v1');
	const request = randomUUID();
	await expect(
		runMathTurn(session.id, request, 'Begin', async () => {
			throw new Error('offline');
		}),
	).rejects.toThrow('offline');
	let calls = 0;
	const generate = async (
		_operation: string,
		data: any,
		_schema: any,
		_request: string,
		options: any,
	) => {
		calls++;
		expect(data.knowledgeBundleId).toBe('aops-v1');
		const tools = options.agent.createTools({
			requestId: request,
			connection: {
				service: 'custom',
				modelId: 'local',
				models: ['local'],
				authMode: 'none',
				protocol: 'openai-completions',
				baseUrl: 'http://localhost',
			},
		});
		expect(tools.some((t: any) => t.name === 'knowledge_read')).toBe(true);
		expect(tools.some((t: any) => t.name === 'aops_read')).toBe(false);
		return 'Let us begin with divisibility.';
	};
	await runMathTurn(session.id, request, 'Begin', generate);
	await runMathTurn(session.id, request, 'Begin', generate);
	expect(calls).toBe(1);
	expect((await getMathSession(session.id)).messages).toHaveLength(2);
	const other = await createMathSession({ knowledgeBundleId: 'aops-v2' });
	expect(other.id).not.toBe(session.id);
	expect((await getMathSession(session.id)).knowledgeBundleId).toBe('aops-v1');
});
it('rejects invalid package selection before creating sessions and preserves legacy creation', async () => {
	setup();
	await expect(
		createMathSession({ knowledgeBundleId: 'missing' }),
	).rejects.toThrow();
	expect(await listMathSessions()).toEqual([]);
	expect((await createMathSession()).knowledgeBundleId).toBeUndefined();
});
it('uses the adaptive skill and restricts retrieval to the selected package', async () => {
	const agent = createKnowledgeAgent('aops-v1', false);
	const prompt = await agent.loadPrompt();
	expect(prompt).toContain('# Adaptive knowledge tutor');
	expect(prompt).toContain('aops-v1');
	const tool = agent
		.createTools({} as any)
		.find((t) => t.name === 'knowledge_read')!;
	const read = await tool.execute(
		{ file: 'chapters/05-using-the-integers.md', startLine: 1, lineCount: 25 },
		{} as any,
		{} as any,
	);
	expect(JSON.stringify(read)).toContain('integers');
	await expect(
		tool.execute(
			{ file: 'chapters/23-number-theory.md' },
			{} as any,
			{} as any,
		),
	).rejects.toThrow();
});
it('accepts valid bundle IDs through the session endpoint and returns actionable validation errors', async () => {
	setup();
	const url = new URL('http://localhost/api/math/sessions');
	const call = (body: unknown) =>
		POST({
			url,
			request: new Request(url, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json', origin: url.origin },
				body: JSON.stringify(body),
			}),
		} as any);
	const response = await call({
		knowledgeBundleId: 'irmo-number-theory',
		goal: 'Understand remainders',
	});
	expect(response.status).toBe(201);
	const created = await response.json();
	expect(created.knowledgeBundleId).toBe('irmo-number-theory');
	expect((await getMathSession(created.id)).learner.goal).toBe(
		'Understand remainders',
	);
	await expect(call({ knowledgeBundleId: 'missing' })).rejects.toMatchObject({
		status: 400,
	});
	await expect(call({ knowledgeBundleId: 123 })).rejects.toMatchObject({
		status: 400,
	});
});

it('keeps bundle chats out of the general planning entry point', async () => {
	setup();
	const { mathPlanWorkspace } = await import('../src/lib/server/math/study');
	await createMathSession({ knowledgeBundleId: 'aops-v1' });
	expect((await mathPlanWorkspace()).planningSessionId).toBeNull();
	const general = await createMathSession();
	await createMathSession({ knowledgeBundleId: 'aops-v2' });
	expect((await mathPlanWorkspace()).planningSessionId).toBe(general.id);
});
