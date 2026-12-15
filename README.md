# Music feed

DJ sets, live sessions and 24/7 music streams from the YouTube channels Kyle picked, plus a Radio dial of places to listen beyond YouTube. (It started as Video feed, with cooking and coffee too; on 2026-12-15 it became music only.)

Live at [kylepace.dev/watch/](https://kylepace.dev/watch/), one of the labs on [kylepace.dev](https://kylepace.dev/labs/).

## What it does

A music homepage with only what Kyle picked. The front page (/watch/) has the 24/7 live music streams (the on-air strip) and a preview of each section. Each section (Listen, DJ sets, Live sessions, Learn music) has its own page at /watch/<section>/ listing every channel in it, newest first, with any single sets Kyle picked by hand on top. The old Cooking and Coffee addresses send people to the front page. The Radio dial (/watch/radio/) is a static list of stations and mix archives on the web (Radio Garden, KEXP, NTS and more), plain links out. Press play and it plays in the screen on the page, from YouTube's privacy-enhanced player.

- **The curation** is two files: `src/data/channels.ts` (channels, live streams and picked sets) and `src/data/stations.ts` (the Radio dial). Add one by adding a line.
- **Events:** `Played Stream` and `Played Video` (with `picked: true` for a picked set), and `Opened Station` (`station`, `band`) on the Radio dial.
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
