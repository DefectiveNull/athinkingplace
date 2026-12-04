import { dev } from '$app/env';
import { parse, resolveImage } from './markdown.js';

// Every .md file directly in ../articles is a post.
// Files starting with "_" are skipped.
const sources = {
	articles: import.meta.glob('../../../../articles/*.md', {
		eager: true,
		query: '?raw',
		import: 'default'
	})
};

/** The tag each folder allows, and the one used when a post names none. */
const KINDS = {
	articles: { allowed: ['essay', 'note'], fallback: 'essay' }
};

/** "2026-12-03" or a Date -> "2026-12-03", read as a calendar day, not a time. */
function isoDay(value, file) {
	const d = value instanceof Date ? value : new Date(`${value}T00:00:00Z`);
	if (Number.isNaN(d.getTime())) throw new Error(`${file}: "date" must look like 2026-12-03`);
	return d.toISOString().slice(0, 10);
}

/**
 * All published posts in a folder, newest first.
 * @param {'articles'} folder
 */
export function getPosts(folder) {
	const { allowed, fallback } = KINDS[folder];
	const posts = [];

	for (const [path, source] of Object.entries(sources[folder])) {
		const file = `${folder}/${path.split('/').pop()}`;
		if (file.split('/')[1].startsWith('_')) continue;

		const { data, content, html } = parse(source, folder);
		if (data.draft && !dev) continue;

		if (!data.title) throw new Error(`${file}: missing "title" in front matter`);
		if (!data.date) throw new Error(`${file}: missing "date" in front matter`);
		const kind = String(data.category ?? fallback).toLowerCase();
		if (!allowed.includes(kind)) throw new Error(`${file}: "category" must be one of ${allowed.join(', ')}`);

		const words = content.trim().split(/\s+/).filter(Boolean).length;

		posts.push({
			slug: path.split('/').pop().replace(/\.md$/, ''),
			title: String(data.title),
			date: isoDay(data.date, file),
			kind,
			summary: data.summary ? String(data.summary) : '',
			image: data.image ? resolveImage(data.image, folder) : null,
			imageAlt: data.imageAlt ? String(data.imageAlt) : '',
			draft: Boolean(data.draft),
			minutes: Math.max(1, Math.round(words / 220)),
			html
		});
	}

	return posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
