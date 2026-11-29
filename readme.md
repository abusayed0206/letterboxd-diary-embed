# Letterboxd Diary Embed

A Cloudflare Worker that renders a Letterboxd diary as an embeddable grid of posters.

- [PosterBoi](https://lb.sayed.app/u/abusayed) is the interactive poster-wall site. Legacy links such as `https://lb.sayed.app/?username=abusayed` redirect there.
- [Film Page Screenshot](https://github.com/abusayed0206/film-page-screenshot) captures the [embed Worker's poster grid](https://letterboxd-embed.lrsayed.workers.dev/?username=abusayed) for its daily image.

## Local development

Use Node.js 22.12 or later.

```sh
npm ci
npm run check
npm run dev
```

Open `http://localhost:8787/?username=abusayed&test=false` to render the bundled fixture. On the embed Worker, `?username=abusayed` returns HTML, `?username=abusayed&raw=true` returns the parsed RSS feed as JSON, and `nocache=false` bypasses the HTML cache. Successful HTML responses are cached for one hour.

Run `npm run deploy -- --dry-run` to check the Worker bundle before deploying with `npm run deploy`. To invalidate a single user's cached grid, use `bash bin/flush_diary_cache_local.sh <username>` or `bash bin/flush_diary_cache_prod.sh <username>`.

Based on [timciep/letterboxd-diary-embed](https://github.com/timciep/letterboxd-diary-embed).
