export type HappeningCategory = 'All' | 'Movement' | 'Food & Chai' | 'Books & Music' | 'Craft';

export interface HappeningItem {
  id: string;
  title: string;
  category: Exclude<HappeningCategory, 'All'>;
  schedule: string;
  venue: string;
  host: string;
  spotsLeft: number;
  capacity: number;
  distanceKm: number;
  vibeNote: string;
}

export interface NeighborhoodCircle {
  id: string;
  city: string;
  neighborhood: string;
  pinCode: string;
  activeCircles: number;
  weeklyGatherings: number;
  featuredHappenings: HappeningItem[];
}

export interface HeroMomentCard {
  id: string;
  title: string;
  meta: string;
  neighborhood: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface OrganizerStory {
  id: string;
  name: string;
  role: string;
  neighborhood: string;
  statValue: string;
  statUnit: string;
  quote: string;
  image: string;
  imageAlt: string;
}

export const HERO_MOMENTS: HeroMomentCard[] = [
  {
    id: 'moment-courtyard',
    title: 'Golden Hour Espresso & Sketchbooks',
    meta: 'Thu · 6:00 PM · 14 neighbors',
    neighborhood: 'Indiranagar 12th Main',
    image: '/src/assets/images/hello_weekend_courtyard_ritual_1794898751937.jpg',
    imageAlt: 'Neighbors laughing over filter coffee and sketchbooks at a terracotta garden cafe in Bengaluru',
    caption: 'Small courtyard tables capped at 16 people so everyone at the table actually meets.',
  },
  {
    id: 'moment-run',
    title: 'Dawn 5K & South Indian Filter Coffee',
    meta: 'Sat · 6:30 AM · 22 runners',
    neighborhood: 'Bandra Carter Road',
    image: '/src/assets/images/hello_bengaluru_run_club_1794898749478.jpg',
    imageAlt: 'Neighborhood runners laughing together over morning filter coffee under rain trees',
    caption: 'Pace-inclusive block runs that end at a corner darshini instead of a leaderboard.',
  },
  {
    id: 'moment-supper',
    title: 'Candlelit Rooftop Supper Table',
    meta: 'Fri · 8:00 PM · 12 seats',
    neighborhood: 'Pali Hill Terrace',
    image: '/src/assets/images/hello_mumbai_supper_club_1794898749979.jpg',
    imageAlt: 'Indian neighbors sharing a home-cooked coastal dinner on a bougainvillea-lit Bandra terrace',
    caption: 'Home-cooked regional menus shared with neighbors from the same pin code.',
  },
  {
    id: 'moment-vinyl',
    title: 'Silent Reading & Paperback Swap',
    meta: 'Sun · 4:30 PM · 18 guests',
    neighborhood: 'Hauz Khas Studio',
    image: '/src/assets/images/hello_reading_circle_color_1794898770103.jpg',
    imageAlt: 'Weekend silent reading circle and paperback book swap under frangipani trees in a garden cafe',
    caption: 'Bring one dog-eared novel, trade notes over iced coffee, leave with something new.',
  },
];

export const PLATFORM_PILLARS = [
  {
    value: '4.2 km',
    label: 'Median walk-or-cycle radius',
  },
  {
    value: '12–24',
    label: 'Seats per neighborhood circle',
  },
  {
    value: '48 hrs',
    label: 'Live hyper-local pulse window',
  },
  {
    value: '0',
    label: 'Algorithmic rage feeds',
  },
];

export const HAPPENING_CATEGORIES: HappeningCategory[] = [
  'All',
  'Movement',
  'Food & Chai',
  'Books & Music',
  'Craft',
];

export const NEIGHBORHOODS: NeighborhoodCircle[] = [
  {
    id: 'indiranagar',
    city: 'Bengaluru',
    neighborhood: 'Indiranagar & Domlur',
    pinCode: '560038',
    activeCircles: 38,
    weeklyGatherings: 64,
    featuredHappenings: [
      {
        id: 'blr-1',
        title: '100ft Road Dawn 5K & Filter Coffee',
        category: 'Movement',
        schedule: 'Sat · 6:30 AM',
        venue: '12th Main Park Gate',
        host: 'Rohan Kulkarni',
        spotsLeft: 6,
        capacity: 20,
        distanceKm: 0.8,
        vibeNote: 'Easy conversational 6:30/km pace, followed by brass-tumbler coffee on 100ft Road.',
      },
      {
        id: 'blr-2',
        title: 'Silent Reading & Paperback Swap',
        category: 'Books & Music',
        schedule: 'Sun · 4:30 PM',
        venue: 'Defence Colony Courtyard',
        host: 'Meera Nair',
        spotsLeft: 4,
        capacity: 14,
        distanceKm: 1.3,
        vibeNote: '45 minutes of phone-free reading under the rain trees, then 30 minutes of book trades.',
      },
      {
        id: 'blr-3',
        title: 'Acoustic Guitar & Irani Chai Jam',
        category: 'Food & Chai',
        schedule: 'Wed · 7:15 PM',
        venue: 'HAL 2nd Stage Terrace',
        host: 'Arjun Menon',
        spotsLeft: 5,
        capacity: 16,
        distanceKm: 1.9,
        vibeNote: 'Unplugged neighborhood jam. Bring an instrument or just pull up a plastic chair.',
      },
    ],
  },
  {
    id: 'bandra',
    city: 'Mumbai',
    neighborhood: 'Bandra West & Pali Hill',
    pinCode: '400050',
    activeCircles: 44,
    weeklyGatherings: 72,
    featuredHappenings: [
      {
        id: 'bom-1',
        title: 'Carter Road Promenade Sketchwalk',
        category: 'Craft',
        schedule: 'Sat · 7:45 AM',
        venue: 'Otters Club Corner',
        host: 'Zoya Merchant',
        spotsLeft: 8,
        capacity: 16,
        distanceKm: 0.6,
        vibeNote: 'Watercolors, ink pens, and sea breeze sketching along the promenade.',
      },
      {
        id: 'bom-2',
        title: 'Coastal Konkan Home Supper Club',
        category: 'Food & Chai',
        schedule: 'Fri · 8:00 PM',
        venue: 'Chapel Road Studio',
        host: 'Siddharth Rao',
        spotsLeft: 3,
        capacity: 12,
        distanceKm: 1.1,
        vibeNote: 'Four-course home-cooked coastal meal around one communal teak table.',
      },
      {
        id: 'bom-3',
        title: 'Indie Cinema & Post-Screening Talk',
        category: 'Books & Music',
        schedule: 'Sun · 6:00 PM',
        venue: 'Ranwar Village Loft',
        host: 'Kavya Deshmukh',
        spotsLeft: 5,
        capacity: 18,
        distanceKm: 1.5,
        vibeNote: 'Short-film showcase by local directors followed by open courtyard Q&A.',
      },
    ],
  },
  {
    id: 'hauzkhas',
    city: 'Delhi NCR',
    neighborhood: 'Hauz Khas & Green Park',
    pinCode: '110016',
    activeCircles: 31,
    weeklyGatherings: 51,
    featuredHappenings: [
      {
        id: 'del-1',
        title: 'Deer Park Birdwatching & Tea Walk',
        category: 'Movement',
        schedule: 'Sun · 6:45 AM',
        venue: 'Safdarjung Tomb Gate',
        host: 'Ananya Verma',
        spotsLeft: 7,
        capacity: 18,
        distanceKm: 0.9,
        vibeNote: 'Spot rose-ringed parakeets and owls before the city wakes up. Binoculars optional.',
      },
      {
        id: 'del-2',
        title: '35mm Film Camera Photowalk',
        category: 'Craft',
        schedule: 'Sat · 4:00 PM',
        venue: 'Hauz Khas Fort Steps',
        host: 'Kabir Malhotra',
        spotsLeft: 6,
        capacity: 15,
        distanceKm: 1.4,
        vibeNote: 'Golden-hour architectural walk around the medieval reservoir and market lanes.',
      },
      {
        id: 'del-3',
        title: 'Neighborhood Board Game & Chai Table',
        category: 'Food & Chai',
        schedule: 'Thu · 7:30 PM',
        venue: 'Green Park Market Cafe',
        host: 'Nisha Kapoor',
        spotsLeft: 4,
        capacity: 12,
        distanceKm: 1.8,
        vibeNote: 'Catan, Sequence, and masala chai. Solo attendees are matched straight to a table.',
      },
    ],
  },
  {
    id: 'jubileehills',
    city: 'Hyderabad',
    neighborhood: 'Jubilee Hills & Banjara',
    pinCode: '500033',
    activeCircles: 29,
    weeklyGatherings: 47,
    featuredHappenings: [
      {
        id: 'hyd-1',
        title: 'KBR Park Perimeter Morning Walk',
        category: 'Movement',
        schedule: 'Sat · 6:15 AM',
        venue: 'KBR Main Entrance',
        host: 'Vikram Reddy',
        spotsLeft: 9,
        capacity: 24,
        distanceKm: 0.7,
        vibeNote: '5 km loop around the national park canopy with easy introductions.',
      },
      {
        id: 'hyd-2',
        title: 'Regional Zine & Printmaking Table',
        category: 'Craft',
        schedule: 'Sun · 3:30 PM',
        venue: 'Road No. 45 Courtyard',
        host: 'Divya Krishnan',
        spotsLeft: 5,
        capacity: 14,
        distanceKm: 1.6,
        vibeNote: 'Hands-on linocut stamps, risograph zines, and neighborhood storytelling.',
      },
      {
        id: 'hyd-3',
        title: 'Sunday Morning Irani Chai Meetup',
        category: 'Food & Chai',
        schedule: 'Sun · 9:00 AM',
        venue: 'Film Nagar Corner',
        host: 'Farhan Siddiqui',
        spotsLeft: 6,
        capacity: 16,
        distanceKm: 2.1,
        vibeNote: 'Osmania biscuits, Irani chai, and unhurried Sunday morning conversation.',
      },
    ],
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Pick your corner',
    description:
      'Set your walking or cycling radius once. HELLO hides cross-town noise so you only see plans happening within 1–5 km of your street.',
    appHint: 'Radius locked to your pin code · zero city-wide clutter',
  },
  {
    step: '02',
    title: 'Step into a circle',
    description:
      'Every gathering shows exact seat caps, host verification, and real venue landmarks—so showing up solo never feels awkward.',
    appHint: 'Small-table limits (12–24 seats) · instant spot confirmation',
  },
  {
    step: '03',
    title: 'Show up in person',
    description:
      'Check in at the gate or cafe table without endless group-chat chatter. Turn familiar lanes into a living neighborhood.',
    appHint: '48-hour live cadence · real-world presence first',
  },
];

export const ORGANIZER_STORIES: OrganizerStory[] = [
  {
    id: 'story-1',
    name: 'Meera Nair',
    role: 'Host, Silent Reading Circle',
    neighborhood: 'Indiranagar, Bengaluru',
    statValue: '5 → 18',
    statUnit: 'weekly neighbors in 90 days',
    quote:
      'Before HELLO, organizing a Sunday book hour meant chasing three dead messaging groups. Now people two lanes over claim one of twelve chairs and show up on time.',
    image: '/src/assets/images/hello_reading_circle_color_1794898770103.jpg',
    imageAlt: 'Neighbors reading paperbacks together under frangipani trees in an outdoor courtyard cafe',
  },
  {
    id: 'story-2',
    name: 'Siddharth Rao',
    role: 'Host, Coastal Supper Table',
    neighborhood: 'Bandra West, Mumbai',
    statValue: '14 / 14',
    statUnit: 'consecutive tables with zero no-shows',
    quote:
      'Small caps changed everything. When a table is limited to twelve people from the same pin code, guests arrive curious to meet the neighbor next to them.',
    image: '/src/assets/images/hello_mumbai_supper_club_1794898749979.jpg',
    imageAlt: 'Neighbors sharing dinner around a wooden table on a leafy Bandra rooftop terrace',
  },
  {
    id: 'story-3',
    name: 'Ananya Verma',
    role: 'Coordinator, Dawn Park Walks',
    neighborhood: 'Hauz Khas, Delhi NCR',
    statValue: '320+',
    statUnit: 'morning check-ins logged',
    quote:
      'I moved to South Delhi knowing nobody on my street. Hosting a 6:45 AM walk on HELLO gave me a Saturday ritual and friends who live ten minutes away.',
    image: '/src/assets/images/hello_bengaluru_run_club_1794898749478.jpg',
    imageAlt: 'Neighborhood runners smiling over filter coffee together at sunrise',
  },
];
