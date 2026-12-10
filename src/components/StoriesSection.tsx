import { motion } from 'motion/react';
import { ORGANIZER_STORIES } from '../data/helloData';
import { SafeImage } from './SafeImage';
import {
  SectionHeaderReveal,
  TiltFrame,
  usePrefersReducedMotion,
} from './ui/MotionPrimitives';

interface PassHost {
  id: string;
  code: string;
  name: string;
  role: string;
  neighborhood: string;
  quote: string;
  image: string;
  imageAlt: string;
  bgColor: string;
  tilt: string;
  dropClass: string;
}

const HOST_PASSES: PassHost[] = [
  {
    id: ORGANIZER_STORIES[0].id,
    code: '01',
    name: ORGANIZER_STORIES[0].name,
    role: ORGANIZER_STORIES[0].role,
    neighborhood: ORGANIZER_STORIES[0].neighborhood,
    quote: ORGANIZER_STORIES[0].quote,
    image: ORGANIZER_STORIES[0].image,
    imageAlt: ORGANIZER_STORIES[0].imageAlt,
    bgColor: 'bg-[#E3FF42]',
    tilt: 'lg:-rotate-2',
    dropClass: 'lg:mt-4',
  },
  {
    id: ORGANIZER_STORIES[1].id,
    code: '02',
    name: ORGANIZER_STORIES[1].name,
    role: ORGANIZER_STORIES[1].role,
    neighborhood: ORGANIZER_STORIES[1].neighborhood,
    quote: ORGANIZER_STORIES[1].quote,
    image: ORGANIZER_STORIES[1].image,
    imageAlt: ORGANIZER_STORIES[1].imageAlt,
    bgColor: 'bg-[#111110]',
    tilt: 'lg:rotate-1',
    dropClass: 'lg:mt-10',
  },
  {
    id: ORGANIZER_STORIES[2].id,
    code: '03',
    name: ORGANIZER_STORIES[2].name,
    role: ORGANIZER_STORIES[2].role,
    neighborhood: ORGANIZER_STORIES[2].neighborhood,
    quote: ORGANIZER_STORIES[2].quote,
    image: ORGANIZER_STORIES[2].image,
    imageAlt: ORGANIZER_STORIES[2].imageAlt,
    bgColor: 'bg-[#EAF98E]',
    tilt: 'lg:-rotate-1',
    dropClass: 'lg:mt-8',
  },
  {
    id: 'story-4',
    code: '04',
    name: 'Vikram Reddy',
    role: 'Host, Courtyard Espresso',
    neighborhood: 'Jubilee Hills, Hyderabad',
    quote:
      'Every Sunday starts with sixteen neighbors around one wooden table sharing coffee before noon.',
    image: '/src/assets/images/hello_chai_table_1794897954247.jpg',
    imageAlt: 'Neighbors laughing and sharing chai and pastries around a sunlit cafe table',
    bgColor: 'bg-[#E4E4DF]',
    tilt: 'lg:rotate-2',
    dropClass: 'lg:mt-3',
  },
];

export function StoriesSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="stories"
      className="bg-white text-[#111110] py-16 sm:py-24 border-b border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <SectionHeaderReveal>
            <p className="text-sm font-semibold text-[#4D5D00] mb-2">
              Circle Hosts
            </p>
            <h2 className="font-display font-bold tracking-[-0.01em] leading-[1.06] text-[#111110] text-[clamp(2rem,4.4vw,3.5rem)]">
              Meet the neighbors{' '}
              <span className="inline-block bg-[#E3FF42] text-[#111110] px-2.5 py-0.5 rounded-xl">
                behind the tables.
              </span>
            </h2>
          </SectionHeaderReveal>

          <SectionHeaderReveal delay={0.08}>
            <p className="text-sm sm:text-base text-[#5C5B56] max-w-[38ch]">
              Different neighborhoods, real hosts welcoming solo visitors to local tables across
              the city.
            </p>
          </SectionHeaderReveal>
        </div>

        <div className="relative pt-4">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 70"
            preserveAspectRatio="none"
            className="hidden lg:block w-full h-16 pointer-events-none -mb-6"
          >
            <path
              d="M 40 12 Q 600 68 1160 12"
              stroke="#D6D3CB"
              strokeWidth="2"
              fill="none"
            />
          </svg>

          <div className="flex lg:grid lg:grid-cols-4 gap-6 overflow-x-auto lg:overflow-visible no-scrollbar snap-x snap-mandatory pb-4 pt-2 px-1">
            {HOST_PASSES.map((host, idx) => (
              <motion.div
                key={host.id}
                initial={reducedMotion ? undefined : { opacity: 0, y: 24, rotate: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 22,
                  delay: idx * 0.08,
                }}
                className={`snap-center shrink-0 w-[272px] sm:w-[290px] lg:w-auto flex flex-col items-center ${host.dropClass}`}
              >
                <div
                  aria-hidden="true"
                  className="hidden lg:flex flex-col items-center mb-1"
                >
                  <span className="w-2 h-2 rounded-full bg-[#A8A39A]" />
                  <span className="w-px h-7 bg-[#C5C0B6]" />
                  <span className="w-5 h-2.5 rounded-t-md border-2 border-[#A8A39A] border-b-0" />
                </div>

                <TiltFrame maxTilt={4} className="w-full">
                  <article
                    className={`w-full bg-[#F6F6F4] border border-black/[0.08] rounded-2xl p-3.5 shadow-md flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${host.tilt}`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-mono text-[#5C5B56] mb-2.5">
                        <span>{host.neighborhood.split(',')[0]}</span>
                        <span className="tabular-nums font-semibold text-[#111110]">#{host.code}</span>
                      </div>

                      <div className={`aspect-[4/3.6] w-full overflow-hidden rounded-xl ${host.bgColor} p-1.5`}>
                        <SafeImage
                          src={host.image}
                          alt={host.imageAlt}
                          fallbackTitle={host.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="pt-3.5 space-y-2">
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#111110] truncate">
                          {host.name}
                        </h3>
                        <p className="text-xs text-[#5C5B56] truncate">{host.role}</p>
                      </div>
                      <p className="text-xs leading-relaxed text-[#3A3A36] pt-2 border-t border-black/[0.06] line-clamp-3">
                        “{host.quote}”
                      </p>
                    </div>
                  </article>
                </TiltFrame>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
