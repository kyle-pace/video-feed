// Places to listen to music on the web, beyond YouTube: the Radio dial page
// (/watch/radio/). Picked by hand, like the channels. These are plain links that open
// the station's own site; nothing from them loads on this page.

export type Station = { name: string; url: string; note: string };
export type Band = { slug: string; name: string; stations: Station[] };

export const bands: Band[] = [
  {
    slug: 'world',
    name: 'Tune in around the world',
    stations: [
      { name: 'Radio Garden', url: 'https://radio.garden/', note: 'Spin a globe and drop in on thousands of local radio stations, live.' },
      { name: 'Radiooooo', url: 'https://radiooooo.com/', note: 'Pick a country and a decade, and it plays what was on the radio there and then.' },
    ],
  },
  {
    slug: 'live',
    name: 'Live radio with real DJs',
    stations: [
      { name: 'KEXP', url: 'https://www.kexp.org/', note: 'Seattle’s listener-supported station, with DJs who pick every song.' },
      { name: 'NTS', url: 'https://www.nts.live/', note: 'Two live channels from London and beyond, plus endless mixtapes by mood.' },
      { name: 'The Lot Radio', url: 'https://www.thelotradio.com/', note: 'A shipping container in Brooklyn broadcasting DJs around the clock.' },
      { name: 'dublab', url: 'https://www.dublab.com/', note: 'Los Angeles community radio, wide open from jazz to ambient to club music.' },
      { name: 'Worldwide FM', url: 'https://www.worldwidefm.net/', note: 'Global music from soul and jazz to Brazil and beyond.' },
      { name: 'Rinse FM', url: 'https://www.rinse.fm/', note: 'London’s home of grime, garage, house and everything after.' },
      { name: 'SomaFM', url: 'https://somafm.com/', note: 'Dozens of commercial-free channels, from Groove Salad to Drone Zone.' },
    ],
  },
  {
    slug: 'archives',
    name: 'Mix and concert archives',
    stations: [
      { name: 'Mixcloud', url: 'https://www.mixcloud.com/', note: 'Where DJs and radio shows post their full mixes.' },
      { name: 'RA Podcast', url: 'https://ra.co/podcast', note: 'Resident Advisor’s weekly mix series, going back to 2006.' },
      { name: 'Boiler Room', url: 'https://boilerroom.tv/', note: 'Club sets filmed from the booth, all over the world.' },
      { name: 'Tiny Desk Concerts', url: 'https://www.npr.org/series/tiny-desk-concerts/', note: 'Short sets filmed behind a desk at NPR.' },
      { name: 'Live Music Archive', url: 'https://archive.org/details/etree', note: 'Hundreds of thousands of concert recordings from taper-friendly bands, free.' },
    ],
  },
];
