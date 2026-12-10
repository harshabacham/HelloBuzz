import { SafeImage } from './SafeImage';
import {
  MotionCardEntrance,
  SectionHeaderReveal,
  SpotlightSurface,
} from './ui/MotionPrimitives';

interface SpotlightMember {
  id: string;
  name: string;
  occupation: string;
  neighborhood: string;
  circle: string;
  tenure: string;
  quote: string;
  avatar: string;
}

const SPOTLIGHT_MEMBERS: SpotlightMember[] = [
  {
    id: 'sp-1',
    name: 'Priya Deshpande',
    occupation: 'Product Illustrator',
    neighborhood: 'Indiranagar, Bengaluru',
    circle: 'Silent Reading Circle',
    tenure: '14 Sundays attended',
    quote:
      'I worked from home for two years without knowing a single neighbor. One Sunday reading hour on 12th Main turned into a regular Thursday dinner crew.',
    avatar: '/src/assets/images/hello_portrait_priya_1794897954208.jpg',
  },
  {
    id: 'sp-2',
    name: 'Arjun Kulkarni',
    occupation: 'Civil Engineer',
    neighborhood: 'Bandra West, Mumbai',
    circle: 'Carter Rd Sketchwalk',
    tenure: '9 weekend walks',
    quote:
      'Showing up solo used to feel intimidating. Because HELLO caps every walk at sixteen neighbors, you actually learn everyone’s name in the first ten minutes.',
    avatar: '/src/assets/images/hello_phone_portrait_two_1794848120490.jpg',
  },
  {
    id: 'sp-3',
    name: 'Zoya Merchant',
    occupation: 'Bakery Founder',
    neighborhood: 'Pali Hill, Mumbai',
    circle: 'Coastal Supper Table',
    tenure: '6 dinners hosted',
    quote:
      'Zero group-chat spam, zero flaky RSVPs. Neighbors from three lanes away claim a seat, bring dessert, and stay talking past midnight.',
    avatar: '/src/assets/images/hello_portrait_zoya_1794897956014.jpg',
  },
  {
    id: 'sp-4',
    name: 'Farhan Siddiqui',
    occupation: 'Sound Designer',
    neighborhood: 'Jubilee Hills, Hyderabad',
    circle: 'Sunday Irani Chai Meetup',
    tenure: '11 Sunday mornings',
    quote:
      'I moved to Hyderabad for a studio project and joined a 9 AM chai table on Road 45. Those same five neighbors came to my first listening session.',
    avatar: '/src/assets/images/hello_portrait_farhan_1794897955005.jpg',
  },
  {
    id: 'sp-5',
    name: 'Kavya Subramanian',
    occupation: 'Urban Planner',
    neighborhood: 'Hauz Khas, Delhi NCR',
    circle: 'Deer Park Dawn Walk',
    tenure: '18 morning check-ins',
    quote:
      'HELLO treats a city like a series of real walkable villages instead of a giant feed. Every meetup starts within fifteen minutes of my front door.',
    avatar: '/src/assets/images/hello_phone_portrait_one_1794848120077.jpg',
  },
  {
    id: 'sp-6',
    name: 'Nikhil Bansal',
    occupation: 'Architect',
    neighborhood: 'Domlur, Bengaluru',
    circle: 'Paperback & Vinyl Swap',
    tenure: '8 swaps attended',
    quote:
      'Trading books in person beats scrolling book recommendations alone. Half my apartment shelf now has handwritten notes from neighbors down the road.',
    avatar: '/src/assets/images/hello_craft_workshop_1794897952858.jpg',
  },
];

function SpotlightCard({ member }: { member: SpotlightMember }) {
  return (
    <SpotlightSurface
      spotlightColor="rgba(227, 255, 66, 0.28)"
      className="w-[300px] sm:w-[350px] shrink-0 bg-white border border-black/[0.08] rounded-2xl p-5 sm:p-6 shadow-xs"
    >
      <div className="h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-3.5 mb-4">
            <div className="w-12 h-12 rounded-full overflow-hidden border border-black/10 bg-[#F6F6F4] shrink-0">
              <SafeImage
                src={member.avatar}
                alt={`${member.name} in ${member.neighborhood}`}
                fallbackTitle={member.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-display text-base font-bold text-[#111110] truncate">
                {member.name}
              </h3>
              <p className="text-xs text-[#5C5B56] truncate">
                {member.occupation} · {member.neighborhood}
              </p>
            </div>
          </div>

          <blockquote className="text-sm sm:text-[15px] leading-[1.6] text-[#111110] mb-5">
            “{member.quote}”
          </blockquote>
        </div>

        <div className="pt-3.5 border-t border-black/[0.06] flex items-center justify-between gap-2 text-xs text-[#5C5B56]">
          <span className="font-medium text-[#111110] truncate">{member.circle}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono text-[11px] tabular-nums shrink-0">{member.tenure}</span>
        </div>
      </div>
    </SpotlightSurface>
  );
}

export function MemberSpotlights() {
  return (
    <section
      id="spotlights"
      aria-label="Member Spotlights"
      className="bg-white text-[#111110] py-16 sm:py-22 border-b border-black/[0.06] overflow-hidden"
    >
      <SectionHeaderReveal className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 mb-9 sm:mb-10">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#4D5D00] mb-2">
            Member Spotlights
          </p>
          <h2 className="font-display font-bold tracking-[-0.01em] leading-[1.06] text-[#111110] text-[clamp(2rem,4vw,3.3rem)]">
            Real neighbors, real stories from the block.
          </h2>
        </div>
      </SectionHeaderReveal>

      <MotionCardEntrance direction="up" delay={0.08}>
        <div className="relative w-full overflow-x-auto md:overflow-hidden no-scrollbar px-4 sm:px-0">
          <div className="animate-hello-marquee hover:[animation-play-state:paused] gap-5 py-2">
            {SPOTLIGHT_MEMBERS.map((member) => (
              <SpotlightCard key={member.id} member={member} />
            ))}
            <div className="flex gap-5" aria-hidden="true">
              {SPOTLIGHT_MEMBERS.map((member) => (
                <SpotlightCard key={`${member.id}-dup`} member={member} />
              ))}
            </div>
          </div>
        </div>
      </MotionCardEntrance>
    </section>
  );
}
