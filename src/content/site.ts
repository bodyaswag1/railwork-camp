// Every visible string on the site lives here.
// Anything still unknown is marked TODO and rendered in [square brackets] so it is easy to spot.
//
// Content rules (from the brief):
//  - the public BAS CAMP price is €999 (no other price is ever shown)
//  - BAS CAMP takes every level, complete beginners included (never say beginners can't come); riders are
//    grouped by snowboard / ski, experience and level
//  - no invented achievements, results, reviews or quotes: student cases stay placeholders until they're real

export const TODO = {
  studentCases: 'TODO: Ilia to write up each student in more detail (what they worked on, quotes)',
  lifeMedia: 'TODO: our own photos of the Livigno Christmas market, ice karting and the spa (the current ones are stand-ins)',
  photos: 'TODO: original-quality photos (the current files are compressed messenger copies)',
  formEndpoint: 'TODO: set RESEND_API_KEY in Vercel (and verify bascamp.world in Resend); until then /api/apply answers 503 and the camp form hands the application over in an Instagram DM',
  campChannel: 'TODO: the BAS CAMP Telegram channel link (campMail.channelUrl); until then the applicant email leaves the "join the channel" block out',
  campPayment: 'TODO: how the €250 reservation fee is paid (bank details / link) — campPay.how; until then Ilia’s ready message carries a [bracketed] gap to fill before sending',
  promoEndpoint: 'TODO: optional PUBLIC_PROMO_ENDPOINT (POST {code} → {valid, message}); until then codes travel with the application and are checked by hand',
  figma: 'TODO: Figma exports hit the MCP rate limit — swap in bas-camp-logo, mascot-snowboard, bas-camp-splatter and the rest of the marker set',
} as const;

export const rider = {
  name: 'Ilia Baskakov',
  first: 'Ilia',
  last: 'Baskakov',
  role: 'Professional snowboarder & coach',
  yearsRiding: 20,
  yearsCoaching: 3,
  stance: 'Regular',
  biggestSpin: '1620°',
  favoriteTrick: 'Miller Flip',
  titles: '3× National Champion',
  instagram: 'baskakov74',
  instagramUrl: 'https://instagram.com/baskakov74',
  /** opens a DM thread with Ilia in the Instagram app (or instagram.com on desktop) */
  dmUrl: 'https://ig.me/m/baskakov74',
  phone: '+43 676 9828836',
  phoneHref: 'tel:+436769828836',
  email: 'baskakov.ilia74@gmail.com',
};

/** where a camp applicant wants Ilia to text them */
export type Chat = 'telegram' | 'instagram';

export const camp = {
  name: 'BAS CAMP',
  issue: 'Issue 01',
  full: 'BAS CAMP Italy 2026',
  kind: 'Snowboard + Freeski camp',
  disciplines: 'Snowboard + Freeski',
  dates: 'December 23–27, 2026',
  datesLong: '23–27 December 2026',
  datesShort: '23–27 Dec 2026',
  datesPoster: ['23—27', 'Dec 2026'],
  startDate: '2026-12-23',
  endDate: '2026-12-27',
  country: 'Italy',
  place: 'Valdidentro',
  price: '€999',
  priceValue: 999,
  spots: 15,
  days: 5,
  ridingDays: 3,
  coaches: 2,
  line: '5 days in the Alps. 3 focused riding days. Two coaches.',
  levels: 'All levels welcome',
};

export const brand = {
  logo: 'BAS',
  logoCamp: 'BAS★CAMP',
  issue: ['Issue 01', 'Winter 26/27'],
  logoAlt: 'BAS — Ilia Baskakov, back to the cover',
};

/** the pages of the magazine, in reading order */
export const pages = [
  { id: 'cover', num: '01', title: 'Ilia Baskakov', stageNote: 'cover!', head: 'dark' },
  { id: 'ilia', num: '02', title: 'The rider', stageNote: '20 years', head: 'light' },
  { id: 'next-camp', num: '03', title: 'Next camp', stageNote: 'italy!', head: 'red' },
  { id: 'camps', num: '04', title: 'All camps', stageNote: 'pick one', head: 'light' },
  { id: 'coaching', num: '05', title: 'The coach', stageNote: 'watch.', head: 'dark' },
  { id: 'progress', num: '06', title: 'Student progress', stageNote: 'proof', head: 'light' },
  { id: 'train', num: '07', title: 'Train with Ilia', stageNote: 'your call', head: 'dark' },
] as const;
export const pageIndex = (id: (typeof pages)[number]['id']) => pages.findIndex((p) => p.id === id);

export const nav = {
  label: 'Main',
  /** the cover's masthead lists the sections; every other page keeps just the camp button + Menu */
  links: pages.slice(1).map((p) => ({ label: p.title, page: p.id })),
  instagram: { label: 'Instagram', href: rider.instagramUrl },
  cta: 'Join BAS CAMP',
  ctaShort: 'Join camp',
};

export const ui = {
  skip: 'Skip to content',
  menu: 'Menu',
  close: 'Close ✕',
  contents: 'Contents',
  insertLink: 'BAS CAMP Italy · 23–27 Dec 2026 →',
  announce: (n: number, total: number, title: string) => `Page ${n} of ${total}: ${title}`,
  pagesNav: 'Pages',
  prev: 'Previous',
  next: 'Next',
  slide: (n: number, total: number) => `${n} of ${total}`,
  newTab: '(opens Instagram)',
};

// ---------------------------------------------------------------- 01 cover / hero
export const hero = {
  kicker: 'Pro snowboarder · Coach',
  h1: ['Ilia', 'Baskakov'],
  claim: 'Ride better.',
  sub: 'Professional snowboarder & coach.',
  proof: ['3× National Champion', 'Europa Cup podiums', '20 years riding'],
  ctaCamp: 'Join BAS CAMP',
  ctaCoaching: 'Private coaching',
  photoAlt: 'Studio portrait of Ilia Baskakov in white goggles, holding up a gloved hand with his ring',
  hint: 'Swipe up',
  hintDesktop: 'Scroll',
};

// ---------------------------------------------------------------- 02 the rider
// The career-stats page of the first magazine (badges, the three pro boards that drop in and spin), with a
// photo slider where the single portrait used to be.
// a print in the pile: a photo, or a GIF (public/clips/…) over its still poster (src/assets/clips/…). The GIF only
// loads once its print comes up; page copies for the paper show the poster.
export type RiderPic = { kind: 'photo' | 'gif'; photo?: 'air' | 'rail' | 'boardslide'; gif?: string; poster?: 'trick-9563' | 'trick-2644' | 'trick-0123' | 'trick-6120'; pos?: string; cap: string; alt: string };

export const riderPage = {
  kicker: 'The rider',
  h2: ['Ilia', 'Baskakov'],
  sub: 'Career stats',
  meta: '20 years riding · 3 years coaching',
  // the headline result, under the name
  xgames: { place: '2nd', ord: 'place', event: 'X Games', where: 'China' },
  pics: {
    label: 'Photos of Ilia',
    note: '← swipe →',
    slides: [
      { kind: 'gif', gif: '/clips/trick-9563.gif', poster: 'trick-9563', cap: 'Bs 1620', alt: 'Ilia spinning off a big kicker, his Joint board grabbed' },
      { kind: 'photo', photo: 'boardslide', pos: '50% 40%', cap: 'Fs Blunt', alt: 'Ilia sliding a red rainbow rail, snow spraying, a mountain behind' },
      { kind: 'gif', gif: '/clips/trick-2644.gif', poster: 'trick-2644', cap: 'Fs Miller flip', alt: 'Ilia upside down off a kicker in a red suit' },
      { kind: 'photo', photo: 'rail', pos: '58% 50%', cap: 'Bs Miller flip over the rainbow rail', alt: 'Ilia in a one-hand plant on a rainbow rail, his Joint board overhead' },
      { kind: 'gif', gif: '/clips/trick-0123.gif', poster: 'trick-0123', cap: 'Fs 180 in switch bs rodeo 540 out', alt: 'Ilia grabbing his board high off a jump' },
      { kind: 'gif', gif: '/clips/trick-6120.gif', poster: 'trick-6120', cap: 'Fs 1440', alt: 'Ilia flipping off a park kicker' },
      { kind: 'photo', photo: 'air', pos: '42% 38%', cap: 'Cab 540 Japan grab', alt: 'Ilia upside down in the air above a kicker, a drone filming him' },
    ] as RiderPic[],
  },
  // six facts, one shape each: a small label over a big value
  badges: [
    { label: 'National Champion', value: '3×', hot: true },
    { label: 'Europa Cup', value: 'Podiums' },
    { label: 'Junior World Championship', value: 'Participant' },
    { label: 'Biggest spin', value: '1620°', circle: true },
    { label: 'Favorite trick', value: 'Miller Flip' },
    { label: 'Stance', value: 'Regular' },
  ] as { label: string; value: string; hot?: boolean; circle?: boolean }[],
  boards: [
    {
      top: 'board-1-top', base: 'board-1-base',
      alt: 'Baskakov Pro Model, black and red top sheet',
      spinLabel: 'Spin the Baskakov Pro Model',
      big: '157',
      small: 'Pro Model · 2023/24',
      tag: 'First pro model',
    },
    {
      top: 'board-2-top', base: 'board-2-base',
      alt: 'Baskakov Pro 2025/26, white and orange top sheet',
      spinLabel: 'Spin the Baskakov Pro 2025/26',
      big: '159',
      small: 'Pro · 2025/26',
    },
    {
      top: 'board-3-top', base: 'board-3-base',
      alt: 'Baskakov Pro, black and teal collage top sheet',
      spinLabel: 'Spin the Baskakov Pro collage board',
      big: '161',
      small: 'Pro Collage · 2024/25',
    },
  ] as { top: string; base: string; alt: string; spinLabel: string; big: string; small: string; tag?: string }[],
  notes: { egg: '1620°!', stamp: 'Joint × Baskakov' },
  hint: 'Joint pro models · tap a board',
};

// ---------------------------------------------------------------- 03 from rider to coach
export const coachPage = {
  kicker: 'From rider to coach',
  h2: [['20', 'years riding.'], ['3', 'years coaching.']],
  lead: 'Being able to ride is one thing.',
  leadMore: 'Being able to understand what is holding another rider back — and explain how to fix it — is another.',
  loopLabel: 'How a session works',
  loop: [
    { word: 'Watch', line: 'your riding, on snow and on video' },
    { word: 'Understand', line: "what's really holding you back" },
    { word: 'Adjust', line: 'one specific fix, with exercises' },
    { word: 'Repeat', line: 'until it holds' },
  ],
  loopNote: 'again',
  media: { gif: '/clips/coach-session.gif', alt: 'A coaching session on the slope: riders with their boards at the top of a run' },
};

// ---------------------------------------------------------------- 04 student progress
export type StudentCase = {
  n: string;
  rider: string;
  tag: string;
  /** the change in one line, big on the card: where they were → where they are */
  gain: { from: string; to: string; note: string };
  start: string;
  work: string;
  result: string;
  quote?: string;
  /** a looping before/after GIF (public/clips/…) over its still first frame (src/assets/clips/…) */
  gif?: { src: string; poster: 'progress-01' | 'progress-02' | 'progress-03'; alt: string };
};
export const progress = {
  kicker: 'Student progress',
  h2: ["Don't take our word for it.", 'Watch the progress.'],
  stamp: 'Real riders',
  note: 'proof',
  carousel: 'Student stories',
  labels: { start: 'Starting point', work: 'Worked on', result: 'Result', video: 'Student video' },
  // from Ilia (Oct 2026): names, levels, starting point and result; "worked on" is the coaching focus in short
  // easiest first, so the park doesn't scare anyone off: Katya, then Max, then Timur
  cases: [
    {
      n: '01', rider: 'Katya', tag: 'Snowboard · beginner',
      gain: { from: 'Day one', to: 'Linked turns', note: 'in one session' },
      start: 'Just starting to learn to snowboard',
      work: 'Technique: stance, edging, turning',
      result: 'New technique after one session: linked turns',
      gif: { src: '/clips/progress-03.gif', poster: 'progress-03', alt: 'Before: Katya, in a yellow jacket, on her first turns. After: Katya linking turns down the slope.' },
    },
    {
      n: '02', rider: 'Max', tag: 'Snowboard · beginner',
      gain: { from: '1 m', to: '14 m', note: '14× the jump' },
      start: 'A 1 m jump: a bump in the snow',
      work: 'Speed, pop and landings, one kicker size at a time',
      result: 'A 14 m jump on the big kicker',
      gif: { src: '/clips/progress-01.gif', poster: 'progress-01', alt: 'Before: Max on a snowy slope, jumping a small bump. After: Max on a 14 metre kicker.' },
    },
    {
      n: '03', rider: 'Timur', tag: 'Snowboard · intermediate',
      gain: { from: 'Never tried', to: 'Landed it', note: 'in one day' },
      start: 'Never tried the BS rodeo, always dreamed of it',
      work: 'Building the flip step by step, into the airbag',
      result: 'Landed it into the airbag in one day. Next: snow',
      gif: { src: '/clips/progress-02.gif', poster: 'progress-02', alt: 'Before: Timur at the airbag. After: Timur riding the kicker into the airbag for his backside rodeo.' },
    },
  ] as StudentCase[],
};

// ---------------------------------------------------------------- 05 ways to train
export const train = {
  kicker: 'Train with Ilia',
  h2: ['How do you', 'want to ride?'],
  note: 'pick one',
  or: 'or',
  coaching: {
    label: 'A',
    title: 'Private coaching',
    from: '',
    price: '€100',
    per: '/ hour',
    day: '€300 / day · 4 hours',
    body: "Personal coaching built around your goals and your level.",
    areas: ['Carving', 'Park', 'Flat freestyle', 'Technique improvement'],
    cta: 'Train with Ilia',
    note: 'Opens a DM to @baskakov74',
    alt: 'Ilia going over a rider’s clip with her on the slope',
  },
  camp: {
    label: 'B',
    title: 'BAS CAMP',
    lines: ['5 days.', 'Alps.', 'Coaching.', 'Crew.'],
    next: 'Next camp',
    when: '23–27 December 2026',
    where: 'Italy',
    disciplines: 'Snowboard + Freeski',
    price: '€999',
    sticker: 'Sold out',
    cta: 'Explore camp',
    alt: 'The BAS crew lined up on the snow, laughing',
  },
};

// ---------------------------------------------------------------- 07 next camp teaser
export const nextCamp = {
  kicker: 'Next camp',
  issue: 'Issue 01',
  place: 'Italy',
  dates: camp.datesPoster,
  facts: ['Snowboard + Freeski', 'Sold out', '€999', 'All levels'],
  line: camp.line,
  cta: 'Explore BAS CAMP',
  photoAlt: '',
  note: 'see you there',
};

// ---------------------------------------------------------------- 04 camp calendar (rows: `calendar` in camps.ts)
export const campsPage = {
  kicker: 'Camp calendar',
  h2: ['Pick your', 'mountain.'],
  note: 'winter 26/27',
  sub: 'Every camp: coaching with Ilia, your mistakes on video every evening, a plan to take home.',
  open: 'See camp',
  soldOut: 'Sold out',
  ask: 'Ask if a spot opens',
  askShort: 'Ask Ilia',
  label: 'BAS CAMP dates, winter 2026/27',
};

// ---------------------------------------------------------------- 08 final call
// the contacts and the way back to the start, at the foot of the last page (Train with Ilia)
export const nextLevel = {
  social: 'Follow the riding',
  footer: {
    issue: 'Issue 01 · Winter 26/27',
    copyright: '© 2026 Ilia Baskakov · BAS',
    toTop: '↑ Back to start',
  },
};

// ---------------------------------------------------------------- /camp
// A multi-day progression camp first (ride → feedback → video → adjust → ride again), the coaches second,
// the trip third. Public price €999 only; a promo code is collected with the application and checked later
// (by Ilia, or a backend once PUBLIC_PROMO_ENDPOINT exists) — never priced in the page.
export type PlacePhoto = 'ice-karting' | 'christmas-market' | 'livigno-village' | 'livigno-pistes' | 'livigno-halfpipe'
  | 'soelden-007-building' | 'soelden-007-plane' | 'soelden-007-islander' | 'soelden-007-landrover' | 'soelden-ice-q';
/** photos of places from Wikimedia Commons, used under their licences (cropped); photos supplied by BAS have no entry */
export const credits: Partial<Record<PlacePhoto, { author: string; license: string; licenseUrl?: string; source: string }>> = {
  'livigno-pistes': { author: 'Ting read', license: 'Public domain', source: 'https://commons.wikimedia.org/wiki/File:Livigno_Winter_2013.JPG' },
  'livigno-village': { author: 'qwesy qwesy', license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0', source: 'https://commons.wikimedia.org/wiki/File:Livigno_-_panoramio_(25)_retouched.jpg' },
  'soelden-007-building': { author: 'Thomas Dahlstrøm Nielsen', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:007_James_Bond_Spectre_Elements_museum.jpg' },
  'soelden-007-plane': { author: 'Ralf Peter Reimann', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0', source: 'https://commons.wikimedia.org/wiki/File:007_Elements_Flugzeug.jpg' },
  'soelden-007-islander': { author: 'Ralf Peter Reimann', license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0', source: 'https://commons.wikimedia.org/wiki/File:007_Elements_Islander.jpg' },
  'soelden-007-landrover': { author: 'Thomas Dahlstrøm Nielsen', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Land_Rover_from_the_007_James_Bond_-_Spectre_movie.jpg' },
  'soelden-ice-q': { author: 'Otto Domes', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:S%C3%B6lden_Restaurant_Ice_Q_am_Gaislachkogel_2016.jpg' },
  'livigno-halfpipe': { author: 'Vincenzo.togni', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0', source: 'https://commons.wikimedia.org/wiki/File:Die_Halfpipe_des_Livigno_Snow_Park_an_den_olympischen_Spielen_2026.jpg' },
};

export const campPage = {
  title: 'BAS CAMP Issue 01 — Snowboard + Ski training camp in Livigno, Italy, 23–27 Dec 2026',
  description: 'Snowboard + ski training camp in Livigno, Italian Alps, with Ilia Baskakov and Aleksey Bogatyrev: coaching, filming and video analysis, a personal programme after camp, ice karting, 4 nights with breakfast. 3-day ski pass included. Beginner to advanced, 15 spots, €999. 23–27 December 2026.',
  nav: [
    { label: 'Livigno', href: '#ride' },
    { label: 'Coaches', href: '#coaches' },
    { label: 'Level', href: '#level' },
    { label: 'Schedule', href: '#day' },
    { label: 'Price', href: '#price' },
    { label: 'FAQ', href: '#faq' },
  ],
  join: 'Join',
  menu: 'Menu',
  close: 'Close ✕',
  back: '← Back to start',

  // 01 poster
  hero: {
    issue: 'Issue 01',
    season: 'Winter 26/27',
    kicker: 'BAS CAMP',
    h1: ['Snowboard + Ski', 'training camp.'],
    sub: 'Boost your riding. Enjoy your holiday.',
    dates: ['23—27', 'Dec', '2026'],
    place: 'Italy',
    spots: 'Sold out',
    price: '€999',
    levelsLabel: 'Levels',
    levels: ['Beginner', 'Intermediate', 'Advanced'],
    cta: 'Join the camp',
    how: 'How it works ↓',
    scroll: 'Scroll',
    notes: { date: '23—27.12' },
    photoAlt: 'Ilia Baskakov in a one-hand plant on a rainbow rail, mountains behind',
  },

  // 02 where we ride — photos from Wikimedia Commons, credited on the page (see `credits`)
  ride: {
    kicker: 'Where we ride',
    h2: ['Livigno.', 'Italian Alps.'],
    line: 'Wide pistes. Park sessions. Big mountain views.',
    facts: [
      { v: '115 km', l: 'of pistes', s: 'For every level.' },
      { v: 'The Beach', l: 'snowpark', s: 'Easy & medium lines.' },
      { v: '2026', l: 'Olympic venue', s: 'Snowboard & freestyle.' },
    ],
    photos: [
      { photo: 'livigno-pistes', cap: 'the pistes', alt: 'Snowy Livigno valley seen from the top of a piste, peaks all round' },
      { photo: 'livigno-village', cap: 'the village', alt: 'Livigno village at the bottom of the slopes, skiers on the snow in front' },
      { photo: 'livigno-halfpipe', cap: 'Olympic halfpipe', alt: 'The Livigno Snow Park halfpipe at the 2026 Winter Olympics, a crowd watching' },
    ] as { photo: PlacePhoto; cap: string; alt: string }[],
    note: 'our office',
  },

  // 03 progress with a plan
  idea: {
    kicker: 'The plan',
    h2: ['Progress', 'with a plan.'],
    steps: [
      { n: '01', t: 'Understand.', s: 'Know what holds your riding back and why.' },
      { n: '02', t: 'Improve.', s: 'Targeted exercises. Coach feedback. Repeat and refine.' },
      { n: '03', t: 'Keep going.', s: 'A personal programme after camp: what to train and which exercises to use.' },
    ],
    cta: 'Download training programme',
    ctaMeta: 'PDF · 4 pages',
    file: '/BAS-CAMP-training-programme.pdf',
    notes: ['why?', 'again!', 'take it home'],
  },

  // 08 camp organisation + a day at camp
  day: {
    kicker: 'Camp organisation',
    h2: ['We plan.', 'You ride.'],
    lines: ['Training, activities and the daily schedule — organised for you.', 'Know where to be, what’s next and who to ask.'],
    cta: 'View camp guide',
    title: 'A day at camp',
    caveat: 'Example schedule · times may vary.',
    small: [
      { t: '07:00', w: 'Wake up' },
      { t: '07:30', w: 'Warm-up' },
      { t: '08:00', w: 'Breakfast' },
      { t: '08:30', w: 'Out' },
    ],
    mountain: { t: '09:00—14:00', w: 'Mountain.', lines: ['Riding', 'Coaching', 'Exercises', 'Feedback', 'Filming'], alt: 'Ilia and a rider going over a clip on a phone on the slope' },
    after: [
      { t: '14:00—15:00', w: 'Lunch' },
      { t: '15:00—15:30', w: 'Cool-down' },
      { t: '15:30—16:30', w: 'Rest' },
      { t: '16:30—18:00', w: 'Ice karting', hot: true },
      { t: '18:00—19:00', w: 'Dinner' },
    ] as { t: string; w: string; hot?: boolean }[],
    video: { t: '19:00—20:00', w: 'Video review.', line: 'The day’s riding on the screen: what changed, what’s next.', gif: '/clips/camp-video.gif', alt: 'Riders with boards in hand at the top of a run, clouds over the peaks' },
    notes: { mountain: 'the main thing', video: 'the other main thing', kart: 'vroom' },
  },

  // 04 coaches
  coaches: {
    kicker: 'The coaches',
    h2: ['Who’s yelling', '“at least one more”?'],
    ilia: {
      discipline: 'Snowboard',
      name: ['Ilia', 'Baskakov'],
      big: [
        { v: '3×', l: 'National Champion' },
        { v: '1620°', l: 'Biggest spin' },
      ],
      facts: [
        { v: '20', l: 'Years riding' },
        { v: '3', l: 'Years coaching' },
        { v: 'X Games China', l: '2nd place' },
        { v: 'Europa Cup', l: 'Podiums' },
        { v: 'Junior World', l: 'Championship · participant' },
        { v: '3', l: 'Snowboard pro models' },
      ],
      details: [{ l: 'Stance', v: 'Regular' }, { l: 'Favorite trick', v: 'Miller Flip' }],
      alt: 'Ilia Baskakov upside down in the air above a kicker',
      alt2: 'Ilia in a red competition bib, number 27',
      ig: rider.instagram,
    },
    aleksey: {
      discipline: 'Ski',
      name: ['Aleksey', 'Bogatyrev'],
      role: 'Ski coach',
      big: [
        { v: '14+', l: 'Years on skis' },
        { v: '25 m', l: 'Biggest gap' },
      ],
      // the same shape as Ilia's facts: a big value over a small label
      facts: [
        { v: 'Lifesteez Media', l: 'Rider + filmer' },
        { v: 'Cinematographer', l: 'Ski, snowboard & action-sports film' },
        { v: 'Since 2012', l: 'Freeskiing' },
        { v: '10+ years', l: 'Aggressive inline skating before skis' },
        { v: 'Every level', l: 'Coaches beginners to advanced' },
        { v: 'Austrian Alps', l: 'Home base' },
      ],
      tricks: { l: 'Favorite tricks', v: ['Knuckle nose butter 7', 'Tail press variations'] },
      alt: 'Aleksey Bogatyrev on skis, crossing his skis over a rail in a snowy park',
      ig: 'aleksey_bogatyrev',
    },
  },

  // 05 level
  level: {
    kicker: 'Your level',
    h2: ['Start where', 'you are.'],
    sub: 'From your first turn to your next trick.',
    steps: [
      { k: 'Zero', t: 'Never skied or snowboarded?', s: 'We can start from the beginning.' },
      { k: 'Beginner', t: 'Build confidence,', s: 'turns, control and fundamentals.' },
      { k: 'Intermediate', t: 'Clean up technique', s: 'and build stronger riding.' },
      { k: 'Progression', t: 'Carving. Freestyle. Park.', s: 'Specific skills.' },
    ],
    caveat: 'Depending on ability, readiness and mountain conditions.',
    groups: { a: 'Snowboard', b: 'Ski', mid: ['Groups', 'by level'] },
    groupLine: 'Split by discipline first, then by level: experienced riders don’t train in the same group as first-day beginners.',
    note: 'all levels. for real.',
    proof: 'See how riders progress with Ilia',
  },

  // 07 the five days
  schedule: {
    kicker: 'The five days',
    h2: ['5 days.', 'No copy-paste days.'],
    days: [
      { d: '23', m: 'Dec', t: ['Arrive.', 'Christmas market.'], body: 'Arrival and check-in. An evening at the Livigno Christmas market, then the intro meeting: the crew, the coaches, the plan.', tone: 'paper' },
      { d: '24', m: 'Dec', t: ['Slope.', 'Then ice karting.'], body: 'Coached day on the mountain. Ice karting after riding.', tone: 'ice' },
      { d: '25', m: 'Dec', t: ['Slope.', 'Then free time.'], body: 'Coached day on the mountain. The rest of the day is yours.', tone: 'pink' },
      { d: '26', m: 'Dec', t: ['Slope.', 'Then spa.'], body: 'Coached day on the mountain: lock in what you worked on. Spa in the evening.', stamp: 'Spa entry not included', tone: 'red' },
      { d: '27', m: 'Dec', t: ['One more?', 'Then home.'], body: 'Optional skiing or riding on your own, without a coach. Then the road back home.', tone: 'dark' },
    ] as { d: string; m: string; t: string[]; body: string; small?: string; stamp?: string; tone: string }[],
    notes: { xmas: 'christmas!!', arrow: 'then →' },
  },

  // 06 camp life — where the crew goes off the slope
  life: {
    kicker: 'Camp life',
    h2: ['Yes, we leave', 'the slope sometimes.'],
    line: 'Off the board we go together. Here’s where:',
    stamp: 'We’re going',
    acts: [
      { photo: 'christmas-market', cap: 'Christmas market', when: '23 Dec, evening', note: 'Livigno', alt: 'A snowy alpine village street at dusk, strung with lights and red baubles, a lit Christmas tree at the end', src: 'place' },
      { photo: 'ice-karting', cap: 'Ice karting', when: '24 Dec, after riding', alt: 'Two drivers in orange helmets racing red karts side by side on a snow track', src: 'place' },
      { photo: 'sauna', cap: 'Spa', when: '26 Dec, evening', note: 'Entry not included', alt: 'A rider in a felt sauna hat resting in a wooden sauna', src: 'own' },
    ] as { photo: PlacePhoto | 'sauna'; cap: string; when: string; note?: string; alt: string; src: 'place' | 'own' }[],
  },

  // 07 the crew
  crew: {
    kicker: 'Community',
    h2: ['Same mountain.', 'Same crew.'],
    lines: [
      'BAS is a bunch of riders and skiers who train together, eat together and watch each other’s clips at night.',
      'Snowboard and ski culture from the inside: park laps, filming, the jokes from the lift line. Coming alone is normal — you won’t ride alone.',
    ],
    tiles: [
      { photo: 'crew', cap: 'Crew', alt: 'Riders lined up on the snow behind the fence, laughing and throwing horns', pos: '50% 62%' },
      { photo: 'dinner', cap: 'Dinner', alt: 'The whole crew around a long table of pizza boxes after riding', pos: '50% 62%' },
      { photo: 'glacier', cap: 'Alps', alt: 'A rider in a red jacket pulling on goggles above a glacier', pos: '50% 40%' },
      { photo: 'bandana', cap: 'Park', alt: 'A rider in a skull bandana and silver sunglasses looking over the park', pos: '50% 30%' },
      { photo: 'fisheye', cap: 'Snow', alt: 'Fisheye shot of a rider in yellow doing a handplant in the park', pos: '50% 50%' },
    ] as { photo: 'glacier' | 'fisheye' | 'bandana' | 'crew' | 'dinner'; cap: string; alt: string; pos?: string }[],
    note: 'the crew',
    swipe: 'swipe →',
  },

  // 10 price
  price: {
    kicker: 'Price',
    value: '€999',
    h2: 'What’s included?',
    inLabel: 'In',
    outLabel: 'Out',
    included: [
      '3 days of coaching — the best-value package',
      '3-day ski pass',
      '4 nights’ accommodation',
      'Breakfasts',
      'Preparation guide',
      'Exercise set to keep progressing after camp',
      'Pro videos and photos',
      'Ice karting — the one and only',
      'Hotel ⇄ resort transfers',
      'Prizes for best progress',
      'Good atmosphere and new connections',
    ],
    excluded: ['Travel to and from the camp', 'Equipment rental', 'Lunch, dinner & other food and drinks', 'Spa entry'],
    note: 'no small print',
    cta: 'Join the camp',
  },

  // 12 faq
  faq: {
    kicker: 'Questions',
    h2: 'FAQ',
    items: [
      { q: 'I’ve never been on a snowboard / skis. Can I come?', a: 'Yes. Complete beginners are welcome.' },
      { q: 'Can experienced riders join?', a: 'Yes. Groups are divided by discipline and level.' },
      { q: 'Can I come alone?', a: 'Yes.' },
      { q: 'Snowboard or ski?', a: 'Both. There is a snowboard coach and a ski coach.' },
      { q: 'How many people?', a: 'Maximum 15 participants.' },
      { q: 'What’s included in the €999?', a: 'Three days of coaching, a 3-day ski pass, 4 nights at the hotel with breakfast, hotel–resort transfers, ice karting, a preparation guide, an exercise set for after camp, pro videos and photos, and prizes for best progress.' },
      { q: 'What’s not included?', a: 'Travel to and from the camp, equipment rental, lunches and dinners, and spa entry.' },
      { q: 'Where do we stay?', a: 'Meublè Rosalpina, a family-run guesthouse in Valdidentro (Via San Carlo 16), next to Livigno. Transfers to the resort and back are included.' },
      { q: 'What’s the plan day by day?', a: '23 Dec: arrival, the Livigno Christmas market and an intro meeting. 24 Dec: slope, then ice karting. 25 Dec: slope, then free time. 26 Dec: slope, then spa. 27 Dec: optional skiing or riding without a coach, then the road home.' },
      { q: 'Can I ride on December 27?', a: 'Yes, if you want to: it’s optional and on your own, without a coach, before the road home.' },
      { q: 'How do we get there?', a: 'Livigno is 218 km from Milan: 2–3 hours by car, or about 4–6 hours by public transport.' },
      { q: 'Payment / deposit?', a: 'A €250 reservation fee locks in your spot. The remaining €749 is due by 9 December 2026 (two weeks before camp), or in cash when you arrive. Ilia sends you the payment details once you’ve applied.' },
      { q: 'Cancellation?', a: 'You can cancel until 3 December 2026, three weeks before camp starts.' },
    ] as { q: string; a: string; todo?: boolean }[],
  },

  // 13 final poster + application
  apply: {
    issue: 'Issue 01',
    h2: ['See you', 'on the mountain.'],
    poster: [['Italy', ''], ['23—27 Dec', '2026'], ['Sold out', ''], ['€999', '']],
    kicker: 'Apply',
    lead: 'Not a payment — an application. You’ll get an email from me straight away, then I’ll text you to talk it through. — Ilia',
    name: 'Name',
    email: 'Email',
    emailPh: 'you@example.com',
    chat: 'Where should I text you?',
    chats: [['telegram', 'Telegram'], ['instagram', 'Instagram']] as [Chat, string][],
    handle: { telegram: 'Your Telegram', instagram: 'Your Instagram' } as Record<Chat, string>,
    handleHint: { telegram: '@username or phone number', instagram: '@username' } as Record<Chat, string>,
    handlePh: '@yourname',
    discipline: 'Discipline',
    disciplines: ['Snowboard', 'Ski'] as const,
    level: 'Level',
    levels: [['first', 'First time'], ['beginner', 'Beginner'], ['intermediate', 'Intermediate'], ['advanced', 'Advanced']] as [string, string][],
    message: 'Message',
    optional: '(optional)',
    messagePh: 'Anything we should know? What do you want to work on?',
    promo: { toggle: 'Got a code?', label: 'Code', apply: 'Apply', saved: 'Got it — we’ll check it when we confirm your place.', checking: 'Checking…', bad: 'That code didn’t work. Check it, or leave it empty.' },
    submit: 'Apply for BAS CAMP',
    sending: 'Sending…',
    errors: {
      name: 'Your name, please.',
      email: 'Your email, please: that’s where your confirmation goes.',
      emailBad: 'That email looks off.',
      handle: 'Your username, so I can text you.',
      level: 'Pick your level.',
    },
    sent: {
      stamp: 'Application in',
      line: (first: string) => `See you on the mountain, ${first}.`,
      reply: (chat: string) => `I’ve just emailed you the details (check spam if it isn’t there). I’ll text you on ${chat} to confirm your place, riding group and next steps. — Ilia`,
      again: 'Send another',
    },
    // when /api/apply can't take it (no mail key yet, or an outage): the application goes to Ilia as an
    // Instagram DM the rider sends themselves — never a fake "sent"
    handoff: {
      stamp: 'One last step',
      line: 'Send it to Ilia on Instagram.',
      body: 'Your application is ready. Copy it, paste it into the chat with @baskakov74 and hit send. We’ll contact you to confirm your place, riding group and next steps.',
      copy: 'Copy & open Instagram',
      copied: 'Copied — paste it in the chat',
      open: 'Open Instagram only',
      label: 'Your application',
      intro: 'Hi Ilia! I’d like to join BAS CAMP Issue 01, Italy, 23–27 Dec 2026.',
    },
  },
  sticky: { dates: '23—27 Dec', price: '€999', cta: 'Join →' },
  footer: {
    issue: 'BAS CAMP · Issue 01 · Winter 26/27',
    back: '← Back to start',
    toTop: '↑ Back to top',
  },
};

export const seo = {
  title: 'Ilia Baskakov — Pro snowboarder & coach · BAS',
  description: 'Ilia Baskakov, professional snowboarder and coach: 2nd at X Games China, 3× National Champion, Europa Cup podiums, 20 years riding, 1620° biggest spin. Private coaching (€100 an hour, €300 a day) and BAS CAMP, 23–27 December 2026 in Italy.',
  ogAlt: 'Ilia Baskakov — Ride better.',
};

// ---------------------------------------------------------------- camp application emails
// Sent by /api/apply (layout in src/emails/apply.ts). The rider gets a note from Ilia; Ilia gets the
// application with a one-tap link to their chat and a ready message to paste. Same content rules as the site.
/** payment terms: a €250 reservation fee holds the spot, the rest is due two weeks before camp or in cash on arrival */
export const campPay = {
  fee: '€250',
  rest: '€749',
  restBy: '9 December 2026',
  /** TODO(campPayment): how to pay the fee, as Ilia would write it in the chat */
  how: '[how to pay: bank details / link]',
};

export const campMail = {
  from: 'Ilia · BAS CAMP <ilia@bascamp.world>',
  /** TODO(campChannel): t.me link of the BAS CAMP channel; empty = the email leaves that block out */
  channelUrl: '',
  site: 'https://bascamp.world',
  programme: 'https://bascamp.world/BAS-CAMP-training-programme.pdf',
  rider: {
    subject: (first: string) => `${first}, it’s Ilia: got your BAS CAMP application 🤘`,
    preheader: 'Here’s what you sent me and what happens next.',
    hi: 'Hi',
    intro: [
      'This is Ilia. Your application for BAS CAMP Italy just landed in my inbox, and honestly, it made my day. Thank you for wanting to ride with us!',
    ],
    cardTitle: 'Your application',
    cardStamp: 'Not a payment',
    rows: { camp: 'Camp', where: 'Where', when: 'When', discipline: 'Discipline', level: 'Level', chat: 'I’ll text you on', price: 'Price', msg: 'Your note', promo: 'Code' },
    where: 'Livigno, Italian Alps',
    nextTitle: 'What happens next',
    next: [
      (chat: string, handle: string) => `I’ll text you on <b>${chat}</b> (${handle}) myself. No bots, just me.`,
      () => 'I’ll send you everything about the camp and how to pay, and answer any question you’ve got.',
      () => 'Once your spot is confirmed, I’ll add you to the crew chat with the rest of the riders.',
    ],
    payTitle: 'How payment works',
    pay: [
      ['Reservation fee', `${campPay.fee}, locks in your spot`],
      ['The rest', `${campPay.rest} by ${campPay.restBy} (two weeks before camp), or in cash when you arrive`],
    ] as [string, string][],
    payNote: 'I’ll send you the payment details in the chat. Nothing to pay before that.',
    levels: 'Every level is welcome. We split into groups by discipline and level, so you’ll ride with people at your pace.',
    channel: {
      title: 'While you wait',
      body: 'Join the BAS CAMP channel on Telegram. That’s where I post camp news, the packing list and Livigno tips.',
      cta: 'Join the channel →',
    },
    programme: 'Curious what we’ll work on?',
    programmeCta: 'See the camp training programme (PDF)',
    questions: 'Questions before I text you? Just reply to this email. It comes straight to me.',
    bye: 'See you on the mountain!',
    sign: 'Ilia',
    signLine: 'Pro snowboarder & coach · BAS CAMP',
    footer: 'You’re getting this because you applied for BAS CAMP at bascamp.world.',
  },
  // Ilia's notification: in Russian; the ready message to the rider stays in English, like the site
  ilia: {
    subject: (name: string, discipline: string, level: string) => `Новая заявка: ${name} · ${discipline} · ${level}`,
    preheader: (chat: string, handle: string) => `Напиши в ${chat}: ${handle}`,
    title: 'Новая заявка на BAS CAMP',
    rows: { name: 'Имя', email: 'Email', chat: 'Писать в', discipline: 'Дисциплина', level: 'Уровень', msg: 'Сообщение', promo: 'Промокод', at: 'Когда' },
    open: { telegram: 'Написать в Telegram →', instagram: 'Написать в Instagram →' } as Record<Chat, string>,
    openNote: { telegram: 'В Telegram сообщение подставится само (если нет, вставь его из блока ниже).', instagram: 'Instagram не подставляет текст: скопируй сообщение ниже и вставь в чат.' } as Record<Chat, string>,
    readyTitle: 'Готовое сообщение',
    readyNote: 'То, что в [квадратных скобках], заполни перед отправкой.',
    reply: (first: string) => `Ответишь на это письмо, и ответ уйдёт ${first} на email.`,
  },
  /** the message Ilia sends in the chat (step 4); edit freely */
  dm: {
    text: (first: string, discipline: string, level: string) => [
      `Hey ${first}! It’s Ilia from BAS CAMP 🤙 Got your application, thanks for wanting to ride with us!`,
      '',
      'Quick rundown:',
      '🏔 BAS CAMP Italy, 23–27 Dec 2026, Livigno (we stay in Valdidentro)',
      `🏂 3 coached days on the mountain, in a group by level (${discipline.toLowerCase()}, ${level.toLowerCase()})`,
      '🏨 4 nights with breakfast, 3-day ski pass, hotel ⇄ resort transfers, ice karting, pro videos and photos',
      '💶 €999',
      '',
      `To lock in your spot: a ${campPay.fee} reservation fee. ${campPay.how}`,
      `The remaining ${campPay.rest} is due by ${campPay.restBy} (two weeks before camp), or in cash when you arrive.`,
      '',
      'Any questions, fire away. Happy to help!',
    ].join('\n'),
  },
};
