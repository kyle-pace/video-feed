// Reads a channel's newest videos from YouTube's public RSS feed
// (www.youtube.com/feeds/videos.xml?channel_id=...). No API key, no account.
//
// This runs in the Worker, so the visitor's browser never talks to YouTube until they
// press play. The feed is Atom XML; Workers have no DOMParser, so it's read with small
// regular expressions over each <entry>. One broken entry is skipped, never the feed.

export type Video = { id: string; title: string; published: string };

const FEED = 'https://www.youtube.com/feeds/videos.xml?channel_id=';

const entities: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };

function decode(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (whole, code: string) => {
    if (code[0] === '#') {
      const n = code[1].toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : whole;
    }
    return entities[code] ?? whole;
  });
}

/** Turns a feed's XML into videos, newest first. Bad entries are skipped. */
export function parseFeed(xml: string, limit = 8): Video[] {
  const videos: Video[] = [];
  for (const [, entry] of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = entry.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1];
    const title = entry.match(/<title>([\s\S]*?)<\/title>/)?.[1];
    const published = entry.match(/<published>([^<]+)<\/published>/)?.[1];
    if (!id || !title || !published || Number.isNaN(Date.parse(published))) {
      console.warn('video-feed: skipped an entry it could not read');
      continue;
    }
    videos.push({ id, title: decode(title.trim()), published });
  }
  return videos
    .sort((a, b) => Date.parse(b.published) - Date.parse(a.published))
    .slice(0, limit);
}

/**
 * Fetches one channel. Cloudflare keeps each feed in its cache for 30 minutes, so most
 * page loads never reach YouTube. A failed channel comes back empty; the page still loads.
 */
export async function fetchChannel(channelId: string, limit?: number): Promise<Video[]> {
  try {
    const res = await fetch(FEED + encodeURIComponent(channelId), {
      cf: { cacheTtl: 1800, cacheEverything: true },
    } as RequestInit);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parseFeed(await res.text(), limit);
  } catch (err) {
    console.warn(`video-feed: channel ${channelId} failed`, err);
    // Only in `npm run dev`: show saved real videos when YouTube can't be reached, so the
    // layout can be checked offline. This branch isn't in the live build.
    if (import.meta.env.DEV) return sample(channelId);
    return [];
  }
}

async function sample(channelId: string): Promise<Video[]> {
  const { default: rows } = await import('../../test/fixtures/sample.json');
  return ((rows as Record<string, string[][]>)[channelId] ?? []).map(([id, published, title]) => ({
    id,
    title,
    published: `${published}T18:00:00Z`,
  }));
}
