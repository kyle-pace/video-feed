// The channels on Music feed, picked by hand. This file is the whole curation: add a
// channel by adding a line to a section. The id is the channel's YouTube id (starts with
// "UC"); find it on the channel's page or in its RSS link.
//
// Live streams are listed by video id, because a 24/7 stream is one long video. If a
// channel restarts a stream, it gets a new id and its tile here needs the new one.

export type Channel = { id: string; name: string };
export type Stream = { id: string; title: string; channel: string };
export type Section = {
  slug: string;
  name: string;
  /** 24/7 live streams, shown as the on-air strip. */
  streams?: Stream[];
  /** Single videos Kyle picked by hand (a set he loves), shown as big tiles above the listings. */
  picks?: Stream[];
  channels: Channel[];
};

export const sections: Section[] = [
  {
    slug: 'listen',
    name: 'Listen',
    streams: [
      { id: '4xDzrJKXOOY', title: 'Synthwave radio', channel: 'Lofi Girl' },
      { id: 'rFZHOHl-L8A', title: 'Lofi hip hop radio', channel: 'Lofi Girl' },
      { id: 'GSfT7H87zq4', title: 'Synth ambient radio', channel: 'Lofi Girl' },
      { id: 'E2vONfzoyRI', title: 'Jazz lofi radio', channel: 'Lofi Girl' },
      { id: '4t4AQ15yj1M', title: 'Christmas lofi radio', channel: 'Lofi Girl' },
    ],
    channels: [
      { id: 'UChWFSVCmxh3VnQGyDfhPgGw', name: 'Yawaraka Jazz' },
      { id: 'UCdkkQvJoB0kGgYHCYwSkdww', name: 'Louie Zong' },
      { id: 'UCh9y1HSLVkZJdk0MYznBraw', name: 'Jon Batiste' },
    ],
  },
  {
    slug: 'dj-sets',
    name: 'DJ sets',
    picks: [
      { id: 'QqUBoYmFyKI', title: 'Electronic mix with Japanese dyers', channel: 'Login.jp' },
      { id: 'f6jBSMP7uc8', title: 'The Nujabes Mix, live covers', channel: 'OMA' },
    ],
    channels: [
      { id: 'UCGBpxWJr9FNOcFYA5GkKrMg', name: 'Boiler Room' },
      { id: 'UCPKT_csvP72boVX0XrMtagQ', name: 'Cercle' },
      { id: 'UCJOtExbMu0RqIdiE4nMUPxQ', name: 'The Lot Radio' },
      { id: 'UCEmQRq5bxIUNGvAWj41AoaA', name: 'Login.jp' },
    ],
  },
  {
    slug: 'sessions',
    name: 'Live sessions',
    channels: [
      { id: 'UC3I2GFN_F8WudD_2jUZbojA', name: 'KEXP' },
      { id: 'UC4eYXhJI4-7wSWc8UNRwD4A', name: 'NPR Music' },
      { id: 'UC2Qw1dzXDBAZPwS7zm37g8g', name: 'COLORS' },
    ],
  },
  {
    slug: 'learn-music',
    name: 'Learn music',
    channels: [{ id: 'UCFIvZYZp70IIrytPaF1eJrA', name: 'Jon Makes Beats' }],
  },
];

/** Sections that used to be here. Their old addresses send people to the front page. */
export const retired = ['cooking', 'coffee'];
