import matter from 'gray-matter';
import { Marked } from 'marked';

/**
 * Pictures that sit next to the markdown files in ../articles.
 * Vite copies each one into the build and gives back its final URL.
 */
const images = import.meta.glob('../../../../articles/**/*.{jpg,jpeg,png,webp,avif,gif,svg}', {
	eager: true,
	query: '?url',
	import: 'default'
});

/** Maps "articles/images/foo.jpg" to its built URL. */
const imageUrls = new Map(
	Object.entries(images).map(([path, url]) => [path.replace(/^(\.\.\/)+/, ''), url])
);

/**
 * Resolves an image path written in a post ("images/a.jpg" or "./images/a.jpg"),
 * relative to the post's own folder.
 */
export function resolveImage(src, folder = 'articles') {
	if (!src || /^(https?:)?\/\//.test(src) || src.startsWith('/')) return src;
	const key = `${folder}/${src.replace(/^\.\//, '')}`;
	const url = imageUrls.get(key);
	if (!url) throw new Error(`Image not found: ${key}`);
	return url;
}

/** Splits front matter from the body and renders the body to HTML. */
export function parse(source, folder = 'articles') {
	const marked = new Marked({
		gfm: true,
		walkTokens(token) {
			if (token.type === 'image') token.href = resolveImage(token.href, folder);
		}
	});
	const { data, content } = matter(source);
	return { data, content, html: marked.parse(content) };
}
