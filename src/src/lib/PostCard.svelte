<script>
	import { tick } from 'svelte';

	/** @type {{ post: any, open?: boolean }} */
	// undefined until the post is first opened; treated as closed.
	let { post, open = $bindable() } = $props();

	let card;

	const dateLabel = $derived(
		new Date(`${post.date}T00:00:00Z`).toLocaleDateString('en-US', {
			month: 'short',
			day: 'numeric',
			year: 'numeric',
			timeZone: 'UTC'
		})
	);

	function setHash(value) {
		const url = new URL(location.href);
		url.hash = value;
		history.replaceState(history.state, '', url);
	}

	function toggle() {
		open = !open;
		setHash(open ? post.slug : '');
	}

	async function close() {
		open = false;
		setHash('');
		await tick();
		// Keep the reader where the post was instead of somewhere far below it.
		if (card.getBoundingClientRect().top < 0) card.scrollIntoView({ block: 'start' });
	}
</script>

<article id={post.slug} class="card" class:open bind:this={card}>
	<button class="head" type="button" aria-expanded={Boolean(open)} aria-controls="{post.slug}-body" onclick={toggle}>
		{#if post.image}
			<span class="image">
				<img src={post.image} alt={post.imageAlt} loading="lazy" />
			</span>
		{/if}
		<span class="text">
			<span class="meta label">
				<span class="tag">{post.kind}</span>
				<time datetime={post.date}>{dateLabel}</time>
				<span>{post.minutes} min read</span>
				{#if post.draft}<span class="tag draft">Draft</span>{/if}
			</span>
			<span class="title">{post.title}</span>
			{#if post.summary}<span class="summary">{post.summary}</span>{/if}
			{#if !open}<span class="more label">Read the post ↓</span>{/if}
		</span>
	</button>

	{#if open}
		<div class="body" id="{post.slug}-body">
			<div class="rule"></div>
			<div class="prose">{@html post.html}</div>
			<button class="close label" type="button" onclick={close}>Close post ↑</button>
		</div>
	{/if}
</article>

<style>
	.card {
		background: var(--primary);
		border: 1px solid var(--highlight);
		border-radius: 10px;
		overflow: hidden;
		scroll-margin-top: 24px;
	}
	.head {
		all: unset;
		box-sizing: border-box;
		display: flex;
		flex-direction: column;
		width: 100%;
		cursor: pointer;
	}
	.head:focus-visible {
		outline: 2px solid var(--text);
		outline-offset: -3px;
	}
	.image {
		position: relative;
		display: block;
		aspect-ratio: 21 / 9;
		background: var(--bg);
	}
	.open .image {
		aspect-ratio: 16 / 9;
	}
	.image img {
		/* Out of the layout, so the photo can never stretch the 21:9 / 16:9 frame. */
		position: absolute;
		inset: 0;
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.text {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 28px 32px 32px;
	}
	.open .text {
		padding: 40px 48px 36px;
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 8px 18px;
		font-size: 12px;
	}
	.draft {
		background: transparent;
		outline: 1px dashed var(--text);
	}
	.title {
		font-size: 30px;
		line-height: 1.12;
		font-weight: 700;
		letter-spacing: -0.02em;
	}
	.open .title {
		max-width: 900px;
		font-size: 44px;
	}
	.summary {
		max-width: var(--measure);
		font-size: 18px;
		line-height: 1.55;
		font-weight: 300;
	}
	.more {
		margin-top: 6px;
		text-decoration: underline;
		text-decoration-color: var(--highlight);
		text-decoration-thickness: 2px;
		text-underline-offset: 5px;
	}
	.body {
		padding: 0 48px 48px;
	}
	.rule {
		height: 1px;
		background: var(--highlight);
		margin-bottom: 32px;
	}
	.close {
		margin-top: 40px;
		min-height: 44px;
		padding: 0 20px;
		background: var(--bg);
		color: var(--text);
		border: 0;
		border-radius: 6px;
		font-family: var(--font);
		cursor: pointer;
	}
	@media (max-width: 600px) {
		.text,
		.open .text {
			padding: 24px 20px 28px;
		}
		.body {
			padding: 0 20px 32px;
		}
		.title {
			font-size: 26px;
		}
		.open .title {
			font-size: 32px;
		}
	}
</style>
