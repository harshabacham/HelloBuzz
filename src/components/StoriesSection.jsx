import { motion } from 'motion/react';
import { ORGANIZER_STORIES } from '../data/helloData';
import { SafeImage } from './SafeImage';
import {
  SectionHeaderReveal,
  usePrefersReducedMotion,
} from './ui/MotionPrimitives';

const HOST_CARDS = [
  {
    id: ORGANIZER_STORIES[0].id,
    name: ORGANIZER_STORIES[0].name,
    role: ORGANIZER_STORIES[0].role,
    neighborhood: ORGANIZER_STORIES[0].neighborhood,
    quote: ORGANIZER_STORIES[0].quote,
    image: ORGANIZER_STORIES[0].image,
    imageAlt: ORGANIZER_STORIES[0].imageAlt,
  },
  {
    id: ORGANIZER_STORIES[1].id,
    name: ORGANIZER_STORIES[1].name,
    role: ORGANIZER_STORIES[1].role,
    neighborhood: ORGANIZER_STORIES[1].neighborhood,
    quote: ORGANIZER_STORIES[1].quote,
    image: ORGANIZER_STORIES[1].image,
    imageAlt: ORGANIZER_STORIES[1].imageAlt,
  },
  {
    id: ORGANIZER_STORIES[2].id,
    name: ORGANIZER_STORIES[2].name,
    role: ORGANIZER_STORIES[2].role,
    neighborhood: ORGANIZER_STORIES[2].neighborhood,
    quote: ORGANIZER_STORIES[2].quote,
    image: ORGANIZER_STORIES[2].image,
    imageAlt: ORGANIZER_STORIES[2].imageAlt,
  },
  {
    id: 'story-4',
    name: 'Vikram Reddy',
    role: 'Host, Courtyard Espresso',
    neighborhood: 'Jubilee Hills, Hyderabad',
    quote:
      'Every Sunday starts with sixteen neighbors around one wooden table sharing coffee before noon.',
    image: '/src/assets/images/hello_chai_table_1794897954247.jpg',
    imageAlt: 'Neighbors laughing and sharing chai and pastries around a sunlit cafe table',
  },
];

export function StoriesSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="stories"
      className="bg-[#F6F9E6] text-[#111110] py-16 sm:py-24 border-b border-black/[0.08]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <SectionHeaderReveal>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#111110] mb-3">
              <span
                className="w-2.5 h-2.5 rounded-sm bg-[#E3FF42] border border-[#111110]/25"
                aria-hidden="true"
              />
              <span>Circle Hosts</span>
            </p>
            <h2 className="font-display font-bold tracking-[-0.02em] leading-[1.06] text-[#111110] text-[clamp(2rem,4.4vw,3.5rem)]">
              Meet the neighbors{' '}
              <span className="inline-block bg-[#E3FF42] text-[#111110] px-2.5 py-0.5 rounded-xl">
                behind the tables.
              </span>
            </h2>
          </SectionHeaderReveal>

          <SectionHeaderReveal delay={0.08}>
            <p className="text-sm sm:text-base text-[#4A4B44] max-w-[38ch]">
              Different neighborhoods, real hosts welcoming solo visitors to local tables across
              the city.
            </p>
          </SectionHeaderReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOST_CARDS.map((host, idx) => (
            <motion.article
              key={host.id}
              initial={reducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{
                duration: 0.4,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-white border border-[#111110]/10 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:border-[#111110]/30 hover:shadow-sm"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#111110]">
                <SafeImage
                  src={host.image}
                  alt={host.imageAlt}
                  fallbackTitle={host.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <span className="inline-block bg-[#E3FF42] text-[#111110] font-mono text-[11px] font-bold px-2 py-0.5 rounded-md mb-2">
                    {host.neighborhood.split(',')[0]}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#111110] leading-snug">
                    {host.name}
                  </h3>
                  <p className="text-xs text-[#4A4B44] mt-0.5">{host.role}</p>
                </div>

                <p className="text-[13px] leading-relaxed text-[#2D2E29] pt-3.5 border-t border-black/[0.08]">
                  “{host.quote}”
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
