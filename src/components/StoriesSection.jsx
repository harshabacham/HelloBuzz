import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ORGANIZER_STORIES } from '../data/helloData';
import { SafeImage } from './SafeImage';
import { SectionHeaderReveal, usePrefersReducedMotion } from './ui/MotionPrimitives';

const CITY_FILTERS = ['All Cities', 'Bengaluru', 'Mumbai', 'Delhi NCR', 'Hyderabad'];

const HOSTS = [
  {
    id: ORGANIZER_STORIES[0].id,
    name: ORGANIZER_STORIES[0].name,
    role: ORGANIZER_STORIES[0].role,
    city: 'Bengaluru',
    area: 'Indiranagar',
    schedule: 'Sun · 4:30 PM',
    metricValue: ORGANIZER_STORIES[0].statValue,
    metricLabel: 'weekly neighbors',
    quote:
      'People two lanes over claim one of twelve chairs and show up on time—no dead group chats.',
    image: '/src/assets/images/hello_reading_circle_color_1794898770103.jpg',
    imageAlt:
      'Neighbors reading paperbacks together under frangipani trees in an outdoor courtyard cafe',
  },
  {
    id: 'host-blr-2',
    name: 'Rohan Kulkarni',
    role: 'Host, 100ft Road Dawn 5K',
    city: 'Bengaluru',
    area: 'Domlur',
    schedule: 'Sat · 6:30 AM',
    metricValue: '20',
    metricLabel: 'seats per sunrise run',
    quote:
      'Easy conversational pace around the block followed by brass-tumbler filter coffee on 100ft Road.',
    image: '/src/assets/images/hello_bengaluru_run_club_1794898749478.jpg',
    imageAlt: 'Neighborhood runners smiling over filter coffee together at sunrise',
  },
  {
    id: ORGANIZER_STORIES[1].id,
    name: ORGANIZER_STORIES[1].name,
    role: ORGANIZER_STORIES[1].role,
    city: 'Mumbai',
    area: 'Bandra West',
    schedule: 'Fri · 8:00 PM',
    metricValue: ORGANIZER_STORIES[1].statValue,
    metricLabel: 'tables zero no-shows',
    quote:
      'When a table is limited to twelve people from the same pin code, everyone meets everyone.',
    image: '/src/assets/images/hello_mumbai_supper_club_1794898749979.jpg',
    imageAlt: 'Neighbors sharing dinner around a wooden table on a leafy Bandra rooftop terrace',
  },
  {
    id: 'host-bom-2',
    name: 'Zoya Merchant',
    role: 'Host, Carter Rd Sketchwalk',
    city: 'Mumbai',
    area: 'Pali Hill',
    schedule: 'Sat · 7:45 AM',
    metricValue: '16',
    metricLabel: 'sketchers per table',
    quote:
      'Watercolors, ink pens, and sea breeze along the promenade before breakfast on Chapel Road.',
    image: '/src/assets/images/hello_weekend_courtyard_ritual_1794898751937.jpg',
    imageAlt: 'Neighbors laughing over filter coffee and sketchbooks in a garden cafe',
  },
  {
    id: ORGANIZER_STORIES[2].id,
    name: ORGANIZER_STORIES[2].name,
    role: ORGANIZER_STORIES[2].role,
    city: 'Delhi NCR',
    area: 'Hauz Khas',
    schedule: 'Sun · 6:45 AM',
    metricValue: ORGANIZER_STORIES[2].statValue,
    metricLabel: 'morning check-ins',
    quote:
      'Hosting a 6:45 AM park walk gave me a weekend ritual and real friends ten minutes away.',
    image: '/src/assets/images/community_run_club_1794846114243.jpg',
    imageAlt: 'Neighbors walking and jogging together through a sunlit neighborhood park',
  },
  {
    id: 'host-del-2',
    name: 'Kabir Malhotra',
    role: 'Host, 35mm Photowalks',
    city: 'Delhi NCR',
    area: 'Green Park',
    schedule: 'Sat · 4:00 PM',
    metricValue: '15',
    metricLabel: 'walkers per golden hour',
    quote:
      'No cameras required—half the crew brings phones and stays for masala chai after the walk.',
    image: '/src/assets/images/hello_sky_circle_1794848119893.jpg',
    imageAlt: 'Group of friends smiling outdoors looking together on an afternoon photowalk',
  },
  {
    id: 'host-hyd-1',
    name: 'Farhan Siddiqui',
    role: 'Host, Sunday Irani Chai',
    city: 'Hyderabad',
    area: 'Jubilee Hills',
    schedule: 'Sun · 9:00 AM',
    metricValue: '16',
    metricLabel: 'seats per chai table',
    quote:
      'Every Sunday starts with sixteen neighbors around one wooden table sharing Irani chai before noon.',
    image: '/src/assets/images/hello_chai_table_1794897954247.jpg',
    imageAlt: 'Neighbors sharing brass cups of steaming Irani chai around a marble cafe table',
  },
  {
    id: 'host-hyd-2',
    name: 'Divya Krishnan',
    role: 'Host, Print & Zine Table',
    city: 'Hyderabad',
    area: 'Road No. 45',
    schedule: 'Sun · 3:30 PM',
    metricValue: '14',
    metricLabel: 'seats per studio table',
    quote:
      'Half the table drops in to trade linocut stamps, sketchbooks, and neighborhood stories offline.',
    image: '/src/assets/images/hello_craft_workshop_1794897952858.jpg',
    imageAlt: 'Neighbors crafting paper zines and prints together around a sunny studio table',
  },
];

export function StoriesSection() {
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const reducedMotion = usePrefersReducedMotion();

  const visibleHosts =
    selectedCity === 'All Cities'
      ? HOSTS
      : HOSTS.filter((host) => host.city === selectedCity);

  const gridClass =
    selectedCity === 'All Cities'
      ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'
      : 'grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6';

  return (
    <section
      id="hosts"
      className="bg-[#F6F9E6] text-[#111110] py-14 sm:py-20 border-b border-black/[0.08]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeaderReveal>
            <p className="font-mono text-xs font-medium text-[#4A4B44] mb-2">
              Verified Circle Hosts · 12–24 Seats
            </p>
            <h2 className="font-display font-bold tracking-[-0.025em] leading-[1.06] text-[#111110] text-[clamp(1.9rem,3.8vw,3rem)]">
              The hosts behind the tables
            </h2>
          </SectionHeaderReveal>

          {/* Interactive City Segmented Filter */}
          <div
            role="tablist"
            aria-label="Filter hosts by city"
            className="flex flex-wrap items-center gap-1 bg-white p-1 rounded-xl border border-[#111110]/10 self-start lg:self-auto"
          >
            {CITY_FILTERS.map((city) => {
              const active = selectedCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCity(city)}
                  className={`relative px-3.5 py-2 min-h-[38px] text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110] ${
                    active ? 'text-[#111110]' : 'text-[#4A4B44] hover:text-[#111110]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="people-city-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 bg-[#E3FF42] rounded-lg"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{city}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCity}
            initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`grid ${gridClass}`}
          >
            {visibleHosts.map((host, idx) => (
              <motion.article
                key={host.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group bg-white border border-[#111110]/10 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#111110]">
                  <SafeImage
                    src={host.image}
                    alt={host.imageAlt}
                    fallbackTitle={host.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-[#4A4B44] mb-1.5">
                      {host.area}, {host.city} · {host.schedule}
                    </p>
                    <h3 className="font-display text-xl font-bold text-[#111110] leading-snug">
                      {host.name}
                    </h3>
                    <p className="text-xs font-medium text-[#4A4B44] mt-0.5">{host.role}</p>

                    <p className="mt-3.5 text-sm leading-[1.6] text-[#2D2E29]">
                      “{host.quote}”
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-black/[0.08] flex items-baseline gap-2">
                    <span className="font-display text-lg font-extrabold text-[#111110] tabular-nums">
                      {host.metricValue}
                    </span>
                    <span className="text-xs text-[#4A4B44]">{host.metricLabel}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
