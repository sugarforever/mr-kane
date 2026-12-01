<script lang="ts">
	import Brand from '$lib/Brand.svelte';
	import { ArrowLeft, ArrowUpRight, BookOpen } from '@lucide/svelte';
	import { goto, invalidateAll } from '$app/navigation';
	import { page } from '$app/state';
	import { Button } from '$lib/components/ui/button/index.js';
	import MathCoursePlans from '$lib/components/MathCoursePlans.svelte';
	import type { MathPlanEntry } from '$lib/server/math/study';
	let { data } = $props();
	let busy = $state(false),
		notice = $state('');
	const selected = $derived(
		data.plans.find(
			(entry: MathPlanEntry) =>
				entry.ownerSessionId === page.url.searchParams.get('owner') &&
				entry.plan.id === page.url.searchParams.get('plan'),
		),
	);
	const nextLesson = $derived(
		selected?.plan.lessons.find(
			(l) => l.status === 'in-progress' || l.status === 'paused',
		) ?? selected?.plan.lessons.find((l) => l.status === 'planned'),
	);
	const detailRequested = $derived(page.url.searchParams.has('plan'));
	async function post(path: string, body: unknown) {
		const response = await fetch(path, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
		});
		const result = await response.json();
		if (!response.ok) throw Error(result.message ?? 'Please try again.');
		return result;
	}
	async function openLesson(entry: MathPlanEntry, courseId: string) {
		if (busy) return;
		busy = true;
		notice = '';
		try {
			const session = await post('/api/math/plans/lesson', {
				ownerSessionId: entry.ownerSessionId,
				planId: entry.plan.id,
				courseId,
			});
			await goto(`/math?session=${session.id}`);
		} catch (e) {
			notice = (e as Error).message;
		} finally {
			busy = false;
		}
	}
	async function planWithCoach(owner = data.planningSessionId) {
		if (busy) return;
		busy = true;
		notice = '';
		try {
			const id = owner ?? (await post('/api/math/sessions', {})).id;
			await goto(`/math?session=${id}&planning=1`);
		} catch (e) {
			notice = (e as Error).message;
		} finally {
			busy = false;
		}
	}
	async function retry() {
		busy = true;
		try {
			await invalidateAll();
		} finally {
			busy = false;
		}
	}
</script>

<svelte:head><title>Learning plans · Math · Mr. Kane</title></svelte:head>
<div class="plans-shell">
	<aside class="plans-sidebar">
		<Brand companion="Your learning companion" />
		<Button variant="ghost" href="/"
			><ArrowLeft class="size-4" /> Learning space</Button
		>
		<p class="sidebar-label">YOUR MATH SPACE</p>
		<Button variant="ghost" href="/math"
			><BookOpen class="size-4" /> Conversations</Button
		>
		<a class="active-nav" href="/math/plans"
			><BookOpen class="size-4" /> Learning plans</a
		>
		<div class="sidebar-note">A little curiosity,<br />every day.</div>
	</aside>
	<div class="plans-main">
		<div class="mobile-brand"><Brand companion="Your math space" /></div>
		<main aria-busy={busy}>
			<nav aria-label="Math navigation">
				<Button variant="ghost" href={selected ? '/math/plans' : '/math'}
					><ArrowLeft class="size-4" />{selected
						? 'All learning plans'
						: 'Math conversations'}</Button
				>
			</nav>
			<header>
				<div>
					<p class="eyebrow">MATH / LEARNING PLANS</p>
					<h1>{selected?.plan.title ?? 'Learning plans'}</h1>
				</div>
				<Button
					variant="outline"
					disabled={busy || !!data.failure}
					onclick={() => planWithCoach()}>Create with coach</Button
				>
			</header>
			{#if busy}<p role="status">Opening your learning space…</p>{/if}
			{#if notice}<p role="alert">{notice}</p>{/if}
			{#if data.failure}<p role="alert">{data.failure}</p>
				<Button disabled={busy} onclick={retry}>Retry</Button>
			{:else if detailRequested && !selected}<h2>Plan not found</h2>
				<p>
					This saved plan is unavailable. Return to the list or its original
					conversation.
				</p>
				<Button href="/math/plans">All learning plans</Button>
			{:else if selected}
				<p class="plan-origin">
					Your lesson conversations keep your work and progress together.
					<a href={`/math?session=${selected.ownerSessionId}`}
						>View planning conversation <ArrowUpRight class="size-3" /></a
					>
				</p>
				<section class="next-step" aria-label="Next learning step">
					<div>
						<span class="eyebrow">PICK UP WHERE YOU LEFT OFF</span>
						<h2>{nextLesson?.title ?? 'Keep your learning moving'}</h2>
						<p>
							{nextLesson?.report?.nextStep ??
								selected.plan.lessons.at(-1)?.report?.nextStep ??
								'Review completed lessons and arrange delayed practice.'}
						</p>
					</div>
					{#if nextLesson}<Button
							disabled={busy}
							onclick={() => openLesson(selected, nextLesson.courseId)}
							>Continue learning <ArrowUpRight class="size-4" /></Button
						>{/if}
				</section>
				<MathCoursePlans
					spacious
					showPlanning={false}
					plans={[selected.plan]}
					disabled={busy}
					onStudy={() => planWithCoach(selected.ownerSessionId)}
					onLesson={(_planId, courseId) => openLesson(selected, courseId)}
				/>
			{:else if !data.plans.length}<section class="empty">
					<h2>Your next step starts here</h2>
					<p>
						Create a personalized plan with your coach. Saved plans appear here
						immediately, with a conversation for each lesson.
					</p>
					<p>
						If a plan exists only in an older conversation, open it and use
						“Organize plan and sync progress” to save it with its original
						evidence.
					</p>
					<Button disabled={busy} onclick={() => planWithCoach()}
						>Make a study plan</Button
					>
				</section>
			{:else}<section class="plans" aria-label="Saved learning plans">
					{#each data.plans as entry}<a
							class="plan"
							href={`/math/plans?owner=${entry.ownerSessionId}&plan=${encodeURIComponent(entry.plan.id)}`}
							><h2>{entry.plan.title}</h2>
							<p>
								{entry.plan.lessons.filter((l) => l.status === 'completed')
									.length} /
								{entry.plan.lessons.length} lessons completed
							</p>
							<progress
								max={entry.plan.lessons.length}
								value={entry.plan.lessons.filter(
									(l) => l.status === 'completed',
								).length}
								aria-label={`${entry.plan.title} completion`}
							></progress>
							<p>
								Next: {entry.plan.lessons.find(
									(l) => l.status === 'in-progress' || l.status === 'paused',
								)?.title ??
									entry.plan.lessons.find((l) => l.status === 'planned')
										?.title ??
									'Review completed lessons'}
							</p>
							<small>{entry.ownerTitle} · revision {entry.plan.revision}</small
							></a
						>{/each}
				</section>{/if}
		</main>
	</div>
</div>

<style>
	main {
		max-width: 64rem;
		margin: auto;
		padding: clamp(1rem, 4vw, 3rem);
		color: var(--foreground);
		overflow-wrap: anywhere;
	}
	header {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		flex-wrap: wrap;
		margin-block: 2rem;
		align-items: center;
	}
	h1 {
		font-size: clamp(1.6rem, 3vw, 2.1rem);
		line-height: 1.25;
		letter-spacing: -0.03em;
		text-wrap: pretty;
		font-weight: 600;
	}
	h2 {
		font-size: 1.2rem;
		font-weight: 600;
	}
	p {
		margin-block: 0.8rem;
		line-height: 1.7;
	}
	.eyebrow,
	small {
		color: var(--muted-foreground);
	}
	.eyebrow {
		font-size: 0.75rem;
		letter-spacing: 0.1em;
	}
	.plans {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
		gap: 1rem;
	}
	.plan,
	.empty {
		border: 1px solid var(--separator);
		border-radius: 1rem;
		padding: 1.5rem;
		background: var(--card);
	}
	.plan:hover {
		border-color: var(--primary);
	}
	progress {
		width: 100%;
		accent-color: var(--primary);
	}
	a {
		text-underline-offset: 0.2em;
	}
	.plans-shell {
		display: grid;
		grid-template-columns: 248px minmax(0, 1fr);
		min-height: 100dvh;
	}
	.plans-sidebar {
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 28px 20px;
		background: var(--math-sidebar);
		border-right: 1px solid var(--separator);
		position: sticky;
		top: 0;
		height: 100dvh;
	}
	.plans-sidebar :global([data-slot='button']) {
		justify-content: flex-start;
		font-size: 12px;
	}
	.sidebar-label {
		font-size: 10px;
		letter-spacing: 1.8px;
		color: var(--muted-foreground);
		margin-top: 24px;
	}
	.active-nav {
		display: flex;
		gap: 10px;
		align-items: center;
		padding: 12px;
		font-size: 12px;
		font-weight: 600;
		background: var(--card);
		border-left: 3px solid var(--brand-accent);
		border-radius: 0 8px 8px 0;
	}
	.sidebar-note {
		margin-top: auto;
		padding: 24px 8px 0;
		border-top: 1px solid var(--separator);
		color: var(--muted-foreground);
		font-size: 14px;
		line-height: 1.7;
	}
	.plans-main {
		min-width: 0;
	}
	.mobile-brand {
		display: none;
	}
	nav {
		display: flex;
		justify-content: flex-start;
	}
	nav :global([data-slot='button']) {
		font-size: 12px;
		color: var(--muted-foreground);
	}
	header > div {
		flex: 1;
		min-width: min(100%, 300px);
	}
	header :global([data-slot='button']) {
		border-color: var(--separator);
		font-size: 12px;
	}
	.eyebrow {
		font-size: 10px;
		letter-spacing: 1.8px;
		font-weight: 600;
	}
	.plan-origin {
		font-size: 12px;
		color: var(--muted-foreground);
		margin-bottom: 26px;
	}
	.plan-origin a {
		display: flex;
		align-items: center;
		gap: 5px;
		width: fit-content;
		margin-top: 6px;
		text-decoration: underline;
	}
	.next-step {
		padding: 26px;
		background: var(--muted);
		border: 1px solid var(--separator);
		border-radius: 16px;
		margin: 24px 0 36px;
	}
	.next-step h2 {
		margin: 10px 0;
		font-size: 20px;
		line-height: 1.4;
		text-wrap: pretty;
	}
	.next-step p {
		font-size: 13px;
		color: var(--muted-foreground);
		margin-bottom: 20px;
	}
	.plan {
		transition: border-color 180ms;
	}
	.plan p {
		font-size: 13px;
	}
	.plan small {
		font-size: 11px;
	}
	@media (max-width: 1100px) {
		.plans-shell {
			grid-template-columns: 220px minmax(0, 1fr);
		}
	}
	@media (max-width: 700px) {
		.plans-shell {
			display: block;
		}
		.plans-sidebar {
			display: none;
		}
		.mobile-brand {
			display: block;
			padding: 12px 18px;
			border-bottom: 1px solid var(--separator);
		}
		.mobile-brand :global(.kane-brand) {
			margin: 0;
			gap: 8px;
		}
		.mobile-brand :global(.kane-brand > svg) {
			width: 30px;
			height: 34px;
		}
		.mobile-brand :global(.wordmark) {
			font-size: 21px;
		}
		.mobile-brand :global(small) {
			display: none;
		}
		header {
			margin-block: 18px;
		}
		.next-step {
			padding: 20px;
		}
	}
</style>
