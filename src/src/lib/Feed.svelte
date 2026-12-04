<script>
	import { onMount, tick } from 'svelte';
	import PostCard from './PostCard.svelte';

	let { posts } = $props();

	/** Which posts are expanded, by slug. Several can be open at once. */
	let open = $state({});

	// A link like /#my-post opens that post and scrolls to it.
	async function openFromHash() {
		const slug = decodeURIComponent(location.hash.slice(1));
		if (!slug || !posts.some((p) => p.slug === slug)) return;
		open[slug] = true;
		await tick();
		document.getElementById(slug)?.scrollIntoView({ block: 'start' });
	}

	onMount(() => {
		openFromHash();
		addEventListener('hashchange', openFromHash);
		return () => removeEventListener('hashchange', openFromHash);
	});
</script>

{#if posts.length}
	<div class="feed">
		{#each posts as post (post.slug)}
			<PostCard {post} bind:open={open[post.slug]} />
		{/each}
	</div>
{:else}
	<p class="empty">Nothing here yet.</p>
{/if}

<style>
	.feed {
		display: flex;
		flex-direction: column;
		gap: 32px;
	}
	.empty {
		font-size: 19px;
		font-weight: 300;
	}
</style>
