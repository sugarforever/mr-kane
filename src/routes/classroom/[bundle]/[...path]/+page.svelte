<script lang="ts">
	import { enhance, type SubmitFunction } from '$app/forms';
	import { afterNavigate, replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import { tick, untrack } from 'svelte';
	import type { MathSession } from '$lib/math';
	import Brand from '$lib/Brand.svelte';
	import ReaderCoach from '$lib/components/ReaderCoach.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import {
		BookOpen,
		NotebookText,
		MessageCircle,
		ArrowLeft,
		ChevronLeft,
		ChevronRight,
		X,
	} from '@lucide/svelte';
	import { knowledgeTree, type KnowledgeNode } from '$lib/knowledge-tree';
	import { renderKnowledgeMarkdown } from '$lib/knowledge-markdown';
	import { classroomDocumentUrl } from '$lib/knowledge';
	import 'katex/dist/katex.min.css';
	let { data, form = null } = $props();
	let coachSession = $state(untrack(() => form?.session ?? data.coachSession));
	let coachDraft = $state(untrack(() => form?.prompt ?? ''));
	let coachOpen = $state(
		untrack(
			() => !!form?.session || (!!coachSession && !data.lessonNotes.length),
		),
	);
	let coachDraftFile = untrack(() =>
		form?.prompt ? data.document.file : null,
	);
	let openingCoach = $state(false);
	let coachNotice = $state('');
	let currentBundle = untrack(() => data.contents.id);
	let opener: HTMLElement | null = null;
	const sessionId = $derived(
		coachSession?.knowledgeBundleId === data.contents.id
			? coachSession.id
			: data.sessionId,
	);

	$effect(() => {
		const incoming = data.coachSession;
		const bundle = data.contents.id;
		untrack(() => {
			if (
				bundle !== currentBundle ||
				(incoming && incoming.id !== coachSession?.id)
			) {
				currentBundle = bundle;
				coachSession = incoming;
				coachOpen = !!incoming && !data.lessonNotes.length;
				coachDraft = '';
				coachDraftFile = null;
				coachNotice = '';
				opener = null;
			}
		});
	});

	const openCoach: SubmitFunction<{
		session: MathSession;
		prompt: string | null;
	}> = ({ cancel, submitter }) => {
		if (openingCoach) {
			cancel();
			return;
		}
		const file = data.document.file;
		if (coachSession && coachDraftFile === file) {
			cancel();
			opener = submitter;
			coachOpen = true;
			void tick().then(focusCoach);
			return;
		}
		const path = location.pathname;
		const previousSessionId = sessionId;
		openingCoach = true;
		coachNotice = '';
		return async ({ result }) => {
			openingCoach = false;
			if (location.pathname !== path || sessionId !== previousSessionId) return;
			if (result.type !== 'success' || !result.data) {
				coachNotice =
					result.type === 'error'
						? result.error.message
						: 'The classroom coach could not open. Please try again.';
				return;
			}
			opener = submitter;
			if (coachSession?.id !== result.data.session.id)
				coachSession = result.data.session;
			coachDraft = result.data.prompt ?? '';
			coachDraftFile = file;
			coachOpen = true;
			const url = new URL(location.href);
			url.searchParams.set('session', result.data.session.id);
			await replaceState(url, page.state);
			await tick();
			focusCoach();
		};
	};

	function focusCoach() {
		const input = document.querySelector<HTMLTextAreaElement>(
			'#reader-coach-message',
		);
		const target =
			input && !input.disabled
				? input
				: document.getElementById('reader-coach-title');
		target?.focus({ preventScroll: true });
	}

	async function closeCoach() {
		coachOpen = false;
		await tick();
		if (opener?.isConnected) opener.focus({ preventScroll: true });
	}
	const entries = $derived(data.contents.entries);
	const noteFiles = $derived(new Set(data.contents.studyNotes));
	const sourceEntries = $derived(
		entries.filter((entry) => !noteFiles.has(entry.file)),
	);
	const tree = $derived(knowledgeTree(entries));
	const currentIndex = $derived(
		sourceEntries.findIndex((entry) => entry.file === data.document.file),
	);
	const sections = $derived(
		data.document.headings.filter((h) => h.level === 3).length
			? data.document.headings.filter((h) => h.level === 3)
			: data.document.headings.filter((h) => h.level === 2),
	);
	const html = $derived(
		renderKnowledgeMarkdown(
			data.document.content,
			data.contents.id,
			data.document.file,
			entries.map((e) => e.file),
			sessionId,
		),
	);
	let activeAnchor = $state('');
	let mobileNotesOpen = $state(false);
	let notesPanel = $state<HTMLElement>();
	let explicitScrollPosition: number | undefined;
	const scopedHeadings = $derived.by(() => {
		const linked = new Set(
			data.lessonNotes.flatMap((note) => note.sourceAnchors),
		);
		const depths = new Set(
			data.document.headings
				.filter(({ id }) => linked.has(id))
				.map(({ level }) => level),
		);
		return data.document.headings.filter(({ level }) => depths.has(level));
	});
	const selectedAnchor = $derived(
		scopedHeadings.some(({ id }) => id === activeAnchor)
			? activeAnchor
			: (scopedHeadings[0]?.id ?? ''),
	);
	const lessonNotes = $derived(
		data.lessonNotes.filter(
			(note) =>
				note.sourceAnchors.includes('') ||
				note.sourceAnchors.includes(selectedAnchor),
		),
	);
	function followReading() {
		if (!scopedHeadings.length || explicitScrollPosition === window.scrollY)
			return;
		explicitScrollPosition = undefined;
		const atEnd =
			window.scrollY > 0 &&
			window.scrollY + window.innerHeight >=
				document.documentElement.scrollHeight - 2;
		const threshold = atEnd ? window.innerHeight : 160;
		let anchor = scopedHeadings[0].id;
		for (const { id } of scopedHeadings) {
			const heading = document.getElementById(id);
			if (heading && heading.getBoundingClientRect().top < threshold)
				anchor = id;
		}
		activeAnchor = anchor;
	}
	$effect(() => {
		if (lessonNotes.length && notesPanel) notesPanel.scrollTop = 0;
	});

	async function toggleMobileNotes(open: boolean) {
		mobileNotesOpen = open;
		await tick();
		document
			.getElementById(open ? 'lesson-notes-heading' : 'mobile-notes-toggle')
			?.focus({ preventScroll: true });
	}
	function followAnchor() {
		const match = scopedHeadings.find(
			({ id }) =>
				location.hash === `#${id}` ||
				location.hash === `#${encodeURIComponent(id)}`,
		);
		explicitScrollPosition = undefined;
		if (match) {
			activeAnchor = match.id;
			explicitScrollPosition = window.scrollY;
		} else followReading();
	}
	afterNavigate(() => {
		void tick().then(followAnchor);
	});

	function documentUrl(file: string) {
		return classroomDocumentUrl(data.contents.id, file, sessionId);
	}
	function coachAction() {
		const session = sessionId
			? `&${new URLSearchParams({ session: sessionId })}`
			: '';
		return `?/chat${session}`;
	}
</script>

<svelte:window
	onscroll={followReading}
	onhashchange={followAnchor}
	onkeydown={(event) => {
		if (event.key === 'Escape' && mobileNotesOpen && !coachOpen)
			void toggleMobileNotes(false);
	}}
/>

{#snippet sectionLinks(file: string)}
	{#if file === data.document.file && sections.length}
		<ul class="section-links" aria-label="Sections in this document">
			{#each sections as section (section.id)}
				<li><a href={`#${section.id}`}>{section.title}</a></li>
			{/each}
		</ul>
	{/if}
{/snippet}

{#snippet contents(nodes: KnowledgeNode[])}
	<ul class="contents-list">
		{#each nodes as node (node.kind === 'folder' ? node.path : node.file)}
			<li>
				{#if node.kind === 'folder'}
					<details
						open={!node.path.includes('/') ||
							data.document.file.startsWith(node.path + '/')}
					>
						<summary class="folder-title">{node.title}</summary>
						{@render contents(node.children)}
					</details>
				{:else}
					<a
						href={documentUrl(node.file)}
						aria-current={node.file === data.document.file ? 'page' : undefined}
						class:selected={node.file === data.document.file}>{node.title}</a
					>
					{@render sectionLinks(node.file)}
				{/if}
			</li>
		{/each}
	</ul>
{/snippet}

<svelte:head
	><title>{data.document.title} · {data.contents.title} · Classroom</title><meta
		name="description"
		content={data.contents.description}
	/></svelte:head
>
<div class="reader-shell">
	<header class="reader-header">
		<Brand companion="Your classroom" />
		<Button variant="ghost" href="/classroom"
			><ArrowLeft class="size-4" />All bundles</Button
		>
	</header>
	<div class="reader-heading">
		<div>
			<span class="eyebrow">CLASSROOM / YOUR CHOSEN MATERIAL</span>
			<h1>{data.contents.title}</h1>
			<p>{data.contents.description}</p>
		</div>
		<nav class="reader-modes" aria-label="Study mode">
			<a
				class="active-mode"
				href={documentUrl(data.document.file)}
				aria-current="page"
			>
				{#if noteFiles.has(data.document.file)}
					<NotebookText class="size-4" />Read study notes
				{:else}
					<BookOpen class="size-4" />Read original
				{/if}
			</a>
			<form method="POST" action={coachAction()} use:enhance={openCoach}>
				<Button variant="ghost" type="submit"
					><MessageCircle class="size-4" />Chat with coach</Button
				>
			</form>
			{#if coachOpen && data.lessonNotes.length}
				<Button variant="ghost" onclick={() => (coachOpen = false)}>
					<NotebookText class="size-4" />Study notes
				</Button>
			{/if}
		</nav>
		{#if coachNotice}<p role="alert">{coachNotice}</p>{/if}
	</div>
	<div
		class="reading-layout"
		class:with-side-panel={coachOpen || data.lessonNotes.length > 0}
	>
		<aside class="contents-panel">
			<details open>
				<summary
					>Bundle contents <span>{entries.length} documents</span></summary
				>
				<nav aria-label="Bundle contents">
					{@render contents(tree)}
				</nav>
			</details>
		</aside>
		<main id="reading-content">
			<p class="source-note">{data.contents.scope}</p>
			<article class="source-prose" aria-label={data.document.title}>
				{@html html}
			</article>
			{#if currentIndex >= 0}
				<nav class="document-pagination" aria-label="Document navigation">
					{#if currentIndex > 0}<a
							href={documentUrl(sourceEntries[currentIndex - 1].file)}
							><ChevronLeft class="size-4" /><span
								><small>Previous</small>{sourceEntries[currentIndex - 1]
									.title}</span
							></a
						>{:else}<span></span>{/if}
					{#if currentIndex < sourceEntries.length - 1}<a
							class="next"
							href={documentUrl(sourceEntries[currentIndex + 1].file)}
							><span
								><small>Next</small>{sourceEntries[currentIndex + 1]
									.title}</span
							><ChevronRight class="size-4" /></a
						>{/if}
				</nav>
			{/if}
			<footer>{data.contents.attribution}</footer>
		</main>
		{#if data.lessonNotes.length && !coachOpen}
			<Button
				id="mobile-notes-toggle"
				class="mobile-notes-toggle"
				aria-controls="lesson-notes"
				aria-expanded={mobileNotesOpen}
				onclick={() => toggleMobileNotes(!mobileNotesOpen)}
				><NotebookText class="size-4" />Study notes</Button
			>
			<aside
				id="lesson-notes"
				class="lesson-notes"
				class:mobile-open={mobileNotesOpen}
				aria-label="Study notes"
				bind:this={notesPanel}
			>
				<div class="lesson-notes-heading">
					<h2 id="lesson-notes-heading" tabindex="-1">
						<NotebookText class="size-4" aria-hidden="true" />Study notes
					</h2>
					<Button
						size="icon"
						variant="ghost"
						class="mobile-notes-close"
						aria-label="Close study notes"
						onclick={() => toggleMobileNotes(false)}
						><X class="size-4" /></Button
					>
				</div>
				{#each lessonNotes as note (`${note.file}#${note.id}`)}
					<section>
						<h3>{note.title}</h3>
						<div class="source-prose note-prose">
							{@html renderKnowledgeMarkdown(
								note.content,
								data.contents.id,
								note.file,
								entries.map((entry) => entry.file),
								sessionId,
							)}
						</div>
						<a
							class="full-notes-link"
							href={`${documentUrl(note.file)}#${note.id}`}>Open full notes</a
						>
					</section>
				{:else}
					<p class="no-lesson-notes">No notes for this section.</p>
				{/each}
			</aside>
		{/if}
		{#if coachSession}
			<aside
				class="coach-panel"
				aria-label="Classroom coach"
				hidden={!coachOpen}
			>
				{#key coachSession.id}
					<ReaderCoach
						bind:session={
							() => coachSession!, (value) => (coachSession = value)
						}
						bind:draft={coachDraft}
						configured={data.aiConfigured}
						title={data.document.title}
						close={closeCoach}
					/>
				{/key}
			</aside>
		{/if}
	</div>
</div>

<style>
	.reader-shell {
		min-height: 100dvh;
		background: var(--background);
		color: var(--foreground);
	}
	.reader-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1.25rem 2rem;
		border-bottom: 1px solid var(--separator);
		gap: 1rem;
	}
	.reader-heading {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 2rem;
		padding: 2rem;
		max-width: 96rem;
		margin: auto;
	}
	.eyebrow {
		font-size: 0.65rem;
		letter-spacing: 0.14em;
		color: var(--muted-foreground);
		font-weight: 600;
	}
	h1 {
		font-size: clamp(1.7rem, 3vw, 2.4rem);
		font-family: var(--font-heading);
		letter-spacing: -0.04em;
		margin: 0.4rem 0;
	}
	.reader-heading p {
		font-size: 0.9rem;
		line-height: 1.6;
		color: var(--muted-foreground);
		max-width: 42rem;
	}
	.reader-modes {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.3rem;
		flex-shrink: 0;
		border: 1px solid var(--border);
		padding: 0.3rem;
		border-radius: 0.8rem;
	}
	.active-mode {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.65rem 0.8rem;
		border-radius: 0.5rem;
		background: var(--muted);
		font-size: 0.85rem;
		font-weight: 600;
	}
	.reading-layout {
		display: grid;
		grid-template-columns: 19rem minmax(0, 1fr);
		border-top: 1px solid var(--separator);
		max-width: 96rem;
		margin: auto;
	}
	.coach-panel:not([hidden]) {
		display: flex;
		flex-direction: column;
		position: fixed;
		inset: auto 0.5rem 0.5rem auto;
		z-index: 20;
		width: min(25rem, calc(100vw - 1rem));
		height: min(70dvh, 38rem);
		background: var(--background);
		border: 1px solid var(--border);
		border-radius: 0.8rem;
		overflow: hidden;
	}
	@media (min-width: 960px) {
		.reading-layout.with-side-panel {
			grid-template-columns: minmax(13rem, 19rem) minmax(0, 1fr) clamp(
					20rem,
					29vw,
					27rem
				);
		}
		.coach-panel:not([hidden]) {
			position: sticky;
			inset: 0 auto auto;
			align-self: start;
			z-index: auto;
			width: auto;
			height: 100dvh;
			border-width: 0 0 0 1px;
			border-radius: 0;
		}
	}
	.lesson-notes {
		min-width: 0;
		align-self: start;
		background: var(--background);
		border-left: 1px solid var(--separator);
		padding: 1.25rem 1rem;
	}
	.lesson-notes-heading,
	.lesson-notes-heading h2 {
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}
	.lesson-notes-heading {
		justify-content: space-between;
		margin-bottom: 0.8rem;
	}
	.lesson-notes-heading h2 {
		font-size: 0.85rem;
		font-weight: 650;
	}
	.reading-layout :global(.mobile-notes-toggle),
	.lesson-notes :global(.mobile-notes-close) {
		display: none;
	}
	.lesson-notes section {
		padding: 0.85rem 0;
		border-top: 1px solid var(--separator);
	}
	.lesson-notes section h3 {
		font-size: 1.1rem;
		font-weight: 650;
		line-height: 1.35;
	}
	.note-prose {
		font-size: 0.875rem;
		line-height: 1.65;
	}
	.no-lesson-notes {
		font-size: 0.875rem;
		color: var(--muted-foreground);
	}
	.full-notes-link {
		display: inline-flex;
		align-items: center;
		min-height: 2.75rem;
		font-size: 0.8rem;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	@media (min-width: 960px) {
		.lesson-notes {
			position: sticky;
			top: 0;
			max-height: 100dvh;
			overflow: auto;
		}
	}
	@media (max-width: 959px) {
		.reading-layout :global(.mobile-notes-toggle) {
			display: inline-flex;
			position: fixed;
			z-index: 20;
			inset: auto 0.75rem max(0.75rem, env(safe-area-inset-bottom)) auto;
		}
		.lesson-notes:not(.mobile-open) {
			display: none;
		}
		.lesson-notes :global(.mobile-notes-close) {
			display: inline-flex;
		}
		.lesson-notes.mobile-open {
			position: fixed;
			z-index: 21;
			inset: auto 0.5rem max(4rem, calc(env(safe-area-inset-bottom) + 3.25rem))
				auto;
			width: min(27rem, calc(100vw - 1rem));
			max-height: min(60dvh, 32rem);
			border: 1px solid var(--border);
			border-radius: 0.8rem;
			overflow: auto;
		}
	}
	.contents-panel {
		border-right: 1px solid var(--separator);
		padding: 1.4rem 1rem;
		background: var(--math-sidebar);
		align-self: start;
		position: sticky;
		top: 0;
		max-height: 100dvh;
		overflow: auto;
	}
	summary {
		font-weight: 650;
		font-size: 0.85rem;
		cursor: pointer;
		margin: 0 0.6rem 1rem;
	}
	summary span {
		display: block;
		color: var(--muted-foreground);
		font-size: 0.7rem;
		font-weight: 400;
		margin-top: 0.25rem;
	}
	.contents-panel nav a {
		display: block;
		font-size: 0.8rem;
		line-height: 1.5;
		padding: 0.65rem 0.75rem;
		border-radius: 0.4rem;
	}
	.contents-panel nav a:hover {
		background: var(--muted);
	}
	.contents-panel nav a.selected {
		background: var(--background);
		font-weight: 600;
		border-left: 3px solid var(--brand-accent);
	}
	.contents-list {
		list-style: none;
		padding: 0;
		margin: 0;
	}
	.contents-list .contents-list {
		margin-left: 0.9rem;
		padding-left: 0.4rem;
		border-left: 1px solid var(--separator);
	}
	.folder-title {
		margin: 0;
		padding: 0.65rem 0.75rem;
		min-height: 2.75rem;
	}
	.section-links {
		list-style: none;
		padding: 0;
		margin: 0.25rem 0 0.75rem 1rem;
		border-left: 1px solid var(--separator);
	}
	.contents-panel .section-links a {
		font-size: 0.72rem;
		color: var(--muted-foreground);
		padding: 0.4rem 0.8rem;
	}
	main {
		min-width: 0;
		scroll-margin-top: 0.75rem;
		padding: 1.5rem clamp(1.2rem, 4vw, 4rem) 3rem;
		max-width: 64rem;
		width: 100%;
		margin: auto;
	}
	.source-note {
		font-size: 0.75rem;
		color: var(--muted-foreground);
		line-height: 1.6;
		margin: 0.5rem 0 2rem;
	}
	.source-prose {
		font-size: 1rem;
		line-height: 1.9;
		overflow-wrap: anywhere;
	}
	.source-prose :global(h1) {
		font-size: 2rem;
		line-height: 1.3;
		font-weight: 650;
		margin-bottom: 1.25rem;
	}
	.source-prose :global(h2) {
		font-size: 1.35rem;
		font-weight: 650;
		margin: 2.5rem 0 1rem;
		scroll-margin-top: 1rem;
	}
	.source-prose :global(h3),
	.source-prose :global(h4) {
		font-size: 1.2rem;
		font-weight: 650;
		margin: 2rem 0 1rem;
		scroll-margin-top: 1rem;
	}
	.source-prose :global(p) {
		margin: 1rem 0;
	}
	.source-prose :global(a) {
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.source-prose :global(ul),
	.source-prose :global(ol) {
		padding-left: 1.5rem;
		margin: 1rem 0;
		list-style: revert;
	}
	.source-prose :global(table) {
		display: block;
		max-width: 100%;
		overflow: auto;
		border-collapse: collapse;
		font-size: 0.85rem;
	}
	.source-prose :global(td),
	.source-prose :global(th) {
		border-bottom: 1px solid var(--separator);
		text-align: left;
		padding: 0.6rem;
	}
	.source-prose :global(img) {
		max-width: 100%;
		height: auto;
		display: block;
		margin: 1rem auto;
	}
	.source-prose :global(details) {
		border: 1px solid var(--separator);
		border-radius: 0.6rem;
		padding: 0.8rem 1rem;
		margin: 1.5rem 0;
	}
	.source-prose :global(summary) {
		cursor: pointer;
		font-size: 0.8rem;
		color: var(--muted-foreground);
	}
	.source-prose :global(.katex-display) {
		max-width: 100%;
		overflow-x: auto;
		overflow-y: hidden;
		padding: 0.5rem 0;
	}
	.source-prose :global(pre) {
		max-width: 100%;
		overflow: auto;
		background: var(--muted);
		padding: 1rem;
		border-radius: 0.5rem;
	}
	.document-pagination {
		display: flex;
		flex-direction: row;
		align-items: flex-start;
		justify-content: space-between;
		gap: 2rem;
		border-top: 1px solid var(--separator);
		margin-top: 3rem;
		padding: 1.5rem 0;
	}
	.document-pagination a {
		display: flex;
		align-items: center;
		gap: 0.4rem;
		font-size: 0.85rem;
		max-width: 48%;
	}
	.document-pagination a.next {
		margin-left: auto;
		text-align: right;
	}
	.document-pagination small {
		display: block;
		color: var(--muted-foreground);
		margin-bottom: 0.3rem;
		font-size: 0.7rem;
	}
	footer {
		font-size: 0.7rem;
		color: var(--muted-foreground);
		line-height: 1.7;
		margin-top: 1rem;
	}
	@media (max-width: 850px) {
		.reader-header {
			padding: 1rem;
		}
		.reader-heading {
			padding: 1.5rem 1rem;
			flex-direction: column;
			align-items: flex-start;
			gap: 1rem;
		}
		.reading-layout {
			grid-template-columns: 1fr;
		}
		.contents-panel {
			position: static;
			max-height: 22rem;
			border-right: 0;
			border-bottom: 1px solid var(--separator);
		}
		.reader-modes {
			max-width: 100%;
		}
		.active-mode {
			font-size: 0.8rem;
		}
	}
</style>
