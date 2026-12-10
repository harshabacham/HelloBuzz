import { useState } from 'react';
import { motion } from 'motion/react';
import { RotateCw } from 'lucide-react';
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
  statValue: string;
  statUnit: string;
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
    statValue: ORGANIZER_STORIES[0].statValue,
    statUnit: ORGANIZER_STORIES[0].statUnit,
    quote: ORGANIZER_STORIES[0].quote,
    image: ORGANIZER_STORIES[0].image,
    imageAlt: ORGANIZER_STORIES[0].imageAlt,
    bgColor: 'bg-[#F7C5D0]',
    tilt: 'lg:-rotate-2',
    dropClass: 'lg:mt-4',
  },
  {
    id: ORGANIZER_STORIES[1].id,
    code: '02',
    name: ORGANIZER_STORIES[1].name,
    role: ORGANIZER_STORIES[1].role,
    neighborhood: ORGANIZER_STORIES[1].neighborhood,
    statValue: ORGANIZER_STORIES[1].statValue,
    statUnit: ORGANIZER_STORIES[1].statUnit,
    quote: ORGANIZER_STORIES[1].quote,
    image: ORGANIZER_STORIES[1].image,
    imageAlt: ORGANIZER_STORIES[1].imageAlt,
    bgColor: 'bg-[#F4B41A]',
    tilt: 'lg:rotate-1',
    dropClass: 'lg:mt-10',
  },
  {
    id: ORGANIZER_STORIES[2].id,
    code: '03',
    name: ORGANIZER_STORIES[2].name,
    role: ORGANIZER_STORIES[2].role,
    neighborhood: ORGANIZER_STORIES[2].neighborhood,
    statValue: ORGANIZER_STORIES[2].statValue,
    statUnit: ORGANIZER_STORIES[2].statUnit,
    quote: ORGANIZER_STORIES[2].quote,
    image: ORGANIZER_STORIES[2].image,
    imageAlt: ORGANIZER_STORIES[2].imageAlt,
    bgColor: 'bg-[#8BD3B2]',
    tilt: 'lg:-rotate-1',
    dropClass: 'lg:mt-8',
  },
  {
    id: 'story-4',
    code: '04',
    name: 'Vikram Reddy',
    role: 'Host, Courtyard Espresso',
    neighborhood: 'Jubilee Hills, Hyderabad',
    statValue: '24 / 24',
    statUnit: 'Sunday tables hosted since launch',
    quote:
      'Every Sunday starts with sixteen neighbors around one wooden table—students, architects, and runners sharing coffee before noon.',
    image: '/src/assets/images/hello_chai_table_1794897954247.jpg',
    imageAlt: 'Neighbors laughing and sharing chai and pastries around a sunlit cafe table',
    bgColor: 'bg-[#C4B5FD]',
    tilt: 'lg:rotate-2',
    dropClass: 'lg:mt-3',
  },
];

export function StoriesSection() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({
    [HOST_PASSES[1].id]: true,
  });
  const reducedMotion = usePrefersReducedMotion();

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="stories"
      className="bg-white text-[#141413] py-16 sm:py-24 border-b border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Split Editorial Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 lg:mb-12">
          <SectionHeaderReveal>
            <p className="text-sm font-semibold text-[#E84A27] mb-2">
              Circle Hosts · Tap a pass to flip
            </p>
            <h2 className="font-display font-bold tracking-[-0.01em] leading-[1.06] text-[#141413] text-[clamp(2rem,4.4vw,3.5rem)]">
              Meet the neighbors <span className="text-[#7C6EE6]">behind the tables.</span>
            </h2>
          </SectionHeaderReveal>

          <SectionHeaderReveal delay={0.08}>
            <p className="text-sm sm:text-base text-[#5C5952] max-w-[38ch]">
              Different neighborhoods, real hosts. Hover to tilt or tap any hanging circle pass to
              flip and read their story.
            </p>
          </SectionHeaderReveal>
        </div>

        {/* Hanging Wire + Interactive 3D Flip Pass Cards */}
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
            {HOST_PASSES.map((host, idx) => {
              const isFlipped = Boolean(flippedIds[host.id]);

              return (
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
                  {/* Hanging string & clip */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:flex flex-col items-center mb-1"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#A8A39A]" />
                    <span className="w-px h-7 bg-[#C5C0B6]" />
                    <span className="w-5 h-2.5 rounded-t-md border-2 border-[#A8A39A] border-b-0" />
                  </div>

                  {/* Pointer-reactive TiltFrame + 3D Flip Card */}
                  <TiltFrame maxTilt={5} className="w-full">
                    <button
                      type="button"
                      onClick={() => toggleFlip(host.id)}
                      aria-pressed={isFlipped}
                      aria-label={`${host.name}, ${host.role}. Click to flip card.`}
                      className={`perspective-1000 w-full h-[380px] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E84A27] rounded-2xl transition-transform duration-200 hover:-translate-y-1 ${host.tilt}`}
                    >
                      <div
                        className={`relative w-full h-full preserve-3d transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isFlipped ? 'rotate-y-180' : ''
                        }`}
                      >
                        {/* Front Face */}
                        <div className="absolute inset-0 backface-hidden bg-[#FDFBF7] border border-black/[0.1] rounded-2xl p-3.5 shadow-md flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between text-[11px] font-mono text-[#5C5952] mb-2.5">
                              <span>HELLO CIRCLE HOST</span>
                              <span className="tabular-nums">#{host.code}</span>
                            </div>

                            <div className={`aspect-[4/4.2] w-full overflow-hidden rounded-xl ${host.bgColor} p-1.5`}>
                              <SafeImage
                                src={host.image}
                                alt={host.imageAlt}
                                fallbackTitle={host.name}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            </div>
                          </div>

                          <div className="pt-3 flex items-end justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-display text-lg font-bold text-[#141413] truncate">
                                {host.name}
                              </p>
                              <p className="text-xs text-[#5C5952] truncate">{host.role}</p>
                            </div>

                            <span className="w-8 h-8 rounded-full bg-[#141413] text-white flex items-center justify-center shrink-0">
                              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>

                        {/* Back Face */}
                        <div className="absolute inset-0 backface-hidden rotate-y-180 bg-[linear-gradient(145deg,#F3E8FF_0%,#E0F2FE_48%,#FEF3C7_100%)] border border-black/[0.12] rounded-2xl p-5 shadow-md flex flex-col justify-between text-[#141413]">
                          <div>
                            <div className="flex items-center justify-between text-[11px] font-mono text-[#5C5952] pb-3 border-b border-black/10">
                              <span>NEIGHBORHOOD PASS</span>
                              <span>{host.neighborhood.split(',')[0]}</span>
                            </div>

                            <p className="font-mono text-3xl font-bold text-[#141413] mt-4 tabular-nums">
                              {host.statValue}
                            </p>
                            <p className="text-xs font-semibold text-[#E84A27] mb-3">
                              {host.statUnit}
                            </p>

                            <p className="text-xs sm:text-sm leading-relaxed text-[#141413]">
                              “{host.quote}”
                            </p>
                          </div>

                          <div className="pt-3 border-t border-black/10 flex items-center justify-between gap-2">
                            <div className="min-w-0">
                              <p className="font-display text-sm font-bold truncate">
                                {host.name}
                              </p>
                              <p className="text-[11px] text-[#5C5952] truncate">
                                {host.neighborhood}
                              </p>
                            </div>

                            <span className="w-8 h-8 rounded-full bg-[#141413] text-white flex items-center justify-center shrink-0">
                              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </button>
                  </TiltFrame>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
