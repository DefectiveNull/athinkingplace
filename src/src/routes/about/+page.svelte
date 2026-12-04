<script>
	let { data } = $props();
</script>

<svelte:head>
	<title>{data.title} · A Thinking Place</title>
</svelte:head>

<!-- The one full page on the site. -->
<main>
	<h1>{data.title}</h1>
	<div class="prose">{@html data.html}</div>
</main>

<style>
	main {
		max-width: var(--page);
		margin: 0 auto;
		padding: 88px 24px 96px;
	}
	h1 {
		margin: 0 0 48px;
		font-size: clamp(38px, 6vw, 56px);
		line-height: 1.08;
		font-weight: 700;
		letter-spacing: -0.025em;
	}
</style>
