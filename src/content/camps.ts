// Every BAS CAMP after Livigno, and the camp calendar on the home page. Same content rules as site.ts: nothing
// invented. What Ilia sent (dates, hotel, what the price covers) is here as he wrote it; anything still open is
// in CAMPS_TODO and shows up in [square brackets] or as a "TBC" FAQ.
//
// The pages (/soelden, /laax, /hintertux) are built by src/pages/[camp].astro from the same sections as /camp:
// poster · where we ride · where we stay · the plan · coach · level · camp life · crew · a day at camp · the days ·
// price · apply · FAQ. The hotel is shown but never named.
import { camp as livigno, rider } from './site.js';
import type { DoodleName } from './doodles.js';
import type { PlacePhoto } from './site.js';

export const CAMPS_TODO = {
  prices: 'TODO: prices may still change (Sölden €2,000, LAAX €1,400, Hintertux €1,600); edit `price` / `priceValue` below',
  areaPhotos: 'TODO: photos of each resort (the "where we ride" prints are our own riding photos for now)',
  bond: 'TODO: swap in our own 007 Elements photos (Bogdan has some); the current ones are from Wikimedia Commons, credited on the page',
  spots: 'TODO: how many spots each camp has (not shown until known)',
  transfers: 'TODO: how riders get from the hotel to the lifts at Sölden and Hintertux (LAAX: the free ski bus stops at the hotel)',
  payment: 'TODO: reservation fee, when the rest is due and cancellation terms for Sölden, LAAX and Hintertux',
  schedule: 'TODO: Ilia to confirm the day-by-day plans (drafted from the dates, ski-pass days and extras he listed)',
  kids: 'TODO: where the kids camp is and its exact dates (early February 2027)',
  skiers: 'TODO: are these camps snowboard only, or is a ski coach coming (LAAX budget mentions a second coach)?',
} as const;

// ---------------------------------------------------------------- photos the camp pages can use
/** our own photos (src/assets/photos) */
export type OwnPhoto = 'glacier' | 'fisheye' | 'bandana' | 'smile' | 'sauna' | 'dinner' | 'crew' | 'air' | 'rail' | 'boardslide' | 'jump' | 'coaching';
/** hotel photos from the booking listing (src/assets/hotels), shown without the hotel's name */
export type HotelPhoto =
  | 'soelden-pool' | 'soelden-pool-in' | 'soelden-room' | 'soelden-lounge'
  | 'laax-room' | 'laax-sauna' | 'laax-breakfast' | 'laax-spa'
  | 'hintertux-garden' | 'hintertux-whirlpool' | 'hintertux-room' | 'hintertux-breakfast';
/** photos of places we don't own (src/assets/places), credited on the page from `credits` in site.ts */
export type Pic = { own: OwnPhoto } | { hotel: HotelPhoto } | { place: PlacePhoto };

type Fact = { v: string; l: string; s: string };
type Shot = { pic: Pic; cap: string; alt: string; pos?: string };
type Act = { cap: string; when: string; note?: string; alt?: string } & ({ pic: Pic } | { tile: string[] });
type Day = { d: string; m: string; t: string[]; body: string; stamp?: string; tone: 'paper' | 'ice' | 'pink' | 'red' | 'dark' };

export type CampSpec = {
  slug: 'soelden' | 'laax' | 'hintertux';
  /** shown big on the poster, in the calendar and in the emails */
  place: string;
  country: string;
  /** "BAS CAMP Sölden 2027": what the application says it's for */
  full: string;
  kind: string;
  disciplines: string[];
  dates: { long: string; short: string; poster: [string, string, string]; cal: CalDate; sticky: string; note: string; code: string; start: string; end: string; month: string };
  nights: number;
  coachedDays: number;
  price: string;
  priceValue: number;
  title: string;
  description: string;
  nav: string;
  hero: { h1: [string, string]; sub: string; facts: string[]; photo: OwnPhoto; pos?: string; alt: string };
  ride: { h2: [string, string]; line: string; facts: Fact[]; photos: Shot[]; note: string };
  stay: { h2: [string, string]; line: string; facts: { v: string; l: string }[]; photos: Shot[]; note: string };
  /** an extra spread for what only this camp has (Sölden: the 007 summit), after camp life */
  mission?: { kicker: string; h2: [string, string]; line: string; facts: { v: string; l: string }[]; photos: Shot[]; note: string; stamp: string };
  life: { h2: [string, string]; line: string; acts: Act[] };
  day: { after: { t: string; w: string; hot?: boolean }[]; hotNote: string };
  schedule: { h2: [string, string]; days: Day[] };
  cost: { included: string[]; excluded: string[]; note: string };
  faq: { q: string; a: string; todo?: boolean }[];
  mail: { where: string };
  location: { name: string; locality: string; country: string };
};

/** what every camp does, said the same way on every page */
const always = {
  coaching: (n: number) => `${n} days of coaching with Ilia, in groups by level`,
  video: 'Filming on the slope and a video review every evening: your mistakes, why they happen, how to fix them',
  programme: 'A training programme for the camp, built around your goals',
  guide: 'A personal guide after camp: what to train next and which exercises to use',
};
const notIncluded = ['Travel to and from the camp', 'Equipment rental'];
const faqBase = () => [
  { q: 'I’ve never been on a snowboard. Can I come?', a: 'Yes. Complete beginners are welcome. You start in the group that fits you.' },
  { q: 'Can experienced riders join?', a: 'Yes. Groups are split by level, so you train with riders at your pace.' },
  { q: 'Can I come alone?', a: 'Yes. Most people do. By the second dinner you’ll know everyone.' },
  { q: 'I ski. Is this for me?', a: 'This camp is built around snowboarding with Ilia. If you ski and want to come along, message us first and we’ll tell you honestly whether it works.' },
];
const faqMoney = [
  { q: 'Payment / deposit?', a: 'Apply first. Ilia texts you back with the payment details; nothing is paid before that.' },
  { q: 'Cancellation?', a: '[cancellation terms]', todo: true },
];

export const camps: CampSpec[] = [
  // ------------------------------------------------------------------------------------------ Sölden
  {
    slug: 'soelden',
    place: 'Sölden',
    country: 'Austria',
    full: 'BAS CAMP Sölden 2027',
    kind: 'Snowboard training camp',
    disciplines: ['Snowboard'],
    dates: { long: '22–28 February 2027', short: '22–28 Feb 2027', poster: ['22—28', 'Feb', '2027'], cal: { a: ['22–28', 'Feb'], year: '2027' }, sticky: '22—28 Feb', note: '22—28.02', code: 'BAS 2027 0222 28', start: '2027-02-22', end: '2027-02-28', month: 'Feb' },
    nights: 6,
    coachedDays: 4,
    price: '€2,000',
    priceValue: 2000,
    title: 'BAS CAMP Sölden: snowboard training camp in the Ötztal, Austria, 22–28 Feb 2027',
    description: 'A week of snowboard coaching with Ilia Baskakov in Sölden, Austria: 4 coached days on two glaciers, a video review of your mistakes every evening, 6 nights with breakfast and dinner, a 4-day ski pass and the 007 Elements James Bond gallery. All levels. 22–28 February 2027.',
    nav: 'Sölden',
    hero: {
      h1: ['Snowboard', 'training camp.'],
      sub: 'A full week in Sölden. Four coached days. Every mistake on video.',
      facts: ['Sölden · Austria', '6 nights', '4 coached days'],
      photo: 'air', pos: '45% 40%',
      alt: 'Ilia Baskakov upside down in the air above a kicker',
    },
    ride: {
      h2: ['Sölden.', 'Ötztal, Austria.'],
      line: 'Two glaciers. Three peaks over 3,000 m. The pistes where the World Cup season opens.',
      facts: [
        { v: '144 km', l: 'of pistes', s: 'From 1,350 m up to 3,340 m.' },
        { v: '2', l: 'glaciers', s: 'Rettenbach and Tiefenbach, joined by a ski tunnel.' },
        { v: '007', l: 'Spectre was shot here', s: 'The Bond gallery is on the summit.' },
      ],
      photos: [
        { pic: { own: 'glacier' }, cap: 'glacier days', alt: 'A rider in a red jacket pulling on goggles above a glacier', pos: '50% 60%' },
        { pic: { own: 'fisheye' }, cap: 'park laps', alt: 'Fisheye shot of a rider in yellow doing a handplant in the park' },
        { pic: { place: 'soelden-ice-q' }, cap: 'the summit', alt: 'The glass ice Q restaurant on the Gaislachkogl summit above Sölden, blue sky' },
      ],
      note: 'our office',
    },
    stay: {
      h2: ['Six nights.', 'Pool on the roof.'],
      line: 'A design apartment hotel in the Ötztal valley, down the road from Sölden.',
      facts: [
        { v: 'Breakfast + dinner', l: 'every day, included' },
        { v: 'Rooftop pool', l: 'with the valley underneath' },
        { v: 'Spa', l: 'sauna, hot tub and hammam' },
        { v: 'Kitchenette', l: 'in every apartment' },
      ],
      photos: [
        { pic: { hotel: 'soelden-pool' }, cap: 'the roof', alt: 'An open-air pool on a hotel roof, mountains and a valley village behind it', pos: '50% 60%' },
        { pic: { hotel: 'soelden-room' }, cap: 'your room', alt: 'A hotel apartment with a big bed and a window onto the mountains' },
        { pic: { hotel: 'soelden-lounge' }, cap: 'dinner', alt: 'A long hotel restaurant and bar with plants hanging from the ceiling' },
      ],
      note: 'not bad, huh',
    },
    mission: {
      kicker: 'Mission: 007',
      h2: ['Licence', 'to ride.'],
      line: 'Spectre’s mountain chase was filmed right here. On the Gaislachkogl summit, over 3,000 m up, the 007 Elements gallery is built into the rock: the crashed plane from the film, the chase car, nine rooms of Bond. We ride up after a coached day. Entry is in the price.',
      facts: [
        { v: '3,000 m+', l: 'a gallery built into the summit' },
        { v: '9', l: 'galleries of Bond, Spectre first' },
        { v: 'ice Q', l: 'the glass restaurant that played the clinic in Spectre' },
        { v: 'Included', l: 'entry for every rider' },
      ],
      photos: [
        { pic: { place: 'soelden-007-building' }, cap: '007 Elements, 3,000 m+', alt: 'The 007 Elements gallery, a concrete-and-glass building set into the snowy summit rock of the Gaislachkogl' },
        { pic: { place: 'soelden-007-plane' }, cap: 'the action hall', alt: 'The crashed plane from Spectre suspended among wooden shards in the 007 Elements action hall' },
        { pic: { place: 'soelden-007-landrover' }, cap: 'the chase car', alt: 'The camouflaged Land Rover Defender from Spectre parked on rocks in the snow' },
      ],
      note: 'shaken, not stirred',
      stamp: 'Top secret',
    },
    life: {
      h2: ['Off the board.', 'Still on a mission.'],
      line: 'Evenings are for recovery and the video review. Here’s what fills the rest:',
      acts: [
        { pic: { own: 'dinner' }, cap: 'Crew dinner', when: 'Every evening', note: 'At the hotel · included', alt: 'The whole crew around a long table after riding' },
        { pic: { hotel: 'soelden-pool-in' }, cap: 'Pool', when: 'After riding', note: 'At the hotel', alt: 'A glass-walled hotel pool at night, a swimmer in the water' },
        { pic: { own: 'sauna' }, cap: 'Spa', when: 'Evenings', note: 'Sauna, hot tub, hammam', alt: 'A rider in a felt sauna hat resting in a wooden sauna' },
      ],
    },
    day: {
      after: [
        { t: '14:00—15:00', w: 'Lunch' },
        { t: '15:00—16:00', w: 'Cool-down' },
        { t: '16:00—18:00', w: 'Pool & spa', hot: true },
        { t: '18:30—19:30', w: 'Dinner at the hotel' },
      ],
      hotNote: 'recover',
    },
    schedule: {
      h2: ['7 days.', 'One plan.'],
      days: [
        { d: '22', m: 'Feb', t: ['Arrive.', 'Meet the crew.'], body: 'Check-in, dinner together, then the intro meeting: the coach, the groups, the plan for the week.', tone: 'paper' },
        { d: '23', m: 'Feb', t: ['Slope.', 'Find your starting point.'], body: 'First coached day. Ilia watches everyone ride, sets the groups and gives each rider a goal for the week. First video review after dinner.', tone: 'ice' },
        { d: '24', m: 'Feb', t: ['Slope.', 'Up on the glacier.'], body: 'Coached day on the glaciers. Evening: the day’s mistakes on screen and the fix for tomorrow.', tone: 'pink' },
        { d: '25', m: 'Feb', t: ['Slope.', 'Then 007.'], body: 'Coached day. Up to the Gaislachkogl summit for the 007 Elements gallery, where Spectre was shot.', tone: 'red' },
        { d: '26', m: 'Feb', t: ['Slope.', 'Lock it in.'], body: 'Last coached day: repeat what works, film your best runs. Prizes for the biggest progress.', tone: 'ice' },
        { d: '27', m: 'Feb', t: ['Free day.', 'Your call.'], body: 'Ride on your own or rest in the spa. The ski pass covers four days, so a fifth is extra.', tone: 'paper' },
        { d: '28', m: 'Feb', t: ['Breakfast.', 'Then home.'], body: 'Check-out and the road home. Your guide for what to train next comes with you.', tone: 'dark' },
      ],
    },
    cost: {
      included: [
        always.coaching(4), always.video, always.programme, '4-day Sölden ski pass', '6 nights at the hotel', 'Breakfast and dinner every day',
        'Entry to 007 Elements', always.guide, 'Prizes for the biggest progress',
      ],
      excluded: [...notIncluded, 'Lunch and drinks', 'A ski pass for the free day'],
      note: 'no small print',
    },
    faq: [
      ...faqBase(),
      { q: 'What’s included in the €2,000?', a: 'Four days of coaching with Ilia, a video review every evening, a training programme, a 4-day ski pass, 6 nights at the hotel with breakfast and dinner, entry to 007 Elements, a personal guide after camp and prizes for the biggest progress.' },
      { q: 'What’s not included?', a: 'Travel to and from the camp, equipment rental, lunches and drinks, and a ski pass for the free day.' },
      { q: 'Where do we stay?', a: 'In an apartment hotel in Umhausen, in the Ötztal valley below Sölden: rooftop pool, spa, a kitchenette in every apartment. You get the address once your place is confirmed.' },
      { q: 'How do we get from the hotel to the slopes?', a: '[hotel ⇄ Sölden transport]', todo: true },
      { q: 'How do we get there?', a: 'The nearest airport is Innsbruck, about an hour’s drive from the hotel. Munich works too. We help you plan the trip once you’ve applied.' },
      ...faqMoney,
    ],
    mail: { where: 'Sölden, Ötztal, Austria' },
    location: { name: 'Sölden, Ötztal, Austria', locality: 'Sölden', country: 'AT' },
  },

  // ------------------------------------------------------------------------------------------ LAAX
  {
    slug: 'laax',
    place: 'LAAX',
    country: 'Switzerland',
    full: 'BAS CAMP LAAX 2027',
    kind: 'Snowboard training camp',
    disciplines: ['Snowboard'],
    dates: { long: '24–28 March 2027', short: '24–28 Mar 2027', poster: ['24—28', 'Mar', '2027'], cal: { a: ['24–28', 'Mar'], year: '2027' }, sticky: '24—28 Mar', note: '24—28.03', code: 'BAS 2027 0324 28', start: '2027-03-24', end: '2027-03-28', month: 'Mar' },
    nights: 4,
    coachedDays: 3,
    price: '€1,400',
    priceValue: 1400,
    title: 'BAS CAMP LAAX: snowboard training camp in LAAX, Switzerland, 24–28 Mar 2027',
    description: 'Snowboard coaching with Ilia Baskakov in LAAX, the freestyle capital of the Alps: 3 coached days, an evening at the Freestyle Academy, a video review of your mistakes every evening, 4 nights with breakfast and a 3-day ski pass. All levels. 24–28 March 2027.',
    nav: 'LAAX',
    hero: {
      h1: ['Snowboard', 'training camp.'],
      sub: 'Three coached days where freestyle grew up. Bring your notebook.',
      facts: ['LAAX · Switzerland', '4 nights', '3 coached days'],
      photo: 'boardslide', pos: '50% 35%',
      alt: 'Ilia Baskakov in a boardslide on a rail',
    },
    ride: {
      h2: ['LAAX.', 'Swiss Alps.'],
      line: 'Five snowparks, the biggest halfpipe in the world and Europe’s first indoor freestyle hall. Pros come here to learn their next trick. So do we.',
      facts: [
        { v: '5', l: 'snowparks', s: 'From first boxes to the pro kicker line.' },
        { v: 'XXL', l: 'superpipe', s: 'The biggest halfpipe in the world.' },
        { v: '8×', l: 'World’s Best Freestyle Resort', s: 'Home of the LAAX OPEN.' },
      ],
      photos: [
        { pic: { own: 'air' }, cap: 'kickers', alt: 'Ilia Baskakov upside down in the air above a kicker', pos: '45% 40%' },
        { pic: { own: 'bandana' }, cap: 'park', alt: 'A rider in a skull bandana and silver sunglasses looking over the park', pos: '50% 30%' },
        { pic: { own: 'rail' }, cap: 'rails', alt: 'Ilia Baskakov in a one-hand plant on a rainbow rail', pos: '50% 30%' },
      ],
      note: 'legendary.',
    },
    stay: {
      h2: ['Four nights.', 'Ski bus at the door.'],
      line: 'A family-run hotel at the edge of Flims, 700 m from the cable car.',
      facts: [
        { v: 'Breakfast', l: 'every day, included' },
        { v: 'Free ski bus', l: 'stops right outside' },
        { v: '3 saunas', l: 'and a hot tub' },
        { v: 'Ski room', l: 'for boards and boots' },
      ],
      photos: [
        { pic: { hotel: 'laax-room' }, cap: 'your room', alt: 'A bright hotel room with wooden beams and red cushions on the bed' },
        { pic: { hotel: 'laax-sauna' }, cap: 'sauna', alt: 'A wooden sauna with benches and a stove' },
        { pic: { hotel: 'laax-breakfast' }, cap: 'breakfast', alt: 'Baskets of fresh bread rolls on a breakfast counter', pos: '50% 60%' },
      ],
      note: 'home base',
    },
    life: {
      h2: ['Trampolines.', 'Airbags. Saunas.'],
      line: 'Not much rest in the freestyle capital, but some:',
      acts: [
        { tile: ['Freestyle', 'Academy'], cap: 'Freestyle Academy', when: 'One evening', note: 'Trampolines, airbag jump, skatepark · entry included' },
        { pic: { hotel: 'laax-spa' }, cap: 'Saunas', when: 'After riding', note: 'At the hotel', alt: 'A hotel wellness area with saunas and a steam room' },
        { pic: { own: 'dinner' }, cap: 'Crew dinner', when: 'Evenings', note: 'Food not included', alt: 'The whole crew around a long table of pizza boxes after riding' },
      ],
    },
    day: {
      after: [
        { t: '14:00—15:00', w: 'Lunch' },
        { t: '15:00—16:00', w: 'Cool-down' },
        { t: '16:00—18:00', w: 'Rest or sauna' },
        { t: '18:00—19:00', w: 'Freestyle Academy · 26 Mar', hot: true },
        { t: '19:00', w: 'Dinner' },
      ],
      hotNote: 'flips!',
    },
    schedule: {
      h2: ['5 days.', 'Zero filler.'],
      days: [
        { d: '24', m: 'Mar', t: ['Arrive.', 'Meet the crew.'], body: 'Check-in in Flims, then the intro meeting: the coach, the groups, what each of you wants out of LAAX.', tone: 'paper' },
        { d: '25', m: 'Mar', t: ['Slope.', 'Find your starting point.'], body: 'First coached day. Ilia watches everyone ride, sets the groups and gives each rider a goal. First video review in the evening.', tone: 'ice' },
        { d: '26', m: 'Mar', t: ['Slope.', 'Then the Academy.'], body: 'Coached day in the parks. In the evening: trampolines and the airbag jump at the Freestyle Academy, where new tricks are safe to try.', tone: 'pink' },
        { d: '27', m: 'Mar', t: ['Slope.', 'Lock it in.'], body: 'Last coached day: put the new moves on snow, film your best runs, final video review.', tone: 'red' },
        { d: '28', m: 'Mar', t: ['Breakfast.', 'Then home.'], body: 'Check-out and the road home, with your guide for what to train next.', tone: 'dark' },
      ],
    },
    cost: {
      included: [
        always.coaching(3), always.video, always.programme, '3-day LAAX ski pass', '4 nights at the hotel', 'Breakfast every day',
        'An evening at the Freestyle Academy', always.guide,
      ],
      excluded: [...notIncluded, 'Lunch, dinner and drinks'],
      note: 'no small print',
    },
    faq: [
      ...faqBase(),
      { q: 'Is LAAX only for park riders?', a: 'No. LAAX has more than 200 km of pistes and the parks start with small boxes. Beginners work on turns and control; park riders get the kickers, rails and the pipe.' },
      { q: 'What’s included in the €1,400?', a: 'Three days of coaching with Ilia, a video review every evening, a training programme, a 3-day ski pass, 4 nights at the hotel with breakfast, an evening at the Freestyle Academy and a personal guide after camp.' },
      { q: 'What’s not included?', a: 'Travel to and from the camp, equipment rental, lunches, dinners and drinks.' },
      { q: 'Where do we stay?', a: 'In a family-run hotel in Flims, 700 m from the cable car. The free ski bus stops right outside. You get the address once your place is confirmed.' },
      { q: 'How do we get there?', a: 'Fly to Zurich, then train and bus to Flims, or about two hours by car. We help you plan the trip once you’ve applied.' },
      ...faqMoney,
    ],
    mail: { where: 'LAAX / Flims, Switzerland' },
    location: { name: 'Flims Laax, Graubünden, Switzerland', locality: 'Flims', country: 'CH' },
  },

  // ------------------------------------------------------------------------------------------ Hintertux
  {
    slug: 'hintertux',
    place: 'Hintertux',
    country: 'Austria',
    full: 'BAS CAMP Hintertux 2027',
    kind: 'Snowboard training camp',
    disciplines: ['Snowboard'],
    dates: { long: '30 April – 6 May 2027', short: '30 Apr–6 May 2027', poster: ['30.4—6.5', 'Apr—May', '2027'], cal: { a: ['30', 'Apr'], b: ['6', 'May'], year: '2027' }, sticky: '30 Apr—6 May', note: '30.04—06.05', code: 'BAS 2027 0430 06', start: '2027-04-30', end: '2027-05-06', month: 'Apr' },
    nights: 6,
    coachedDays: 4,
    price: '€1,600',
    priceValue: 1600,
    title: 'BAS CAMP Hintertux: spring snowboard camp on the Hintertux Glacier, Austria, 30 Apr–6 May 2027',
    description: 'A spring snowboard camp with Ilia Baskakov on the Hintertux Glacier, Austria’s only ski area open 365 days a year: 4 coached days, a video review of your mistakes every evening, 6 nights with breakfast and spa, a 4-day ski pass. All levels. 30 April – 6 May 2027.',
    nav: 'Hintertux',
    hero: {
      h1: ['Spring snowboard', 'camp.'],
      sub: 'The season’s over everywhere else. Not up here.',
      facts: ['Hintertux · Austria', '6 nights', '4 coached days'],
      photo: 'glacier', pos: '50% 35%',
      alt: 'A rider in a red jacket pulling on goggles above a glacier',
    },
    ride: {
      h2: ['Hintertux.', 'Glacier, Tyrol.'],
      line: 'Green valley, white glacier. In May you ride in a T-shirt at 3,000 m while the rest of the Alps has closed for the summer.',
      facts: [
        { v: '3,250 m', l: 'top of the glacier', s: 'Snow at altitude, sun on top.' },
        { v: '365', l: 'days a year', s: 'Austria’s only year-round ski area.' },
        { v: 'Park', l: 'Betterpark', s: 'One of Austria’s highest snowparks, open right through spring.' },
      ],
      photos: [
        { pic: { own: 'fisheye' }, cap: 'park', alt: 'Fisheye shot of a rider in yellow doing a handplant in the park' },
        { pic: { own: 'jump' }, cap: 'kickers', alt: 'Ilia Baskakov in the air off a jump', pos: '50% 35%' },
        { pic: { own: 'bandana' }, cap: 'spring vibes', alt: 'A rider in a skull bandana and silver sunglasses looking over the park', pos: '50% 30%' },
      ],
      note: 'sunscreen!',
    },
    stay: {
      h2: ['Six nights.', 'Spa included.'],
      line: 'A four-star family hotel in Juns, in the Tux valley, 5 km from the glacier cable car.',
      facts: [
        { v: 'Breakfast', l: 'every day, included' },
        { v: 'Spa', l: 'sauna, steam bath, whirlpool · included' },
        { v: 'Winter garden', l: 'with the Zillertal Alps outside' },
        { v: 'Balconies', l: 'facing the mountains' },
      ],
      photos: [
        { pic: { hotel: 'hintertux-garden' }, cap: 'winter garden', alt: 'A glass winter garden with armchairs, mountains and blue sky outside' },
        { pic: { hotel: 'hintertux-whirlpool' }, cap: 'whirlpool', alt: 'A round whirlpool lit purple under a starry ceiling' },
        { pic: { hotel: 'hintertux-room' }, cap: 'your room', alt: 'A wooden alpine hotel room with a red-and-white bed and a balcony door' },
      ],
      note: 'recovery mode',
    },
    life: {
      h2: ['Spring rules.', 'Spa every night.'],
      line: 'Long days on the snow, then the part your legs will thank you for:',
      acts: [
        { pic: { hotel: 'hintertux-whirlpool' }, cap: 'Spa', when: 'Every evening', note: 'Sauna, steam bath, whirlpool · included', alt: 'A round whirlpool lit purple under a starry ceiling' },
        { pic: { hotel: 'hintertux-garden' }, cap: 'Sun & views', when: 'After riding', note: 'At the hotel', alt: 'A glass winter garden with armchairs, mountains and blue sky outside' },
        { pic: { own: 'crew' }, cap: 'Crew', when: 'All week', alt: 'Riders lined up on the snow, laughing and throwing horns' },
      ],
    },
    day: {
      after: [
        { t: '14:00—15:00', w: 'Lunch' },
        { t: '15:00—16:00', w: 'Cool-down' },
        { t: '16:00—18:00', w: 'Spa', hot: true },
        { t: '18:00—19:00', w: 'Dinner' },
      ],
      hotNote: 'ahhh',
    },
    schedule: {
      h2: ['7 days.', 'Built for spring.'],
      days: [
        { d: '30', m: 'Apr', t: ['Arrive.', 'Meet the crew.'], body: 'Check-in in the Tux valley, then the intro meeting: the coach, the groups, the plan for the week.', tone: 'paper' },
        { d: '01', m: 'May', t: ['Slope.', 'Find your starting point.'], body: 'First coached day on the glacier. Ilia watches everyone ride, sets the groups and gives each rider a goal. First video review in the evening.', tone: 'ice' },
        { d: '02', m: 'May', t: ['Slope.', 'Then spa.'], body: 'Coached day. Spring snow gets soft after lunch, so we ride early and fix the day’s mistakes on screen at night.', tone: 'pink' },
        { d: '03', m: 'May', t: ['Rest day.', 'Legs up.'], body: 'No coaching. Sleep in, spa, go through your clips. Riding on your own is fine, on your own pass.', tone: 'paper' },
        { d: '04', m: 'May', t: ['Slope.', 'Park day.'], body: 'Coached day, with time in the Betterpark for those who want it.', tone: 'red' },
        { d: '05', m: 'May', t: ['Slope.', 'Lock it in.'], body: 'Last coached day: repeat what works, film your best runs, final video review.', tone: 'ice' },
        { d: '06', m: 'May', t: ['Breakfast.', 'Then home.'], body: 'Check-out and the road home, with your guide for what to train next.', tone: 'dark' },
      ],
    },
    cost: {
      included: [
        always.coaching(4), always.video, always.programme, '4-day ski pass', '6 nights at the hotel', 'Breakfast every day', 'Spa: sauna, steam bath, whirlpool',
        always.guide,
      ],
      excluded: [...notIncluded, 'Lunch, dinner and drinks', 'A ski pass for the rest day'],
      note: 'no small print',
    },
    faq: [
      ...faqBase(),
      { q: 'Is there still snow in May?', a: 'Yes. The Hintertux Glacier is open 365 days a year and goes up to 3,250 m. Spring snow is firm in the morning and soft after lunch, so we start early.' },
      { q: 'What’s included in the €1,600?', a: 'Four days of coaching with Ilia, a video review every evening, a training programme, a 4-day ski pass, 6 nights at the hotel with breakfast and spa, and a personal guide after camp.' },
      { q: 'What’s not included?', a: 'Travel to and from the camp, equipment rental, lunches, dinners and drinks, and a ski pass for the rest day.' },
      { q: 'Where do we stay?', a: 'In a four-star family hotel in Juns, in the Tux valley, 5 km from the glacier cable car. You get the address once your place is confirmed.' },
      { q: 'How do we get from the hotel to the slopes?', a: '[hotel ⇄ glacier transport]', todo: true },
      { q: 'How do we get there?', a: 'Innsbruck is the nearest airport, about 80 km away. Munich works too. We help you plan the trip once you’ve applied.' },
      ...faqMoney,
    ],
    mail: { where: 'Hintertux Glacier, Tux valley, Austria' },
    location: { name: 'Hintertux Glacier, Tux, Tyrol, Austria', locality: 'Tux', country: 'AT' },
  },
];

export const campBySlug = Object.fromEntries(camps.map((c) => [c.slug, c])) as Record<CampSpec['slug'], CampSpec>;

// ---------------------------------------------------------------- the camp calendar (home page, page 04)
/** dates on the calendar sticker: `a` is days + month ("23–27", "Dec"); `b` the end when it's another month */
export type CalDate = { a: [string, string]; b?: [string, string]; year: string };
export type CalendarEntry = {
  id: string;
  place: string;
  country: string;
  when: CalDate;
  what: string;
  price: string;
  href: string;
  status: 'open' | 'soldout';
  /** for the DM link and screen readers */
  label: string;
  /** the marker doodle next to the name */
  icon: DoodleName;
  /** a shorter `what` for phones */
  short: string;
};

export const calendar: CalendarEntry[] = [
  { id: 'livigno', place: 'Livigno', country: 'Italy', when: { a: ['23–27', 'Dec'], year: '2026' }, what: 'Snowboard + ski · 3 coached days · karting', price: livigno.price, href: rider.dmUrl, status: 'soldout', label: livigno.full, icon: 'crown', short: 'Snowboard + ski · ice karting' },
  // TODO(kids): place and exact dates
  { id: 'kids', place: 'Kids camp', country: '', when: { a: ['Early', 'Feb'], year: '2027' }, what: '3 coached days + lunch · no accommodation', price: '€500', href: rider.dmUrl, status: 'soldout', label: 'BAS kids camp, early February 2027', icon: 'smiley', short: '3 days + lunch' },
  ...camps.map((c): CalendarEntry => ({
    id: c.slug, place: c.place, country: c.country, when: c.dates.cal,
    what: { soelden: 'Glaciers · 4 coached days · 007 Elements', laax: 'Freestyle capital · 3 coached days · Academy', hintertux: 'Spring glacier · 4 coached days · spa' }[c.slug],
    price: c.price, href: `/${c.slug}`, status: 'open', label: `${c.full}, ${c.dates.long}`,
    icon: ({ soelden: 'goggles', laax: 'horns', hintertux: 'peak' } as const)[c.slug],
    short: { soelden: '4 days · 007', laax: '3 days · park', hintertux: '4 days · glacier' }[c.slug],
  })),
];

/** looks up a camp by the name an application carries ("BAS CAMP LAAX 2027"); null = Livigno (/camp) */
export const campByName = (full: string) => camps.find((c) => c.full === full) ?? null;
