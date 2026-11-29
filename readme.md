# Letterboxd Diary Embed

This project is archived. Use [PosterBoi](https://lb.sayed.app/) to generate and download a Letterboxd poster wall. The maintained source lives in the [PosterBoi repository](https://github.com/abusayed0206/posterboi), alongside the [current diary API documentation](https://github.com/abusayed0206/posterboi/blob/main/API.md).

This Worker rendered an embeddable HTML grid for [Film Page Screenshot](https://github.com/abusayed0206/film-page-screenshot).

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
