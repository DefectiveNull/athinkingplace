# A Thinking Place: site

SvelteKit 3 + Svelte 5, built to static files. Design reference: `../design/` (the "A Thinking Place — Page Designs" canvas).

## Commands

| | |
|---|---|
| `npm run dev` | Live site at http://localhost:5173 while you write. Shows drafts. |
| `npm run build` | Builds the finished site into `build/`. |
| `npm run serve` | Serves `build/` with Vercel's `serve` at http://localhost:3000. |
| `npm test` | Build, then serve. |

## Writing a post

1. Copy `../articles/_template.md` to `../articles/my-post.md`. The file name is the post's link: `/#my-post` opens it.
2. Fill in the front matter: `title`, `date` (YYYY-MM-DD), `category` (`essay` or `note`, the tag on the post), `summary`, optional `image` + `imageAlt`.
3. Put pictures in `../articles/images/` and refer to them as `images/name.jpg`, in the front matter or in the text.
4. `draft: true` keeps a post out of the built site; it still shows in `npm run dev` with a Draft tag.

Files starting with `_` are never published. The `sample-*.md` posts are for testing: delete them when real posts exist.

## Projects

`/projects` is an "under construction" page for now (`src/routes/projects/+page.svelte`).

There are no post pages: every post opens in place on the feed. The About page (`content/about.md`) is the one full page.

## Where things are

- `src/app.css`: colors, fonts and the styling for post text.
- `src/lib/PostCard.svelte`: one post, closed (21:9 image) and open (16:9 image, full text).
- `src/lib/server/posts.js`: reads `../articles/*.md`.
- `src/routes/`: `/` (Articles), `/projects` (Projects), `/about`.
