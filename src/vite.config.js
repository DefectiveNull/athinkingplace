import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter()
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
