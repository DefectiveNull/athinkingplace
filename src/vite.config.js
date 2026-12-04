import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			// 404.html: GitHub Pages shows it for any address that doesn't exist.
			adapter: adapter({ fallback: '404.html' }),
			paths: {
				// GitHub Pages serves the site under /athinkingplace; locally it runs at /.
				// Set by .github/workflows/deploy.yml.
				base: process.env.BASE_PATH ?? ''
			}
		})
	],
	build: {
		// Always ship post images as their own files, never inlined into the page.
		assetsInlineLimit: 0
	},
	server: {
		// Posts live in ../articles, outside this project folder.
		fs: { allow: ['..'] }
	}
});
