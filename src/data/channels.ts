// The channels on Video feed, picked by hand. This file is the whole curation: add a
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
  streams?: Stream[];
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
    slug: 'learn-music',
    name: 'Learn music',
    channels: [{ id: 'UCFIvZYZp70IIrytPaF1eJrA', name: 'Jon Makes Beats' }],
  },
  {
    slug: 'cooking',
    name: 'Cooking',
    channels: [
      { id: 'UCqqJQ_cXSat0KIAVfIfKkVA', name: 'J. Kenji López-Alt' },
      { id: 'UC54SLBnD5k5U3Q6N__UjbAw', name: 'Chinese Cooking Demystified' },
      { id: 'UC27C_HWo-UmKkdWGsRJZ8EA', name: 'Pailin’s Kitchen' },
      { id: 'UCsIF9vk-I_PV1P-ShDFA84A', name: 'Made With Lau' },
      { id: 'UC8gFadPgK2r1ndqLI04Xvvw', name: 'Maangchi' },
      { id: 'UCs_G1H3cQ6m7vEoViij41Xw', name: 'The Woks of Life' },
      { id: 'UCICdNqyJqyHB3_uDVtmFhPA', name: 'Cook Well w/ Ethan Chlebowski' },
    ],
  },
  {
    slug: 'coffee',
    name: 'Coffee',
    channels: [
      { id: 'UCMb0O2CdPBNi-QqPk5T3gsQ', name: 'James Hoffmann' },
      { id: 'UCEkuogE57xac9EPZ3EZwWIg', name: 'Morgan Eckroth' },
      { id: 'UC9VhfQi-D-7morDdwjVcJPA', name: 'Seattle Coffee Gear' },
    ],
  },
];
