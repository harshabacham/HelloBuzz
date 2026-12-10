import MarkerWordmarkFooter from './MarkerWordmarkFooter';
import { GOOGLE_PLAY_URL } from './ui/StoreBadges';

const HELLO_FOOTER_COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Community', href: '/community' },
      { label: 'People', href: '/people' },
      { label: 'How It Works', href: '/how-it-works' },
    ],
  },
  {
    title: 'Trust & App',
    links: [
      { label: 'Safety', href: '/safety' },
      { label: 'Get on Google Play', href: GOOGLE_PLAY_URL },
      { label: 'Circle Formats', href: '/community' },
      { label: 'Neighborhood Hosts', href: '/people' },
    ],
  },
  {
    title: 'elloh',
    links: [
      { label: 'com.hellobuzz.in', href: GOOGLE_PLAY_URL },
      { label: 'Check-In Flow', href: '/how-it-works' },
      { label: 'Member Stories', href: '/people' },
    ],
  },
];

export function Footer() {
  return (
    <MarkerWordmarkFooter
      columns={HELLO_FOOTER_COLUMNS}
      email="childsafety@hellobuzz.in"
      timeZone="Asia/Kolkata"
      zoneLabel="IST"
      availability="elloh · Android Showcase"
      owner="elloh"
      year={2026}
    />
  );
}
