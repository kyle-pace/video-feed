// Loads a section's videos: every channel in it, merged into one list, newest first.
import type { Section } from '../data/channels';
import { fetchChannel, type Video } from './feed';

export type Listing = Video & { channel: string; channelId: string };

export async function loadSection(section: Section, perChannel = 15): Promise<Listing[]> {
  const lists = await Promise.all(
    section.channels.map(async (c) =>
      (await fetchChannel(c.id, perChannel)).map((v) => ({ ...v, channel: c.name, channelId: c.id })),
    ),
  );
  return lists.flat().sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
}

export const thumb = (id: string) => `https://i.ytimg.com/vi_webp/${id}/mqdefault.webp`;
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

const day = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'America/Los_Angeles' });
export const dated = (iso: string) => day.format(new Date(iso));
