<script>
	import '../app.css';
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	let { children } = $props();

	const nav = [
		{ href: resolve('/'), label: 'Articles' },
		{ href: resolve('/projects'), label: 'Projects' },
		{ href: resolve('/about'), label: 'About' }
	];
</script>

<header>
	<div class="bar">
		<a class="site" href={resolve('/')}>A Thinking Place</a>
		<nav aria-label="Main">
			{#each nav as item}
				<a
					class="label"
					href={item.href}
					aria-current={page.url.pathname === item.href ? 'page' : undefined}>{item.label}</a
				>
			{/each}
		</nav>
	</div>
</header>

{@render children()}

<footer>
	<div class="bar label">
		<span>A Thinking Place</span>
	</div>
</footer>

<style>
	header {
		border-bottom: 1px solid var(--primary);
	}
	footer {
		border-top: 1px solid var(--primary);
	}
	.bar {
		max-width: var(--page);
		margin: 0 auto;
		padding: 28px 24px;
		display: flex;
		flex-wrap: wrap;
		gap: 16px;
		justify-content: space-between;
		align-items: center;
	}
	footer .bar {
		padding-bottom: 48px;
		font-weight: 400;
		text-transform: none;
		letter-spacing: 0;
	}
	.site {
		font-size: 21px;
		font-weight: 700;
		text-decoration: none;
		letter-spacing: -0.01em;
	}
	nav {
		display: flex;
		gap: 28px;
	}
	nav a {
		text-decoration: none;
	}
	nav a[aria-current='page'] {
		text-decoration: underline;
		text-decoration-color: var(--highlight);
	}
</style>
