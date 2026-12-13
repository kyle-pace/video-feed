// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// This lab lives at kylepace.dev/watch/. It's its own Worker, mounted on that path by
// the routes in wrangler.jsonc; the hub (kyle-pace/kylepace.dev) serves everything else
// on the domain, including the favicon, robots.txt and the privacy page.
// Everything this site serves sits under /watch/: pages in src/pages/watch/,
// public files in public/watch/, and built assets at /watch/_astro/. (Astro's
// `base` option isn't used: with the Cloudflare adapter it serves files from the wrong
// folder.)
export default defineConfig({
  site: 'https://kylepace.dev',
  build: { assets: 'watch/_astro' },
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
});
