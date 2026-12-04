import { parse } from '#lib/server/markdown.js';
import source from '../../../content/about.md?raw';

export function load() {
	const { data, html } = parse(source);
	return { title: data.title ?? 'About', html };
}
