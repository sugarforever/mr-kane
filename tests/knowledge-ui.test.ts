import { expect, it } from 'vitest';
import { render } from 'svelte/server';
import KnowledgeBundlePicker from '../src/lib/components/KnowledgeBundlePicker.svelte';

it('shows selectable study packages with truthful coverage and a learning goal', () => {
	const { body } = render(KnowledgeBundlePicker, {
		props: {
			bundles: [
				{
					id: 'irmo-number-theory',
					title: 'IrMO Number Theory',
					description: 'Practise integer proofs.',
					scope: 'Study guide and external references.',
					kind: 'study-guide',
				},
			],
			onStudy: () => {},
			disabled: false,
		},
	});
	expect(body).toContain('IrMO Number Theory');
	expect(body).toContain('Study guide and external references.');
	expect(body).toContain('Learning goal');
	expect(body).toContain('Study this bundle');
});
