<svelte:head>
	<title>Projects · A Thinking Place</title>
</svelte:head>

<main>
	<h1>Projects</h1>
	<div class="sign" role="status">
		<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
			<path d="M24 6 3 42h42L24 6Z" />
			<path d="M24 19v10" />
			<path d="M24 35v.5" />
		</svg>
		<p class="label">Under construction</p>
		<p class="note">Nothing to show here yet.</p>
	</div>
</main>

<style>
	main {
		max-width: var(--content);
		margin: 0 auto;
		padding: 80px 24px 96px;
	}
	h1 {
		margin: 0 0 56px;
		font-size: clamp(40px, 6vw, 64px);
		line-height: 1.04;
		font-weight: 700;
		letter-spacing: -0.03em;
	}
	.sign {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 12px;
		padding: 64px 24px;
		background: var(--primary);
		border: 1px dashed var(--highlight);
		border-radius: 10px;
		text-align: center;
	}
	.sign p {
		margin: 0;
	}
	.label {
		margin-top: 8px !important;
		font-size: 15px;
	}
	.note {
		font-size: 18px;
		font-weight: 300;
	}
</style>
