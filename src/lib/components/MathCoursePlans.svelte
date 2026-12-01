<script lang="ts">
	import { Button } from '$lib/components/ui/button/index.js';
	import { courseCatalog, type CoursePlan } from '$lib/math-courses';
	let {
		plans = [],
		disabled = false,
		onStudy,
		onLesson,
		showPlanning = true,
		spacious = false,
	}: {
		plans?: CoursePlan[];
		disabled?: boolean;
		onStudy: (message: string) => void;
		showPlanning?: boolean;
		spacious?: boolean;
		onLesson?: (planId: string, courseId: string) => void;
	} = $props();
	const label = (value: string) => value.replaceAll('-', ' ');
</script>

<section aria-label="Learning plans" class="course-plans" class:spacious>
	<h2>{spacious ? 'Your lesson path' : 'Learning plans'}</h2>
	{#if showPlanning}<details open={!plans.length}>
			<summary>Start a domain plan</summary>
			<div class="actions">
				{#each courseCatalog.slice(0, 4) as domain}
					<Button
						variant="outline"
						size="sm"
						{disabled}
						onclick={() =>
							onStudy(
								`Create an AoPS chapter-based learning plan for ${domain.title}. Use my existing background and progress; show me the plan and help me choose a starting point.`,
							)}>{domain.title}</Button
					>
				{/each}
			</div>
		</details>
		<Button
			variant="ghost"
			size="sm"
			{disabled}
			onclick={() =>
				onStudy(
					'Use the course planning skill to create or update my learning plan from this conversation and synchronize progress. Cite actual attempts, keep hinted work distinct from independent evidence, and show what remains unverified.',
				)}>Organize plan and sync progress</Button
		>
	{/if}
	{#each plans as plan (plan.id)}
		<article>
			{#if !spacious}<h3>{plan.title}</h3>{/if}
			<p>
				{plan.lessons.filter((l) => l.status === 'completed').length} / {plan
					.lessons.length} chapters completed · {plan.lessons.filter(
					(l) => l.status === 'waived',
				).length} waived
			</p>
			<details>
				<summary>Plan revision {plan.revision}</summary>
				<p>{plan.changeReason}</p>
			</details>
			{#if !spacious && plan.lessons.some((l) => l.status === 'in-progress' || l.status === 'paused' || l.status === 'planned')}
				<Button
					size="sm"
					{disabled}
					onclick={() =>
						onLesson
							? onLesson(
									plan.id,
									(plan.lessons.find(
										(l) => l.status === 'in-progress' || l.status === 'paused',
									) ?? plan.lessons.find((l) => l.status === 'planned'))!
										.courseId,
								)
							: onStudy(
									`Continue the saved learning plan ${plan.id} (${plan.title}). Resume the current lesson and outstanding task; if none is active, start the next planned chapter.`,
								)}>Continue learning</Button
				>
			{/if}
			<ol>
				{#each plan.lessons as lesson (lesson.courseId)}
					<li class:current={lesson.status === 'in-progress'}>
						<details open={!spacious && lesson.status === 'in-progress'}>
							<summary
								>{lesson.title} <small>{label(lesson.status)}</small></summary
							>
							<p>{lesson.courseId} · {label(lesson.phase)}</p>
							{#if lesson.definition}<dl>
									<dt>Source</dt>
									<dd>{lesson.definition.source.reference}</dd>
									<dt>Scope</dt>
									<dd>{lesson.definition.scope}</dd>
									<dt>Prerequisites</dt>
									<dd>
										{lesson.definition.prerequisites.join(', ') ||
											'None specified'}
									</dd>
									<dt>Assessment</dt>
									<dd>{lesson.definition.assessment}</dd>
								</dl>{/if}
							{#if onLesson}<Button
									size="sm"
									{disabled}
									onclick={() => onLesson?.(plan.id, lesson.courseId)}
									>Open lesson conversation</Button
								>{/if}
							<ul>
								{#each lesson.objectives as objective}<li>
										{objective.description}
										{#if objective.masteryCriteria}<small
												>Mastery: {objective.masteryCriteria}</small
											>{/if}
									</li>{/each}
							</ul>
							{#if lesson.attempts.length}
								<details>
									<summary>{lesson.attempts.length} recorded attempts</summary>
									{#each lesson.attempts as attempt}
										<p>
											<strong
												>{attempt.id} · {label(attempt.support)} · {attempt.result}</strong
											><br />{attempt.exercise}
										</p>
										<blockquote>{attempt.studentAnswer}</blockquote>
										<p>{attempt.feedback}</p>
									{/each}
								</details>
							{/if}
							{#if lesson.report}
								<details>
									<summary
										>{lesson.status === 'completed'
											? 'Lesson report'
											: 'Learning summary'}</summary
									>
									<p>{lesson.report.summary}</p>
									<p><strong>Next:</strong> {lesson.report.nextStep}</p>
								</details>
							{/if}
						</details>
					</li>
				{/each}
			</ol>
		</article>
	{/each}
</section>

<style>
	.course-plans {
		display: grid;
		gap: 0.8rem;
		margin-bottom: 1.5rem;
		font-size: 0.8rem;
		line-height: 1.6;
		overflow-wrap: anywhere;
	}
	h2 {
		font-size: 1rem;
		font-weight: 600;
	}
	h3 {
		font-weight: 600;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin-block: 0.7rem;
	}
	summary {
		cursor: pointer;
	}
	article {
		border-top: 1px solid var(--separator);
		padding-top: 0.8rem;
	}
	ol,
	ul {
		padding-left: 1rem;
	}
	li {
		margin-block: 0.5rem;
	}
	small {
		display: block;
		color: var(--muted-foreground);
	}
	p {
		white-space: pre-wrap;
		margin-block: 0.5rem;
	}
	blockquote {
		border-left: 2px solid var(--separator);
		padding-left: 0.5rem;
		white-space: pre-wrap;
	}
	.spacious {
		font-size: 14px;
		gap: 12px;
	}
	.spacious > h2 {
		font-size: 20px;
	}
	.spacious article {
		border-top: 0;
		padding: 0;
	}
	.spacious article > p {
		color: var(--muted-foreground);
		font-size: 12px;
	}
	.spacious article > details {
		font-size: 12px;
		color: var(--muted-foreground);
		margin: 12px 0 24px;
	}
	.spacious ol {
		list-style: none;
		padding: 0;
		counter-reset: lesson;
		display: grid;
		gap: 12px;
	}
	.spacious ol > li {
		counter-increment: lesson;
		margin: 0;
		border: 1px solid var(--separator);
		border-radius: 14px;
		padding: 20px 22px;
		background: var(--card);
	}
	.spacious ol > li.current {
		border-left: 3px solid var(--brand-accent);
		background: var(--muted);
	}
	.spacious ol > li > details > summary {
		position: relative;
		padding-left: 38px;
		font-weight: 600;
		line-height: 1.6;
		list-style: none;
	}
	.spacious ol > li > details > summary::before {
		content: counter(lesson, decimal-leading-zero);
		position: absolute;
		left: 0;
		top: 1px;
		color: var(--muted-foreground);
		font-size: 12px;
		font-weight: 400;
	}
	.spacious ol > li > details > summary::after {
		content: '+';
		position: absolute;
		right: 0;
		top: 0;
		color: var(--muted-foreground);
	}
	.spacious ol > li > details[open] > summary::after {
		content: '−';
	}
	.spacious ol > li > details > summary {
		padding-right: 22px;
	}
	.spacious ol > li > details > summary::-webkit-details-marker {
		display: none;
	}
	.spacious summary small {
		font-weight: 400;
		font-size: 11px;
		margin-top: 5px;
		text-transform: capitalize;
	}
	.spacious dl {
		display: grid;
		gap: 8px;
		margin: 20px 0;
		font-size: 13px;
	}
	.spacious dt {
		font-size: 10px;
		text-transform: uppercase;
		letter-spacing: 1px;
		color: var(--muted-foreground);
		margin-top: 10px;
	}
	.spacious dd {
		margin: 0;
		line-height: 1.8;
	}
	.spacious ul {
		list-style: disc;
		margin: 20px 0;
		font-size: 13px;
	}
	.spacious details details {
		border-top: 1px solid var(--separator);
		padding-top: 16px;
		margin-top: 16px;
	}
	.spacious details > p {
		font-size: 12px;
		color: var(--muted-foreground);
		margin: 16px 0;
	}
	@media (max-width: 700px) {
		.spacious ol > li {
			padding: 18px 16px;
		}
	}
</style>
