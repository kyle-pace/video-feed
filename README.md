# Video feed

Live music streams and new videos from the YouTube channels Kyle picked.

Live at [kylepace.dev/watch/](https://kylepace.dev/watch/), one of the labs on [kylepace.dev](https://kylepace.dev/labs/).

## What it does

A YouTube homepage with only the channels Kyle picked. The front page (/watch/) has the 24/7 live music streams (the on-air strip) and a preview of each section. Each section (Listen, Learn music, Cooking, Coffee) has its own page at /watch/<section>/ listing every channel in it, newest first. Press play and it plays in the screen on the page, from YouTube's privacy-enhanced player.

- **The curation** is one file: `src/data/channels.ts`. Add a channel by adding a line.
- **The data** comes from each channel's public RSS feed, read by the Worker when the page is opened (`src/lib/feed.ts`), cached 30 minutes per feed and 15 minutes per page. No API key.
- **Outside hosts** (approved 2026-12-13): `www.youtube.com` (feeds, server side), `www.youtube-nocookie.com` (player, on play), `i.ytimg.com` (thumbnails). See `.agents/allowed-hosts.txt`.


## Working on it

```sh
npm install
npm run dev      # local site at localhost:4321/watch/
npm run build    # must pass before pushing
npm run check    # accessibility, sideways scrolling, JavaScript weight, screenshots
npm run og       # re-render the share cards from design/og*.html
npm test         # the feed reader against saved real and broken feeds
```

`main` deploys to Cloudflare automatically. How it's put together, and the rules it follows, are in [AGENTS.md](AGENTS.md).
