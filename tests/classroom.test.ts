import { afterEach, expect, it, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createMathSession } from '../src/lib/server/math/study';
import { load as classroom } from '../src/routes/classroom/+page.server';
import { load as math } from '../src/routes/math/+page.server';
let dir = '';
afterEach(() => {
	vi.unstubAllEnvs();
	if (dir) rmSync(dir, { recursive: true, force: true });
});
function setup() {
	dir = mkdtempSync(join(tmpdir(), 'classroom-'));
	vi.stubEnv('MR_KANE_DATA_DIR', dir);
}
it('opens classroom at the bundle picker and lists only bundle conversations', async () => {
	setup();
	await createMathSession();
	const bundle = await createMathSession({ knowledgeBundleId: 'aops-v1' });
	const data = await classroom({
		url: new URL('http://localhost/classroom'),
	} as any);
	expect(data.session).toBeNull();
	expect(data.irmo).toBeNull();
	expect(data.bundles).toHaveLength(3);
	expect(data.sessions.map((s) => s.id)).toEqual([bundle.id]);
	const resumed = await classroom({
		url: new URL(`http://localhost/classroom?session=${bundle.id}`),
	} as any);
	expect(resumed.session?.knowledgeBundleId).toBe('aops-v1');
});
it('keeps general math separate and redirects old bundle links to classroom', async () => {
	setup();
	const general = await createMathSession();
	const bundle = await createMathSession({ knowledgeBundleId: 'aops-v2' });
	const data = await math({ url: new URL('http://localhost/math') } as any);
	expect(data.session?.id).toBe(general.id);
	expect(data.bundles).toEqual([]);
	expect(data.irmo).not.toBeNull();
	expect(data.sessions.map((s) => s.id)).toEqual([general.id]);
	await expect(
		math({ url: new URL(`http://localhost/math?session=${bundle.id}`) } as any),
	).rejects.toMatchObject({
		status: 307,
		location: `/classroom?session=${bundle.id}`,
	});
	await expect(
		classroom({
			url: new URL(`http://localhost/classroom?session=${general.id}`),
		} as any),
	).rejects.toMatchObject({
		status: 307,
		location: `/math?session=${general.id}`,
	});
});
