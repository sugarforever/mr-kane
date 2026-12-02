<script lang="ts">
	import { onDestroy, onMount, tick } from 'svelte';
	import { ArrowUp, X } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { Textarea } from '$lib/components/ui/textarea/index.js';
	import { sendMathTurn } from '$lib/client/math';
	import { renderMathMarkdown } from '$lib/math-markdown';
	import type { MathSession } from '$lib/math';
	import type { StudyProgress } from '$lib/study-stream';

	let {
		session = $bindable(),
		draft = $bindable(),
		configured,
		title,
		close,
	}: {
		session: MathSession;
		draft: string;
		configured: boolean;
		title: string;
		close: () => void;
	} = $props();

	let notice = $state('');
	let busy = $state(false);
	let progress = $state<StudyProgress | null>(null);
	let transcript: HTMLDivElement;
	let controller: AbortController | undefined;
	onDestroy(() => controller?.abort());
	onMount(() => {
		void scroll(true);
	});

	function messageHtml(message: string) {
		return renderMathMarkdown(message, {
			classroomSession: session.knowledgeBundleId
				? { bundleId: session.knowledgeBundleId, sessionId: session.id }
				: undefined,
		});
	}

	async function scroll(force = false) {
		const following =
			transcript.scrollHeight - transcript.scrollTop - transcript.clientHeight <
			72;
		await tick();
		if (force || following) transcript.scrollTop = transcript.scrollHeight;
	}

	async function send() {
		const message = session.pending?.message ?? draft.trim();
		if (busy || !configured || !message) return;
		const id = session.id;
		const turn = session.pending ?? { id: crypto.randomUUID(), message };
		const usedDraft = !session.pending || draft.trim() === message;
		if (usedDraft) draft = '';
		session = { ...session, pending: turn };
		notice = '';
		busy = true;
		controller = new AbortController();
		const { signal } = controller;
		void scroll(true);
		try {
			const updated = await sendMathTurn(
				id,
				turn,
				(event) => {
					void scroll();
					progress = event;
				},
				signal,
			);
			if (signal.aborted) return;
			void scroll();
			session = updated;
		} catch (error) {
			if (!signal.aborted) notice = (error as Error).message;
		} finally {
			progress = null;
			busy = false;
			controller = undefined;
		}
	}

	async function editPending() {
		const pending = session.pending;
		if (!pending || busy) return;
		busy = true;
		controller = new AbortController();
		const { signal } = controller;
		try {
			const response = await fetch(`/api/math/sessions/${session.id}`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ action: 'discard', requestId: pending.id }),
				signal,
			});
			const result = await response.json();
			if (!response.ok) throw new Error(result.message ?? 'Please try again.');
			if (signal.aborted) return;
			session = result;
			draft = pending.message;
			notice = '';
		} catch (error) {
			if (!signal.aborted) notice = (error as Error).message;
		} finally {
			busy = false;
			controller = undefined;
		}
	}
</script>

<header>
	<div>
		<h2 id="reader-coach-title" tabindex="-1">Classroom coach</h2>
		<p>{title}</p>
	</div>
	<Button
		variant="ghost"
		size="icon"
		onclick={close}
		aria-label="Close classroom coach"
	>
		<X class="size-4" />
	</Button>
</header>

<div
	class="transcript"
	bind:this={transcript}
	role="log"
	aria-label="Coach conversation"
	aria-busy={busy}
>
	{#each session.messages as message}
		<div class="message" class:student={message.role === 'user'}>
			<strong>{message.role === 'user' ? 'You' : 'Mr. Kane'}</strong>
			<div class="message-body">{@html messageHtml(message.content)}</div>
		</div>
	{/each}
	{#if session.pending}
		<div class="message student">
			<strong>You</strong>
			<p>{session.pending.message}</p>
		</div>
	{/if}
	{#if progress?.reply}
		<div class="message">
			<strong>Mr. Kane</strong>
			<div class="message-body">{@html messageHtml(progress.reply)}</div>
		</div>
	{:else if busy && session.pending}
		<p class="notice" role="status">Thinking through your request…</p>
	{/if}
</div>

{#if notice}<p class="notice" role="alert">{notice}</p>{/if}
{#if session.pending && !busy}
	<div class="retry">
		<Button variant="outline" onclick={send} disabled={!configured}
			>Retry message</Button
		>
		<Button variant="ghost" onclick={editPending}>Edit message</Button>
	</div>
{/if}
{#if !configured}
	<p class="notice">
		Connect an AI provider in Settings to chat with the coach.
	</p>
{/if}
<form
	onsubmit={(event) => {
		event.preventDefault();
		void send();
	}}
>
	<label for="reader-coach-message" class="sr-only"
		>Message the classroom coach</label
	>
	<Textarea
		id="reader-coach-message"
		bind:value={draft}
		rows={3}
		maxlength={6000}
		placeholder="Ask about this material…"
		disabled={!configured || busy || !!session.pending}
		onkeydown={(event) => {
			if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
				event.preventDefault();
				void send();
			}
		}}
	/>
	<Button
		type="submit"
		size="icon"
		aria-label="Send coach message"
		disabled={!configured || busy || !!session.pending || !draft.trim()}
	>
		<ArrowUp class="size-4" />
	</Button>
</form>

<style>
	header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 0.75rem;
		padding: 1rem;
		border-bottom: 1px solid var(--separator);
	}
	h2 {
		font-family: var(--font-heading);
		font-size: 1.15rem;
		font-weight: 650;
	}
	header p,
	.notice {
		color: var(--muted-foreground);
		font-size: 0.8rem;
		line-height: 1.45;
	}
	.transcript {
		flex: 1 1 auto;
		min-height: 0;
		overflow: auto;
		overscroll-behavior: contain;
		padding: 1rem;
	}
	.message {
		display: grid;
		gap: 0.35rem;
		margin-bottom: 1rem;
		font-size: 0.875rem;
		overflow-wrap: anywhere;
	}
	.message strong {
		font-size: 0.75rem;
	}
	.student {
		background: var(--muted);
		border-radius: 0.65rem;
		padding: 0.7rem 0.8rem;
	}
	.student > p {
		white-space: pre-wrap;
	}
	.message-body :global(p + p),
	.message-body :global(h2),
	.message-body :global(h3) {
		margin-top: 0.75rem;
	}
	.message-body :global(h1),
	.message-body :global(h2),
	.message-body :global(h3) {
		font-weight: 650;
	}
	.message-body :global(a) {
		text-decoration: underline;
	}
	.message-body :global(ul),
	.message-body :global(ol) {
		list-style: revert;
		padding-inline-start: 1.25rem;
	}
	.message-body :global(.katex-display),
	.message-body :global(pre) {
		overflow: auto;
	}
	form,
	.retry {
		display: flex;
		align-items: flex-end;
		gap: 0.5rem;
		padding: 0.75rem 1rem;
	}
	form {
		border-top: 1px solid var(--separator);
	}
	form :global(textarea) {
		max-height: 8rem;
	}
	.notice {
		padding: 0.4rem 1rem;
	}
	.transcript .notice {
		padding-inline: 0;
	}
</style>
