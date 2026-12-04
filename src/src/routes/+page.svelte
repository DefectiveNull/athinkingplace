<script>
	import Feed from '#lib/Feed.svelte';

	let { data } = $props();
</script>

<svelte:head>
	<title>A Thinking Place</title>
	<meta name="description" content="Philosophy needs time to understand" />
</svelte:head>

<main>
	<section class="intro">
		<h1>A Place to Read</h1>
		<p>Philosophy needs time to understand</p>
	</section>
	<Feed posts={data.posts} />
</main>

<style>
	main {
		max-width: var(--content);
		margin: 0 auto;
		padding: 80px 24px 96px;
	}
	.intro {
		margin-bottom: 56px;
	}
	h1 {
		margin: 0;
		font-size: clamp(40px, 6vw, 64px);
		line-height: 1.04;
		font-weight: 700;
		letter-spacing: -0.03em;
	}
	p {
		margin: 20px 0 0;
		font-size: 21px;
		line-height: 1.5;
		font-weight: 300;
	}
</style>
