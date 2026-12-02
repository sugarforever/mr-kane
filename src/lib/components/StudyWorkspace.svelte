<script lang="ts">
	import KnowledgeBundlePicker from '$lib/components/KnowledgeBundlePicker.svelte';
	import Brand from '$lib/Brand.svelte';
	import ChatAvatar from '$lib/ChatAvatar.svelte';
	import { onMount, onDestroy, tick, untrack } from 'svelte';
	import IrmoLibrary from '$lib/components/IrmoLibrary.svelte';
	import MathCoursePlans from '$lib/components/MathCoursePlans.svelte';
	import { goto } from '$app/navigation';
	import {
		ArrowDown,
		ArrowLeft,
		ArrowUp,
		BookOpen,
		Calculator,
		Menu,
		Settings2,
		X,
		Plus,
		RefreshCw,
		Sparkles,
		UserRound,
	} from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Textarea } from '$lib/components/ui/textarea/index.js';
	import { NativeSelect } from '$lib/components/ui/native-select/index.js';
	import { renderMathMarkdown } from '$lib/math-markdown';
	import { classroomDocumentUrl } from '$lib/knowledge';
	import type { MathSession, MathSummary } from '$lib/math';
	import { sendMathTurn } from '$lib/client/math';
	import type { StudyProgress } from '$lib/study-stream';
	import 'katex/dist/katex.min.css';
	import type { StudyPageData } from '$lib/server/math/page';
	let {
		data,
		classroom = false,
	}: { data: StudyPageData; classroom?: boolean } = $props();
	const basePath = $derived(classroom ? '/classroom' : '/math');
	let readingFile = $state(
		untrack(() => data.readingDocument?.file ?? 'index.md'),
	);
	let session: MathSession | null = $state(untrack(() => data.session));
	let sessions: MathSummary[] = $state(untrack(() => data.sessions));
	let configured = $state(untrack(() => data.aiConfigured));
	$effect(() => {
		const incoming = data.session;
		const incomingSessions = data.sessions;
		untrack(() => {
			if (!busy && incoming?.id !== session?.id) {
				showBundles = classroom && !incoming;
				readingFile = data.readingDocument?.file ?? 'index.md';
				session = incoming;
				sessions = incomingSessions;
				draft =
					incoming?.knowledgeBundleId && !incoming.messages.length
						? incoming.learner.goal
						: '';
				notice = '';
				void scroll();
			}
		});
	});
	let connection = $state(
		untrack(() => data.aiSettings.defaultProviderId ?? ''),
	);
	let draft = $state(''),
		busy = $state(false),
		notice = $state('');
	let progress: StudyProgress | null = $state(null);
	let activeReply: AbortController | undefined;
	onDestroy(() => activeReply?.abort());
	let transcript = $state<HTMLDivElement>();
	let following = $state(true);
	function trackScroll() {
		if (transcript)
			following =
				transcript.scrollHeight -
					transcript.scrollTop -
					transcript.clientHeight <
				80;
	}
	let showBundles = $state(untrack(() => classroom && !data.session));
	const selectedBundle = $derived(
		data.bundles.find((b) => b.id === session?.knowledgeBundleId),
	);
	function renderMessage(content: string) {
		const bundleId = classroom ? session?.knowledgeBundleId : undefined;
		return renderMathMarkdown(
			content,
			bundleId && session
				? { classroomSession: { bundleId, sessionId: session.id } }
				: undefined,
		);
	}

	let showProfile = $state(false);
	let showNavigation = $state(false);
	let showLibrary = $state(false);
	const boundPlan = $derived(
		session?.learner.coursePlans?.find(
			(p) => p.id === session?.lessonContext?.planId,
		),
	);
	const boundLesson = $derived(
		boundPlan?.lessons.find(
			(l) => l.courseId === session?.lessonContext?.courseId,
		),
	);
	async function studyIrmo(message: string) {
		if (busy || session?.pending) return;
		if (session?.knowledgeBundleId && !(await newChat(false))) return;
		draft = message;
		showLibrary = false;
		await tick();
		document.getElementById('math-message')?.focus();
	}
	$effect(() => {
		const id = session?.id;
		if (!id || session?.profileUpdate !== 'pending') return;
		let cancelled = false;
		const timer = setInterval(async () => {
			if (busy) return;
			try {
				const current = await api(`/api/math/sessions/${id}`);
				if (!cancelled && session?.id === id && !busy) {
					// Refresh profile fields only; a polling response must never replace chat.
					session = {
						...session,
						learner: current.learner,
						profileUpdate: current.profileUpdate,
					};
				}
			} catch {
				/* A later poll can recover a transient connection failure. */
			}
		}, 3000);
		return () => {
			cancelled = true;
			clearInterval(timer);
		};
	});
	const starters = [
		{
			title: 'Find my starting point',
			detail: 'Tell me a little about yourself',
			message:
				'Help me find my starting point in math. Ask about my background and give me a short diagnostic.',
		},
		{
			title: 'Make a study plan',
			detail: 'A route that fits your goals',
			message:
				'Help me build an AoPS study plan. Find out my current background, goals and time available.',
		},
		{
			title: 'Explore the books',
			detail: 'See the whole picture',
			message:
				'Give me an overview of the math covered by the two AoPS volumes and how the topics connect.',
		},
		{
			title: 'Learn number theory',
			detail: 'Patterns, primes and remainders',
			message:
				'I want to learn number theory. Help me work out what I already know and where to begin.',
		},
	];
	onMount(() => {
		if (session?.messages.length || session?.pending) void scroll();
		if (new URL(location.href).searchParams.has('planning'))
			draft =
				'Use the course planning skill to create or update and save my learning plan. Preserve my background, goals and original evidence; define lesson sources, scope, prerequisites, objectives, assessment and mastery criteria. Save it with save_learning_checkpoint.';
		else if (data.readingPrompt) draft = data.readingPrompt;
		else if (classroom && data.readingDocument && !session?.pending)
			draft = `Help me understand ${data.readingDocument.title} (${data.readingDocument.file}) from this bundle.${session?.learner.goal ? ` My goal: ${session.learner.goal}` : ''}`;
		else if (session?.knowledgeBundleId && !session.messages.length)
			draft = session.learner.goal;
		else if (session?.lessonContext && !session.messages.length)
			draft =
				'Start my bound lesson using my saved plan and learner background. Load the teaching skill and begin with the next useful task.';
	});
	async function scroll(force = true) {
		await tick();
		if (!force && !following) return;
		if (force) following = true;
		if (transcript) transcript.scrollTop = transcript.scrollHeight;
	}
	async function api(path: string, body?: unknown) {
		const response = await fetch(
			path,
			body === undefined
				? {}
				: {
						method: 'POST',
						headers: { 'Content-Type': 'application/json' },
						body: JSON.stringify(body),
					},
		);
		const result = await response.json();
		if (!response.ok) throw new Error(result.message ?? 'Please try again.');
		return result;
	}
	async function newChat(clearDraft = true) {
		showNavigation = false;
		if (busy) return;
		if (classroom) {
			await goto('/classroom');
			session = null;
			showBundles = true;
			showLibrary = false;
			draft = '';
			notice = '';
			return false;
		}
		if (clearDraft) draft = '';
		busy = true;
		try {
			const created = await api('/api/math/sessions', {});
			session = created;
			showBundles = false;
			sessions = [
				{
					id: session!.id,
					title: session!.title,
					updatedAt: session!.updatedAt,
					knowledgeBundleId: session!.knowledgeBundleId,
				},
				...sessions,
			];
			notice = '';
			await goto(`${basePath}?session=${session!.id}`, {
				replace: true,
				shallow: true,
				reset: false,
			});
			return true;
		} catch (e) {
			notice = (e as Error).message;
			return false;
		} finally {
			busy = false;
		}
	}
	async function selectChat(id: string) {
		showNavigation = false;
		if (busy) return;
		try {
			session = await api(`/api/math/sessions/${id}`);
			showBundles = false;
			readingFile = 'index.md';
			draft =
				session?.knowledgeBundleId && !session.messages.length
					? session.learner.goal
					: '';
			notice = '';
			await goto(`${basePath}?session=${id}`, {
				replace: true,
				shallow: true,
				reset: false,
			});
			await scroll();
		} catch (e) {
			notice = (e as Error).message;
		}
	}
	async function openLesson(planId: string, courseId: string) {
		if (busy || !session) return;
		busy = true;
		notice = '';
		try {
			const next = await api('/api/math/plans/lesson', {
				ownerSessionId: session.lessonContext?.ownerSessionId ?? session.id,
				planId,
				courseId,
			});
			await goto(`/math?session=${next.id}`);
			// This route can be reused by SvelteKit; adopt the returned session explicitly.
			session = next;
			draft = next.messages.length
				? ''
				: 'Start my bound lesson using the saved plan and learner background. Load teaching and begin with the next useful task.';
			showProfile = false;
			await scroll();
		} catch (e) {
			notice = (e as Error).message;
		} finally {
			busy = false;
		}
	}
	async function editPending() {
		if (busy || !session?.pending) return;
		busy = true;
		const pending = session.pending;
		const id = session.id;
		try {
			session = await api(`/api/math/sessions/${id}`, {
				action: 'discard',
				requestId: pending.id,
			});
			draft = pending.message;
			notice = '';
		} catch (e) {
			notice = (e as Error).message;
		} finally {
			busy = false;
		}
	}

	async function selectProvider(id: string) {
		try {
			const settings = await api('/api/ai/settings', {
				action: 'select',
				id: id || null,
			});
			connection = settings.defaultProviderId ?? '';
			configured = !!settings.providers.find(
				(p: any) => p.id === settings.defaultProviderId,
			)?.connected;
		} catch (e) {
			notice = (e as Error).message;
		}
	}
	async function send(text = draft) {
		if (busy || !configured || session?.lessonUnavailable) return;
		const message = text.trim();
		if (!message) return;
		notice = '';
		const retrying = !!session?.pending;
		if (!retrying) draft = '';
		if (!session) {
			await newChat(false);
			if (!session) {
				if (!draft) draft = message;
				return;
			}
		}
		const pending = session.pending ?? { id: crypto.randomUUID(), message };
		session = { ...session, pending };
		const id = session.id;
		busy = true;
		progress = null;
		activeReply = new AbortController();
		void scroll();
		try {
			session = await sendMathTurn(
				id,
				pending,
				(event) => {
					const changed = event.reply !== progress?.reply;
					progress = event;
					if (changed) void scroll(false);
				},
				activeReply.signal,
			);
			sessions = [
				{
					id: session!.id,
					title: session!.title,
					updatedAt: session!.updatedAt,
					knowledgeBundleId: session!.knowledgeBundleId,
				},
				...sessions.filter((s) => s.id !== id),
			];
		} catch (e) {
			notice = (e as Error).message;
		} finally {
			busy = false;
			progress = null;
			activeReply = undefined;
			void scroll(false);
		}
	}
</script>

<svelte:head
	><title>{classroom ? 'Classroom' : 'Math'} · Mr. Kane</title><meta
		name="description"
		content="Study math through conversation. Explore AoPS and Irish Mathematical Olympiad papers, find your starting point, and build a plan that grows with you."
	/></svelte:head
>
<div class="math-shell">
	<div class="mobile-bar">
		<Brand companion={classroom ? 'Your classroom' : 'Your math space'} />
		<Button
			variant="ghost"
			size="icon"
			aria-label={showNavigation ? 'Close conversations' : 'Open conversations'}
			aria-expanded={showNavigation}
			onclick={() => (showNavigation = !showNavigation)}
			>{#if showNavigation}<X class="size-5" />{:else}<Menu
					class="size-5"
				/>{/if}</Button
		>
	</div>
	{#if showNavigation}<button
			class="navigation-backdrop"
			aria-label="Close conversations"
			onclick={() => (showNavigation = false)}
		></button>{/if}
	<aside class="math-sidebar" class:navigation-open={showNavigation}>
		<Brand companion="Your learning companion" />
		<Button variant="ghost" href="/" class="justify-start"
			><ArrowLeft class="size-4" /> Learning space</Button
		>
		<div class="math-current">
			<Calculator class="size-4" />
			{classroom ? 'Classroom' : 'Math'} <span>AoPS · IrMO</span>
		</div>
		<Button
			variant="outline"
			onclick={() => newChat()}
			disabled={busy}
			class="w-full"><Plus class="size-4" /> New conversation</Button
		>
		<Button
			variant="outline"
			href={classroom ? '/math' : '/classroom'}
			disabled={busy}
			><BookOpen class="size-4" />{classroom
				? 'Math workspace'
				: 'Classroom'}</Button
		>
		{#if !classroom}<Button variant="outline" href="/math/plans"
				>Learning plans</Button
			>{/if}
		<p class="sidebar-label">YOUR CONVERSATIONS</p>
		<nav
			aria-label={classroom ? 'Classroom conversations' : 'Math conversations'}
			class="math-conversations"
		>
			{#each sessions as item}<button
					class:chosen={session?.id === item.id}
					aria-current={session?.id === item.id ? 'page' : undefined}
					title={item.title}
					disabled={busy}
					onclick={() => selectChat(item.id)}
					><BookOpen class="size-4" /><span
						>{item.title}{#if item.knowledgeBundleId}<small
								class="conversation-bundle"
								>{data.bundles.find((b) => b.id === item.knowledgeBundleId)
									?.title}</small
							>{/if}</span
					></button
				>{/each}
			{#if !sessions.length}<p class="empty-conversations">
					Your conversations will appear here.
				</p>{/if}
		</nav>
		<div class="sidebar-footer">
			<Sparkles class="size-4" />
			<p>Small discoveries.<br />Lasting understanding.</p>
			<small>A LITTLE CURIOSITY, EVERY DAY.</small>
		</div>
	</aside>
	<main class="math-main">
		<header class="math-header">
			<div class="lesson-heading">
				<span class="eyebrow"
					>{classroom
						? 'YOUR CLASSROOM'
						: session?.lessonContext
							? 'MATH / LESSON'
							: 'YOUR MATH SPACE'}</span
				>
				<h1 title={session?.title}>
					{showBundles
						? 'Classroom'
						: (selectedBundle?.title ??
							(session?.lessonContext ? session.title : 'Math'))}
				</h1>
				{#if session?.lessonContext}<a
						href={`/math/plans?owner=${session.lessonContext.ownerSessionId}&plan=${encodeURIComponent(session.lessonContext.planId)}`}
						>← Back to learning plan</a
					>{/if}
			</div>
			<div class="math-connection">
				{#if classroom && selectedBundle && session}<Button
						variant="outline"
						href={classroomDocumentUrl(selectedBundle.id, readingFile, session.id)}
						disabled={busy}><BookOpen class="size-4" />Read original</Button
					>{/if}
				<Button
					variant="outline"
					href="/classroom"
					disabled={busy}
					onclick={classroom
						? (event: MouseEvent) => {
								event.preventDefault();
								void newChat();
							}
						: undefined}
					><BookOpen class="size-4" />{classroom
						? 'Choose a bundle'
						: 'Classroom'}</Button
				>
				{#if !classroom}<Button
						variant="outline"
						aria-expanded={showLibrary}
						onclick={() => (showLibrary = !showLibrary)}
						><BookOpen class="size-4" />IrMO papers</Button
					>{/if}
				<details class="coach-settings">
					<summary aria-label="Coach settings"
						><Settings2 class="size-4" /><span>Coach</span></summary
					>
					<div class="coach-popover">
						<strong>Coach connection</strong>
						<span class:connected={configured}
							>{configured ? 'Coach connected' : 'Connect your coach'}</span
						><NativeSelect
							aria-label="Math AI connection"
							value={connection}
							onchange={(e) => selectProvider(e.currentTarget.value)}
							disabled={busy}
							><option value="">Choose an AI connection</option
							>{#each data.aiSettings.providers as provider}<option
									value={provider.id}
									disabled={!provider.connected}
									>{provider.name} · {provider.modelId}</option
								>{/each}</NativeSelect
						><a href="/?tab=providers">Settings</a>
					</div>
				</details>
				<Button
					variant="ghost"
					class="profile-toggle"
					aria-expanded={showProfile}
					onclick={() => (showProfile = !showProfile)}
					><UserRound class="size-4" /> Progress</Button
				>
			</div>
		</header>
		{#if session?.lessonUnavailable}<p role="status">
				This lesson was removed from its plan. Its conversation is kept here for
				reference. Return to Learning plans to choose a current lesson.
			</p>{/if}
		<div class="math-workspace">
			<section
				class="chat-column"
				aria-label={classroom ? 'Classroom study chat' : 'Math study chat'}
			>
				<!-- Browsing preserves the current conversation and any unfinished turn. -->
				{#if classroom && showBundles}
					<KnowledgeBundlePicker
						bundles={data.bundles}
						disabled={busy}
						onClose={session ? () => (showBundles = false) : undefined}
					/>
					{#if notice}<p role="alert" class="math-notice">{notice}</p>{/if}
				{:else if showLibrary && data.irmo}
					<IrmoLibrary
						library={data.irmo}
						disabled={busy || !!session?.pending || !configured}
						onStudy={studyIrmo}
						onClose={() => (showLibrary = false)}
					/>
				{:else}
					<div
						class="math-transcript"
						bind:this={transcript}
						onscroll={trackScroll}
						aria-live="polite"
						aria-busy={busy}
					>
						{#if !session?.messages.length && !session?.lessonUnavailable}
							<div class="math-welcome">
								<div class="welcome-mark"><Calculator size={28} /></div>
								{#if boundLesson}<span class="eyebrow"
										>{boundPlan?.title} · {boundLesson.courseId}</span
									>
									<h2>{boundLesson.title}</h2>
									<p>
										{boundLesson.definition?.scope ??
											boundLesson.objectives
												.map((o) => o.description)
												.join(' · ')}
									</p>
									<p>
										Your coach will use your saved background and progress. Work
										here is saved with this lesson.
									</p>
									<Button
										disabled={busy || !configured || !!session?.pending}
										onclick={() =>
											send(
												'Begin my bound lesson. Load teaching, use my saved plan and background, and start with the next useful task.',
											)}>Begin lesson</Button
									>
								{:else if selectedBundle}
									<span class="eyebrow">YOUR CHOSEN MATERIAL</span>
									<h2>{selectedBundle.title}</h2>
									<p>{selectedBundle.description}</p>
									<p>{selectedBundle.scope}</p>
									<Button
										disabled={busy || !configured || !!session?.pending}
										onclick={() =>
											send(
												draft ||
													'Help me begin this knowledge bundle. Teach me conversationally, adapting to what I understand.',
											)}>Begin studying</Button
									>
								{:else}<span class="eyebrow"
										>AOPS · IRISH MATHEMATICAL OLYMPIAD</span
									>
									<h2>Let’s make math<br />make sense.</h2>
									<p>
										Bring a question, explore an idea, or find a place to begin.
										We’ll get to know what you know and build from there.
									</p>{/if}
							</div>
							{#if !boundLesson && !selectedBundle}<button
									class="irmo-welcome"
									onclick={() => (showLibrary = true)}
									><BookOpen class="size-4" /><span
										><strong>Explore IrMO Round 2</strong><small
											>Past papers · Proof practice · AoPS preparation</small
										></span
									><ArrowUp class="size-4" /></button
								>
								<div class="math-starters">
									{#each starters as starter}<button
											disabled={busy || !configured || !!session?.pending}
											onclick={() => send(starter.message)}
											><span>{starter.title}<ArrowUp class="size-4" /></span
											><small>{starter.detail}</small></button
										>{/each}
								</div>
							{/if}
							{#if !configured}<div class="math-setup">
									<BookOpen class="size-5" />
									<div>
										<strong>Your books are ready.</strong>
										<p>
											Choose a connected model above, or add one in <a
												href="/?tab=providers">Settings</a
											>, to start a conversation.
										</p>
									</div>
								</div>{/if}
						{/if}
						{#each session?.messages ?? [] as message, index}<article
								class="math-message"
								class:student={message.role === 'user'}
							>
								<span class="message-avatar"
									><ChatAvatar role={message.role} /></span
								>
								<div>
									<span class="message-author"
										>{message.role === 'assistant' ? 'Mr. Kane' : 'You'}</span
									>
									<div class="math-prose">
										{@html renderMessage(message.content)}
									</div>
								</div>
							</article>{/each}
						{#if session?.pending}<article class="math-message student">
								<span class="message-avatar"><ChatAvatar role="user" /></span>
								<div>
									<span class="message-author">You</span>
									<p class="pending-message">{session.pending.message}</p>
								</div>
							</article>{/if}
						{#if busy && progress?.reply}<article class="math-message">
								<span class="message-avatar"><ChatAvatar /></span>
								<div>
									<span class="message-author">Mr. Kane</span>
									<div class="math-prose">
										{@html renderMessage(progress.reply)}
									</div>
								</div>
							</article>{/if}
						{#if busy}<p class="math-thinking" role="status">
								<Sparkles class="size-4" />
								{progress?.status === 'saving'
									? 'Saving conversation…'
									: progress?.status === 'finishing'
										? 'Finishing your reply…'
										: progress?.status === 'reading'
											? 'Reading the source material…'
											: progress?.reply
												? 'Writing your reply…'
												: 'Thinking it through…'}
							</p>{/if}
						{#if notice || (session?.pending && !busy)}<div
								class="math-notice"
								role="alert"
							>
								<p>
									{notice ||
										'This message has not finished yet. Retry it to continue, or edit it first.'}
								</p>
								{#if session?.pending}<Button
										variant="outline"
										onclick={() => send(session!.pending!.message)}
										disabled={busy || !configured || session?.lessonUnavailable}
										><RefreshCw class="size-4" /> Retry message</Button
									><Button variant="ghost" onclick={editPending} disabled={busy}
										>Edit message</Button
									>{/if}
							</div>{/if}
					</div>
					<form
						class="math-composer"
						onsubmit={(e) => {
							e.preventDefault();
							void send();
						}}
					>
						{#if !following}
							<Button
								variant="outline"
								size="icon"
								class="jump-to-latest rounded-full shadow-sm"
								aria-label="Jump to latest"
								title="Jump to latest"
								onclick={() => scroll()}><ArrowDown class="size-4" /></Button
							>
						{/if}
						<label for="math-message">Your thinking</label>
						<div>
							<Textarea
								id="math-message"
								bind:value={draft}
								maxlength={6000}
								rows={2}
								placeholder="Share your approach, ask a question, or work through a step…"
								disabled={!configured || session?.lessonUnavailable}
								onkeydown={(e) => {
									if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
										e.preventDefault();
										if (!busy && !session?.pending) void send();
									}
								}}
							/><Button
								type="submit"
								aria-label="Send math message"
								disabled={busy ||
									!!session?.pending ||
									!draft.trim() ||
									!configured}><ArrowUp class="size-5" /></Button
							>
						</div>
						<small
							>Enter to send · Shift + Enter for a new line · Automatically
							saved</small
						>
					</form>
				{/if}
			</section>
			<aside
				class="learner-panel"
				class:profile-open={showProfile}
				aria-label="Your math learning plan and profile"
			>
				<Button
					variant="ghost"
					class="profile-toggle"
					onclick={() => (showProfile = false)}>Close profile</Button
				>
				{#if session?.profileUpdate === 'pending'}
					<p role="status">
						Updating your profile after the completed lesson. You can keep
						chatting.
					</p>
				{:else if session?.profileUpdate === 'failed'}
					<p role="status">
						The profile update could not finish. Your conversation is saved. Ask
						to reassess the completed lesson to retry.
					</p>
				{/if}
				{#if !classroom}<MathCoursePlans
						plans={session?.learner.coursePlans}
						showPlanning={!session?.lessonContext &&
							!session?.knowledgeBundleId}
						onLesson={openLesson}
						disabled={busy || !!session?.pending || !configured}
						onStudy={(message) => {
							showProfile = false;
							void send(message);
						}}
					/>{/if}
				<div class="learner-title">
					<UserRound class="size-4" />
					<h2>Your starting point</h2>
				</div>
				<p class="learner-intro">
					{#if classroom}Your conversation and learning goals stay with this
						bundle. Your coach adapts to your explanations and practice.{:else}Your
						coach saves plans and learning progress as you work. Your original
						answers stay in their lesson conversations. Open Learning plans to
						continue a saved lesson.{/if}
				</p>
				{#if session?.learner.background || session?.learner.goal}<dl>
						{#if session.learner.background}<dt>Background</dt>
							<dd>
								{session.learner.background}
							</dd>{/if}{#if session.learner.goal}<dt>Working toward</dt>
							<dd>
								{session.learner.goal}
							</dd>{/if}{#if session.learner.weeklyTime}<dt>Study time</dt>
							<dd>{session.learner.weeklyTime}</dd>{/if}
					</dl>{:else}<div class="learner-empty">
						<span>01</span>
						<p>Share where you are now.</p>
						<span>02</span>
						<p>Explore a few ideas together.</p>
						<span>03</span>
						<p>Find your next step.</p>
					</div>{/if}
				{#each [{ title: 'What you’ve studied', items: session?.learner.reportedKnowledge ?? [] }, { title: 'Strengths shown so far', items: session?.learner.strengths ?? [] }, { title: 'Ideas to work on', items: session?.learner.gaps ?? [] }] as group}{#if group.items.length}<h3
						>
							{group.title}
						</h3>
						<ul>
							{#each group.items as item}<li>{item}</li>{/each}
						</ul>{/if}{/each}
				<div class="math-library-note">
					<BookOpen class="size-4" /><strong>Your study library</strong>
					<p>
						AoPS Volume 1 · The Basics<br />AoPS Volume 2 · And Beyond<br
						/>{classroom
							? 'IrMO Number Theory · Topic guide'
							: 'IrMO finals · 2011–2026'}
					</p>
					<small
						>Algebra · Number theory · Geometry<br />Counting · Probability ·
						Proof</small
					>
				</div>
			</aside>
		</div>
	</main>
</div>

<style>
	.conversation-bundle {
		display: block;
		font-size: 0.65rem;
		color: var(--math-muted-foreground);
		margin-top: 0.2rem;
	}
	.irmo-welcome {
		display: flex;
		align-items: center;
		gap: 14px;
		max-width: 620px;
		width: 100%;
		margin: 0 auto 18px;
		padding: 16px 20px;
		border: 1px solid var(--separator);
		border-radius: 10px;
		text-align: left;
		background: var(--library-surface);
		cursor: pointer;
		color: var(--library-foreground);
	}
	.irmo-welcome span {
		flex: 1;
	}
	.irmo-welcome strong {
		font-size: 13px;
	}
	.irmo-welcome small {
		display: block;
		font-size: 11px;
		margin-top: 5px;
		color: var(--muted-foreground);
	}
	.math-shell {
		display: grid;
		grid-template-columns: 248px minmax(0, 1fr);
		height: 100dvh;
		min-height: 0;
		overflow: hidden;
		background: var(--background);
	}
	.math-sidebar {
		padding: 28px 20px;
		display: flex;
		flex-direction: column;
		border-right: 1px solid var(--separator);
		gap: 14px;
		min-height: 0;
		overflow-y: auto;
		overscroll-behavior-y: contain;
		background: var(--math-sidebar);
		position: sticky;
		top: 0;
		height: 100dvh;
	}
	.math-sidebar > :not(.math-conversations) {
		flex-shrink: 0;
	}
	.math-current {
		display: flex;
		align-items: center;
		gap: 10px;
		background: var(--math-selected);
		box-shadow: none;
		border-radius: 8px;
		padding: 12px;
		font-weight: 600;
	}
	.math-current span {
		margin-left: auto;
		font-size: 10px;
		letter-spacing: 1px;
	}
	.sidebar-label,
	.eyebrow {
		font-size: 10px;
		letter-spacing: 1.8px;
		color: var(--math-label);
		font-weight: 600;
	}
	.sidebar-label {
		margin: 12px 0 0;
	}
	.math-conversations {
		overflow: auto;
		overscroll-behavior: contain;
		flex: 1;
		min-height: 48px;
	}
	.math-conversations button {
		display: flex;
		gap: 10px;
		align-items: center;
		padding: 12px 10px;
		width: 100%;
		text-align: left;
		border: 0;
		border-radius: 7px;
		background: transparent;
		font-size: 12px;
		color: var(--math-conversations-button-foreground);
		cursor: pointer;
		margin-bottom: 4px;
	}
	.math-conversations button span {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	.math-conversations button.chosen {
		background: var(--math-selected);
		box-shadow: none;
		color: var(--primary);
	}
	.empty-conversations {
		font-size: 12px;
		color: var(--math-muted-foreground);
		padding: 8px;
	}
	.sidebar-footer {
		border-top: 1px solid var(--separator);
		padding: 22px 8px 0;
	}
	.sidebar-footer p {
		font-family: var(--font-heading);
		font-size: 17px;
		line-height: 1.5;
	}
	.sidebar-footer small {
		font-size: 8px;
		letter-spacing: 1.3px;
		color: var(--math-muted-foreground);
	}
	.math-main {
		min-width: 0;
		min-height: 0;
		display: grid;
		grid-template-rows: auto minmax(0, 1fr);
	}
	.math-header {
		min-width: 0;
		min-height: 112px;
		padding: 22px 36px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 20px;
		border-bottom: 1px solid var(--separator);
	}
	.math-header h1 {
		font-family: var(--font-heading);
		font-size: 20px;
		line-height: 1.35;
		letter-spacing: -0.4px;
		text-wrap: pretty;
		margin: 5px 0 7px;
	}
	.math-connection {
		display: flex;
		align-items: center;
		gap: 12px;
		font-size: 11px;
	}
	.coach-popover > span {
		color: var(--math-connection-span-foreground);
	}
	.coach-popover > span.connected {
		color: var(--math-connection-span-connected-foreground);
	}
	.math-connection :global(select) {
		max-width: 230px;
		font-size: 12px;
	}
	.math-connection a {
		white-space: nowrap;
	}
	.math-workspace {
		min-width: 0;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: minmax(0, 1fr);
		min-height: 0;
	}
	.chat-column {
		min-width: 0;
		min-height: 0;
		display: flex;
		flex-direction: column;
	}
	.math-transcript {
		flex: 1;
		min-height: 0;
		overflow: auto;
		overscroll-behavior: contain;
		padding: 40px max(28px, calc((100% - 740px) / 2));
	}
	.math-welcome {
		text-align: center;
		max-width: 510px;
		margin: 10px auto 30px;
	}
	.welcome-mark {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 60px;
		height: 60px;
		background: var(--welcome-mark-background);
		border-radius: 18px;
		margin: 0 auto 24px;
	}
	.math-welcome h2 {
		font-family: var(--font-heading);
		font-size: clamp(36px, 4vw, 52px);
		line-height: 1.12;
		font-weight: 400;
		letter-spacing: -1.5px;
		margin: 16px 0;
	}
	.math-welcome p {
		font-size: 14px;
		line-height: 1.8;
		color: var(--math-description);
		max-width: 420px;
		margin: 0 auto;
	}
	.math-starters {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
		max-width: 600px;
		margin: 24px auto;
	}
	.math-starters button {
		text-align: left;
		background: var(--card);
		border: 1px solid var(--separator);
		border-radius: 10px;
		padding: 18px;
		cursor: pointer;
	}
	.math-starters button:disabled {
		cursor: default;
		opacity: 0.65;
	}
	.math-starters button span {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		font-size: 13px;
		font-weight: 600;
	}
	.math-starters button small {
		display: block;
		font-size: 11px;
		color: var(--math-muted-foreground);
		margin-top: 7px;
	}
	.math-setup {
		display: flex;
		gap: 12px;
		background: var(--secondary);
		padding: 16px;
		border-radius: 9px;
		font-size: 12px;
		max-width: 600px;
		margin: 22px auto;
	}
	.math-setup p {
		margin-bottom: 0;
		line-height: 1.6;
	}
	.math-message {
		display: grid;
		grid-template-columns: 30px minmax(0, 1fr);
		gap: 14px;
		margin: 4px 0 30px;
	}
	.message-avatar {
		width: 30px;
		height: 30px;
		border-radius: 50%;
		display: grid;
		place-items: center;
	}
	.message-author {
		text-transform: uppercase;
		letter-spacing: 1.4px;
		font-size: 9px;
		font-weight: 700;
		color: var(--math-label);
	}
	.pending-message {
		white-space: pre-wrap;
		font-size: 14px;
		line-height: 1.8;
	}
	.math-prose {
		font-size: 15px;
		line-height: 1.9;
		overflow-wrap: anywhere;
	}
	.math-prose :global(p) {
		margin: 8px 0 14px;
	}
	.math-prose :global(h1),
	.math-prose :global(h2),
	.math-prose :global(h3) {
		font-family: var(--font-heading);
		line-height: 1.35;
		margin: 22px 0 10px;
	}
	.math-prose :global(ul),
	.math-prose :global(ol) {
		padding-left: 24px;
		list-style: revert;
	}
	.math-prose :global(img) {
		max-width: 100%;
		max-height: 560px;
		object-fit: contain;
		border: 1px solid var(--separator);
		border-radius: 8px;
	}
	.math-prose :global(.katex-display) {
		overflow-x: auto;
		overflow-y: hidden;
		padding: 6px 0;
	}
	.math-prose :global(pre) {
		overflow: auto;
		background: var(--secondary);
		padding: 14px;
		border-radius: 8px;
	}
	.math-prose :global(a) {
		text-decoration: underline;
	}
	.math-prose :global(table) {
		display: block;
		overflow: auto;
		border-collapse: collapse;
	}
	.math-prose :global(td),
	.math-prose :global(th) {
		padding: 6px 10px;
		border: 1px solid var(--separator);
	}
	.math-composer {
		position: relative;
		flex-shrink: 0;
		padding: 16px max(28px, calc((100% - 740px) / 2)) 20px;
		background: var(--background);
	}
	.math-composer :global(.jump-to-latest) {
		position: absolute;
		bottom: calc(100% + 12px);
		left: calc(50% - 16px);
		z-index: 1;
	}
	.math-composer label {
		display: block;
		font-size: 11px;
		font-weight: 600;
		margin-bottom: 8px;
	}
	.math-composer > div {
		display: flex;
		align-items: flex-end;
		gap: 10px;
	}
	.math-composer :global(textarea) {
		resize: none;
		min-height: 72px;
		max-height: 160px;
		background: var(--card);
	}
	.math-composer small {
		display: block;
		color: var(--math-muted-foreground);
		font-size: 9px;
		margin-top: 10px;
		line-height: 1.5;
	}
	.learner-panel {
		min-height: 0;
		overflow-y: auto;
		overscroll-behavior-y: contain;
		border-left: 1px solid var(--separator);
		padding: 30px 24px;
		background: var(--learner-panel-background);
	}
	.learner-title {
		display: flex;
		align-items: center;
		gap: 8px;
	}
	.learner-title h2 {
		font-size: 13px;
		font-weight: 600;
	}
	.learner-intro {
		font-size: 11px;
		color: var(--math-muted-foreground);
		line-height: 1.8;
		margin: 14px 0 26px;
	}
	.learner-empty {
		display: grid;
		grid-template-columns: 24px 1fr;
		gap: 16px 10px;
		align-items: center;
		font-size: 11px;
		color: var(--math-description);
		margin-bottom: 35px;
	}
	.learner-empty span {
		font-family: var(--font-heading);
		font-size: 18px;
		color: var(--learner-empty-span-foreground);
	}
	.learner-empty p {
		margin: 0;
	}
	.learner-panel dt,
	.learner-panel h3 {
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 1px;
		color: var(--math-description);
		margin: 22px 0 7px;
	}
	.learner-panel dd,
	.learner-panel li {
		font-size: 12px;
		line-height: 1.8;
		margin: 0;
		overflow-wrap: anywhere;
	}
	.learner-panel ul {
		padding-left: 15px;
		list-style: disc;
	}
	.math-library-note {
		border-top: 1px solid var(--separator);
		padding-top: 24px;
		margin-top: 30px;
	}
	.math-library-note strong {
		display: block;
		font-size: 12px;
		margin: 10px 0;
	}
	.math-library-note p {
		font-size: 11px;
		line-height: 1.9;
	}
	.math-library-note small {
		font-size: 10px;
		line-height: 1.9;
		color: var(--math-muted-foreground);
	}
	.math-thinking {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 12px;
		color: var(--math-label);
	}
	.math-notice {
		padding: 16px;
		background: var(--math-notice-background);
		border-radius: 8px;
		font-size: 12px;
		margin-bottom: 16px;
	}
	/* Navigation and utilities stay secondary to the lesson. */
	.mobile-bar,
	.navigation-backdrop {
		display: none;
	}
	.lesson-heading {
		flex: 1;
		min-width: 0;
		max-width: 720px;
	}
	.lesson-heading > a {
		font-size: 12px;
		color: var(--muted-foreground);
	}
	.math-connection {
		flex-shrink: 0;
		flex-wrap: wrap;
		gap: 8px;
	}
	.math-connection :global([data-slot='button']) {
		font-size: 12px;
		border-color: var(--separator);
	}
	.math-sidebar :global([data-slot='button']) {
		border-color: var(--separator);
		font-size: 12px;
	}
	.math-current {
		background: transparent;
		padding: 10px 4px;
	}
	.math-current span {
		color: var(--muted-foreground);
		letter-spacing: 0;
	}
	.math-conversations button {
		line-height: 1.6;
		padding: 12px;
	}
	.math-conversations button :global(svg) {
		flex-shrink: 0;
	}
	.math-conversations button.chosen {
		border-left: 3px solid var(--brand-accent);
		border-radius: 0 8px 8px 0;
	}
	.math-conversations button:hover {
		background: var(--math-selected);
	}
	.sidebar-footer p {
		font-size: 15px;
	}
	.sidebar-label,
	.eyebrow {
		color: var(--muted-foreground);
	}
	.coach-settings {
		position: relative;
	}
	.coach-settings summary {
		display: flex;
		align-items: center;
		gap: 7px;
		padding: 10px;
		cursor: pointer;
		font-size: 12px;
		border-radius: 8px;
		list-style: none;
	}
	.coach-settings summary::-webkit-details-marker {
		display: none;
	}
	.coach-settings summary:hover {
		background: var(--muted);
	}
	.coach-popover {
		position: absolute;
		right: 0;
		top: calc(100% + 12px);
		z-index: 30;
		display: grid;
		gap: 14px;
		width: 272px;
		padding: 20px;
		border: 1px solid var(--separator);
		border-radius: 14px;
		background: var(--card);
		box-shadow: 0 12px 36px var(--math-panel-shadow);
	}
	.coach-popover > span {
		color: var(--muted-foreground);
	}
	.coach-popover a {
		text-decoration: underline;
	}
	.math-message.student {
		margin-left: 44px;
		padding: 16px 20px;
		background: var(--muted);
		border-radius: 14px;
		grid-template-columns: minmax(0, 1fr);
	}
	.student .message-avatar {
		display: none;
	}
	.message-author {
		text-transform: none;
		font-size: 12px;
		letter-spacing: 0;
	}
	.math-prose :global(h3) {
		font-size: 21px;
		font-weight: 600;
	}
	.math-prose :global(.katex-display) {
		background: var(--muted);
		border-radius: 12px;
		padding: 22px 12px;
		margin: 22px 0;
	}
	.math-composer > div {
		border: 1px solid var(--separator);
		border-radius: 16px;
		padding: 8px;
		background: var(--card);
	}
	.math-composer > div:focus-within {
		border-color: var(--foreground);
	}
	.math-composer :global(textarea) {
		border: 0;
		box-shadow: none;
		outline: none;
		background: transparent;
		font-size: 14px;
		padding: 10px;
	}
	.math-composer :global(textarea:focus-visible) {
		box-shadow: none;
	}
	.math-composer :global(button[type='submit']) {
		border-radius: 11px;
		flex-shrink: 0;
	}
	.math-composer small {
		text-align: center;
		font-size: 10px;
	}
	:global(.profile-toggle) {
		display: inline-flex;
	}
	.learner-panel {
		display: none;
	}
	.learner-panel.profile-open {
		display: block;
		position: fixed;
		right: 0;
		top: 0;
		bottom: 0;
		width: min(400px, 94vw);
		z-index: 20;
		box-shadow: -10px 0 30px var(--math-panel-shadow);
	}
	@media (max-width: 1100px) {
		.math-shell {
			grid-template-columns: 220px minmax(0, 1fr);
		}
		.math-header {
			align-items: flex-start;
			flex-direction: column;
			gap: 12px;
			padding: 20px 28px;
		}
		.math-connection {
			width: 100%;
		}
		.coach-settings {
			margin-left: auto;
		}
	}
	@media (max-width: 700px) {
		.math-shell {
			grid-template-columns: minmax(0, 1fr);
			grid-template-rows: auto minmax(0, 1fr);
		}
		.mobile-bar {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 10px 16px;
			border-bottom: 1px solid var(--separator);
		}
		.mobile-bar :global(.kane-brand) {
			margin: 0;
			gap: 8px;
		}
		.mobile-bar :global(.kane-brand > svg) {
			width: 30px;
			height: 34px;
		}
		.mobile-bar :global(.wordmark) {
			font-size: 21px;
		}
		.mobile-bar :global(.kane-brand small) {
			display: none;
		}
		.math-sidebar {
			display: none;
		}
		.math-sidebar.navigation-open {
			display: flex;
			position: fixed;
			top: 55px;
			left: 0;
			bottom: 0;
			height: auto;
			width: min(300px, 88vw);
			z-index: 40;
			padding: 20px;
		}
		.navigation-open :global(.kane-brand) {
			display: none;
		}
		.navigation-backdrop {
			display: block;
			position: fixed;
			inset: 55px 0 0;
			background: var(--settings-backdrop);
			z-index: 35;
		}
		.math-header {
			padding: 16px 18px 12px;
			gap: 10px;
			min-height: 0;
		}
		.math-header h1 {
			font-size: 17px;
			display: -webkit-box;
			-webkit-line-clamp: 2;
			line-clamp: 2;
			-webkit-box-orient: vertical;
			overflow: hidden;
		}
		.math-connection :global([data-slot='button']) {
			height: 34px;
			padding: 6px 9px;
			font-size: 11px;
		}
		.coach-settings summary span {
			display: none;
		}
		.coach-settings summary {
			font-size: 11px;
			padding: 8px;
		}
		.math-transcript {
			padding: 24px 18px;
		}
		.math-message {
			grid-template-columns: 24px minmax(0, 1fr);
			gap: 10px;
			margin-bottom: 24px;
		}
		.message-avatar {
			width: 24px;
			height: 24px;
		}
		.math-message.student {
			margin-left: 34px;
			padding: 12px 16px;
		}
		.math-prose {
			font-size: 14px;
			line-height: 1.8;
		}
		.math-prose :global(h3) {
			font-size: 19px;
		}
		.math-composer {
			padding: 12px 16px max(12px, env(safe-area-inset-bottom));
		}
		.math-composer label {
			font-size: 10px;
		}
		.math-composer small {
			font-size: 9px;
		}
		.math-composer :global(textarea) {
			min-height: 56px;
			font-size: 16px;
		}
		.math-welcome h2 {
			font-size: 34px;
		}
		.math-starters {
			grid-template-columns: 1fr;
		}
	}
</style>
