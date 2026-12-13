// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// This lab lives at kylepace.dev/videos/. It's its own Worker, mounted on that path by
// the routes in wrangler.jsonc; the hub (kyle-pace/kylepace.dev) serves everything else
// on the domain, including the favicon, robots.txt and the privacy page.
// Everything this site serves sits under /videos/: pages in src/pages/videos/,
// public files in public/videos/, and built assets at /videos/_astro/. (Astro's
// `base` option isn't used: with the Cloudflare adapter it serves files from the wrong
// folder.)
export default defineConfig({
  site: 'https://kylepace.dev',
  build: { assets: 'videos/_astro' },
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
});
