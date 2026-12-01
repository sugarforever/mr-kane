<script lang="ts">
	import { BookOpen, ArrowUpRight, X } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import type { KnowledgeBundle } from '$lib/knowledge';
	let {
		bundles,
		disabled = false,
		onClose,
	}: {
		bundles: KnowledgeBundle[];
		disabled?: boolean;
		onClose?: () => void;
	} = $props();
</script>

<section class="bundle-picker" aria-label="Study bundles">
	<div class="bundle-intro">
		<div>
			<span class="eyebrow">YOUR NEXT DISCOVERY</span>
			<h2>What would you like to study?</h2>
			<p>
				Choose your material. We’ll find a starting point together and build on
				what you know.
			</p>
		</div>
		{#if onClose}<Button
				variant="ghost"
				size="icon"
				aria-label="Close study bundles"
				onclick={onClose}><X class="size-5" /></Button
			>{/if}
	</div>
	<div class="bundle-grid">
		{#each bundles as bundle, index (bundle.id)}
			<article class="bundle-card">
				<div class="bundle-number">
					<BookOpen class="size-5" /><span>0{index + 1}</span>
				</div>
				<span class="bundle-kind"
					>{bundle.kind === 'textbook'
						? 'TEXTBOOK'
						: bundle.kind === 'problem-set'
							? 'PAST PAPERS'
							: 'TOPIC GUIDE'}</span
				>
				<h3>{bundle.title}</h3>
				<p>{bundle.description}</p>
				<small>{bundle.scope}</small>
				<Button
					variant="outline"
					{disabled}
					href={`/classroom/${bundle.id}`}
					aria-label={`Open bundle: ${bundle.title}`}
					>Open bundle <ArrowUpRight class="size-4" /></Button
				>
			</article>
		{/each}
	</div>
	<p class="bundle-footnote">
		A conversation, at your pace. Ask questions, try an example, or skip what
		you already know.
	</p>
</section>

<style>
	.bundle-picker {
		padding: clamp(1.25rem, 4vw, 3rem);
		width: 100%;
		max-width: 64rem;
		margin: 0 auto;
		overflow-y: auto;
		min-height: 0;
	}
	.bundle-intro {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		justify-content: space-between;
		margin-bottom: 1.75rem;
	}
	.eyebrow {
		font-size: 0.67rem;
		font-weight: 700;
		letter-spacing: 0.15em;
		color: var(--math-muted-foreground);
	}
	h2 {
		font-size: clamp(1.65rem, 3vw, 2.4rem);
		font-weight: 650;
		line-height: 1.15;
		letter-spacing: -0.045em;
		margin: 0.65rem 0;
	}
	.bundle-intro p,
	.bundle-footnote {
		color: var(--math-description);
		font-size: 0.9rem;
		line-height: 1.6;
		max-width: 36rem;
	}
	.bundle-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
		margin-top: 1.75rem;
	}
	.bundle-card {
		border: 1px solid var(--border);
		border-radius: 0.9rem;
		padding: 1.3rem;
		display: flex;
		flex-direction: column;
		gap: 0.8rem;
		background: var(--card);
	}
	.bundle-number {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 1rem;
		color: var(--math-muted-foreground);
	}
	.bundle-number span {
		font-size: 0.75rem;
		font-variant-numeric: tabular-nums;
	}
	.bundle-kind {
		font-size: 0.61rem;
		font-weight: 650;
		letter-spacing: 0.12em;
		color: var(--math-muted-foreground);
	}
	h3 {
		font-size: 1.3rem;
		font-weight: 650;
		line-height: 1.2;
		letter-spacing: -0.03em;
	}
	.bundle-card p {
		font-size: 0.87rem;
		line-height: 1.6;
	}
	.bundle-card small {
		font-size: 0.75rem;
		line-height: 1.6;
		color: var(--math-muted-foreground);
		margin-bottom: 1rem;
		flex: 1;
	}
	.bundle-footnote {
		margin-top: 1.5rem;
		font-size: 0.8rem;
	}
	@media (max-width: 1050px) {
		.bundle-grid {
			grid-template-columns: 1fr;
		}
		.bundle-card {
			gap: 0.6rem;
		}
		.bundle-number {
			margin-bottom: 0.25rem;
		}
	}
</style>
