import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUpRight, BookOpen, Coffee, Compass, Palette } from 'lucide-react';
import { HERO_MOMENTS, HappeningCategory } from '../data/helloData';
import { SafeImage } from './SafeImage';
import {
  MotionCardEntrance,
  SectionHeaderReveal,
  SpotlightSurface,
  TiltFrame,
  usePrefersReducedMotion,
} from './ui/MotionPrimitives';
import { GOOGLE_PLAY_URL, StoreBadges } from './ui/StoreBadges';
import { HelloLogo } from './ui/HelloLogo';

interface VibeTribeShowcaseProps {
  onJumpToCategory?: (category: HappeningCategory) => void;
}

const MOSAIC_TOP = [
  { id: 'm1', name: 'Priya', image: '/src/assets/images/hello_portrait_priya_1794897954208.jpg' },
  { id: 'm2', name: 'Diya', image: '/src/assets/images/hello_phone_portrait_one_1794848120077.jpg' },
  { id: 'm3', name: 'Rohan', image: HERO_MOMENTS[1].image },
  { id: 'm4', name: 'Farhan', image: '/src/assets/images/hello_portrait_farhan_1794897955005.jpg' },
  { id: 'm5', name: 'Ananya', image: '/src/assets/images/hello_craft_workshop_1794897952858.jpg' },
  { id: 'm6', name: 'Vikram', image: HERO_MOMENTS[2].image },
];

const MOSAIC_BOTTOM = [
  { id: 'm7', name: 'Zoya', image: '/src/assets/images/hello_portrait_zoya_1794897956014.jpg' },
  { id: 'm8', name: 'Kabir', image: '/src/assets/images/hello_phone_portrait_two_1794848120490.jpg' },
  { id: 'm9', name: 'Naina', image: HERO_MOMENTS[3].image },
  { id: 'm10', name: 'Siddharth', image: '/src/assets/images/hello_chai_table_1794897954247.jpg' },
  { id: 'm11', name: 'Meera', image: HERO_MOMENTS[0].image },
  { id: 'm12', name: 'Arjun', image: '/src/assets/images/hello_sky_circle_1794848119893.jpg' },
];

const IDENTITY_LINES = [
  'Verified Hosts',
  'Neighborhood Identity',
  'Public Venue Standards',
  '48-Hour Live Cadence',
];

const CATEGORY_QUICK_ICONS: Array<{
  category: HappeningCategory;
  label: string;
  Icon: typeof Compass;
}> = [
  { category: 'Movement', label: 'Movement', Icon: Compass },
  { category: 'Food & Chai', label: 'Food & Chai', Icon: Coffee },
  { category: 'Books & Music', label: 'Books & Music', Icon: BookOpen },
  { category: 'Craft', label: 'Craft', Icon: Palette },
];

export function VibeTribeShowcase({ onJumpToCategory }: VibeTribeShowcaseProps) {
  const [bentoHovered, setBentoHovered] = useState(false);
  const [activeIdentityIdx, setActiveIdentityIdx] = useState<number>(1);
  const mosaicRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: mosaicRef,
    offset: ['start end', 'end start'],
  });
  const topRowX = useTransform(scrollYProgress, [0, 1], [-28, 28]);
  const bottomRowX = useTransform(scrollYProgress, [0, 1], [28, -28]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActiveIdentityIdx((prev) => (prev + 1) % IDENTITY_LINES.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section aria-label="Neighborhood Showcase" className="bg-white text-[#111110]">
      {/* 1. Scroll-Driven Opposing Mosaic Rows */}
      <div ref={mosaicRef} className="py-16 sm:py-22 border-b border-black/[0.06] overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <motion.div
            style={reducedMotion ? undefined : { x: topRowX }}
            className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 mb-10 sm:mb-12"
          >
            {MOSAIC_TOP.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? undefined : { opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={reducedMotion ? undefined : { y: -6, scale: 1.04 }}
                transition={{
                  opacity: { duration: 0.35, delay: idx * 0.04 },
                  scale: { type: 'spring', stiffness: 300, damping: 22, delay: idx * 0.04 },
                }}
                className={`aspect-square rounded-2xl overflow-hidden border border-black/[0.08] bg-[#F6F6F7] shadow-xs ${
                  idx % 2 === 1 ? 'sm:translate-y-3' : ''
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={`${item.name} in HELLO neighborhood circle`}
                  fallbackTitle={item.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </motion.div>

          <SectionHeaderReveal className="max-w-xl mx-auto text-center py-4 sm:py-6">
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.08] text-[#111110] text-[clamp(2.1rem,4.6vw,3.5rem)] mb-3">
              You will find yourself
              <br />
              among neighbors
            </h2>
            <p className="text-sm sm:text-base text-[#5C5952] max-w-[40ch] mx-auto mb-6">
              Dive into living neighborhood circles where familiar faces and weekend plans meet
              effortlessly.
            </p>
            <StoreBadges showIosNote />
          </SectionHeaderReveal>

          <motion.div
            style={reducedMotion ? undefined : { x: bottomRowX }}
            className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4 mt-10 sm:mt-12"
          >
            {MOSAIC_BOTTOM.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? undefined : { opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 'some' }}
                whileHover={reducedMotion ? undefined : { y: -6, scale: 1.04 }}
                transition={{
                  opacity: { duration: 0.35, delay: idx * 0.04 },
                  scale: { type: 'spring', stiffness: 300, damping: 22, delay: idx * 0.04 },
                }}
                className={`aspect-square rounded-2xl overflow-hidden border border-black/[0.08] bg-[#F6F6F7] shadow-xs ${
                  idx % 2 === 0 ? 'sm:-translate-y-2' : ''
                }`}
              >
                <SafeImage
                  src={item.image}
                  alt={`${item.name} in HELLO neighborhood circle`}
                  fallbackTitle={item.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* 2. Animated 2x2 Asymmetric Bento Showcase */}
      <div className="py-16 sm:py-22 bg-[#F6F6F7] border-b border-black/[0.06]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeaderReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5C5952] mb-2">
              YOUR STORYTELLING
            </p>
            <h2 className="font-display font-bold tracking-[-0.03em] leading-[1.06] text-[#111110] text-[clamp(2.2rem,4.5vw,3.6rem)]">
              Every corner <span className="text-[#8C8982]">tells a story</span>
            </h2>
          </SectionHeaderReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Top-Left Card: Spring-Expanding Mini Card Deck on Hover */}
            <MotionCardEntrance direction="left" className="lg:col-span-6">
              <div
                onMouseEnter={() => setBentoHovered(true)}
                onMouseLeave={() => setBentoHovered(false)}
                className="h-full"
              >
                <SpotlightSurface className="bg-white rounded-3xl p-6 sm:p-8 border border-black/[0.06] flex flex-col justify-between min-h-[340px] h-full">
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#5C5952]">
                      Local Moments
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#2563EB] text-white font-mono text-[11px] font-medium">
                      @12th_main
                    </span>
                  </div>

                  <div className="flex items-center justify-center -space-x-6 my-4">
                    {[
                      {
                        id: 'deck-chai',
                        title: 'Sunday Irani Chai',
                        image: '/src/assets/images/hello_chai_table_1794897954247.jpg',
                        imageAlt:
                          'Neighbors sharing brass cups of steaming Irani chai around a marble cafe table',
                      },
                      {
                        id: 'deck-craft',
                        title: 'Watercolor & Pottery Studio',
                        image: '/src/assets/images/hello_craft_workshop_1794897952858.jpg',
                        imageAlt:
                          'Neighbors watercolor sketching and glazing ceramics around a sunlit studio table',
                      },
                      HERO_MOMENTS[2],
                    ].map((m, idx) => {
                      const spreadAngle =
                        idx === 0
                          ? bentoHovered
                            ? -12
                            : -6
                          : idx === 2
                            ? bentoHovered
                              ? 12
                              : 6
                            : 0;
                      const spreadX =
                        idx === 0
                          ? bentoHovered
                            ? -14
                            : 0
                          : idx === 2
                            ? bentoHovered
                              ? 14
                              : 0
                            : 0;
                      const liftY = idx === 1 ? (bentoHovered ? -14 : -6) : 0;

                      return (
                        <TiltFrame
                          key={m.id}
                          maxTilt={6}
                          className={`w-28 sm:w-36 aspect-[3/3.6] ${idx === 1 ? 'z-20' : 'z-10'}`}
                        >
                          <motion.div
                            initial={reducedMotion ? undefined : { opacity: 0, rotate: 0, x: 0 }}
                            whileInView={{ opacity: 1, rotate: spreadAngle, x: spreadX, y: liftY }}
                            animate={{ rotate: spreadAngle, x: spreadX, y: liftY }}
                            viewport={{ once: true, amount: 0.3 }}
                            transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                            className="w-full h-full rounded-2xl overflow-hidden border-2 border-white shadow-lg"
                          >
                            <SafeImage
                              src={m.image}
                              alt={m.imageAlt}
                              fallbackTitle={m.title}
                              className="w-full h-full object-cover"
                            />
                          </motion.div>
                        </TiltFrame>
                      );
                    })}
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-xl font-bold text-[#111110]">
                      Connect, Meet, Belong
                    </h3>
                    <p className="text-xs sm:text-sm text-[#5C5952] mt-1 mb-3">
                      Offering neighbors a real table around their block without group-chat
                      friction.
                    </p>
                    <a
                      href="#circles"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#E84A27] hover:underline"
                    >
                      <span>Preview circles in Indiranagar</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </SpotlightSurface>
              </div>
            </MotionCardEntrance>

            {/* Top-Right Card: Electric Cobalt Focal Block with Concentric Pulse */}
            <MotionCardEntrance direction="right" delay={0.06} className="lg:col-span-6">
              <div className="bg-[#1D3EFF] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[340px] h-full relative overflow-hidden">
                <div className="relative flex justify-center items-center py-6">
                  {!reducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ scale: [1, 1.24, 1], opacity: [0.35, 0.08, 0.35] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border-2 border-white"
                    />
                  )}
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="relative z-10 w-38 h-38 sm:w-44 sm:h-44 rounded-full bg-white text-[#111110] flex items-center justify-center shadow-2xl border-8 border-white/25 cursor-default px-4"
                  >
                    <HelloLogo size="md" />
                  </motion.div>
                </div>

                <div>
                  <h3 className="font-display font-bold tracking-[-0.03em] text-2xl sm:text-3xl text-white">
                    Where Streets Come Alive
                  </h3>
                  <p className="text-xs sm:text-sm text-blue-100 mt-1 mb-4 max-w-[42ch]">
                    Small-table caps (12–24 seats) keep conversations warm so solo visitors always
                    feel welcomed.
                  </p>
                  <a
                    href="#circles"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:underline"
                  >
                    <span>Explore sample circles</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </MotionCardEntrance>

            {/* Bottom-Left Card: Turn Weekends Into Rituals */}
            <MotionCardEntrance direction="left" delay={0.08} className="lg:col-span-6">
              <div className="group bg-white rounded-3xl overflow-hidden border border-black/[0.06] flex flex-col justify-between min-h-[320px] h-full">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#F6F6F7]">
                  <SafeImage
                    src="/src/assets/images/hello_weekend_courtyard_ritual_1794898751937.jpg"
                    alt="Neighbors laughing over weekend filter coffee and sketchbooks in a sunlit garden cafe"
                    fallbackTitle="Turn weekends into rituals"
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-display text-xl font-bold text-[#111110]">
                    Turn Weekends Into Rituals
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C5952] mt-1 mb-3">
                    From 6:30 AM run clubs to Sunday paperback swaps right down your lane.
                  </p>
                  <a
                    href="#stories"
                    className="text-xs font-semibold text-[#111110] hover:text-[#E84A27] transition-colors"
                  >
                    Meet local hosts →
                  </a>
                </div>
              </div>
            </MotionCardEntrance>

            {/* Bottom-Right Card: Sequential Active-Line Kinetic Highlight */}
            <MotionCardEntrance direction="right" delay={0.12} className="lg:col-span-6">
              <div className="bg-[#141413] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between min-h-[320px] h-full">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                    COM.HELLOBUZZ.IN
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4 text-white" aria-hidden="true" />
                  </span>
                </div>

                <ul className="my-6 space-y-1.5">
                  {IDENTITY_LINES.map((line, idx) => {
                    const isActive = idx === activeIdentityIdx;
                    return (
                      <li key={line}>
                        <motion.span
                          animate={{
                            x: isActive ? 6 : 0,
                            scale: isActive ? 1.03 : 1,
                          }}
                          transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                          className={`inline-block font-display text-xl sm:text-2xl font-semibold transition-colors duration-200 ${
                            isActive ? 'text-white font-bold' : 'text-neutral-600'
                          }`}
                        >
                          {line}
                        </motion.span>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="self-start inline-flex items-center gap-1.5 min-h-[40px] px-5 py-2 text-xs font-semibold text-[#111110] bg-white hover:bg-[#E3FF42] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Get HELLO on Android</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </MotionCardEntrance>
          </div>
        </div>
      </div>

      {/* 3. Acid-Lime Marquee + Category Preview Links + Duo Split */}
      <div className="py-16 sm:py-22 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10 space-y-6">
          <MotionCardEntrance direction="up">
            <div className="rounded-3xl bg-[#E3FF42] text-[#111110] p-6 sm:p-8 overflow-hidden border border-black/[0.08]">
              <div className="overflow-hidden no-scrollbar py-2">
                <div className="animate-hello-marquee-fast gap-6 items-center">
                  {[0, 1].map((dup) => (
                    <div
                      key={dup}
                      className="flex items-center gap-6 shrink-0"
                      aria-hidden={dup === 1}
                    >
                      <span className="font-display text-2xl sm:text-4xl font-semibold tracking-tight whitespace-nowrap">
                        Inspired by neighbors
                      </span>
                      <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-black/15 shrink-0">
                        <SafeImage
                          src="/src/assets/images/hello_portrait_priya_1794897954208.jpg"
                          alt="Neighbor illustrator in garden cafe"
                          className="w-full h-full object-cover"
                        />
                      </span>
                      <span className="font-display text-2xl sm:text-4xl font-semibold tracking-tight whitespace-nowrap">
                        Real tables around your corner
                      </span>
                      <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden border border-black/15 shrink-0">
                        <SafeImage
                          src="/src/assets/images/hello_chai_table_1794897954247.jpg"
                          alt="Neighborhood chai table"
                          className="w-full h-full object-cover"
                        />
                      </span>
                      <span className="font-display text-2xl sm:text-4xl font-semibold tracking-tight whitespace-nowrap">
                        Built for offline energy
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-black/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-2">
                  {CATEGORY_QUICK_ICONS.map(({ category, label, Icon }, idx) => (
                    <motion.button
                      key={category}
                      type="button"
                      onClick={() => onJumpToCategory?.(category)}
                      initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      whileHover={{ y: -3, scale: 1.04 }}
                      transition={{
                        delay: idx * 0.06,
                        type: 'spring',
                        stiffness: 340,
                        damping: 22,
                      }}
                      title={`Preview ${label} circles`}
                      className="inline-flex items-center gap-2 min-h-[40px] px-3.5 py-1.5 rounded-full bg-white hover:bg-[#111110] hover:text-white text-[#111110] text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </motion.button>
                  ))}
                </div>

                <span className="text-xs font-semibold text-[#111110]">
                  Pick a category to preview sample circles
                </span>
              </div>
            </div>
          </MotionCardEntrance>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, x: -24, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 290, damping: 24 }}
              className="group relative rounded-3xl overflow-hidden bg-[#D61F5E] text-white min-h-[340px] flex flex-col justify-end p-6 sm:p-9"
            >
              <SafeImage
                src="/src/assets/images/hello_portrait_zoya_1794897956014.jpg"
                alt="Neighbor host Zoya smiling outside her Bandra bakery corner"
                fallbackTitle="Meet new neighbors"
                className="absolute inset-0 w-full h-full object-cover object-top opacity-60 mix-blend-luminosity transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#960F3E] via-[#D61F5E]/60 to-transparent" />
              <div className="relative z-10 max-w-sm">
                <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] mb-2">
                  Meet new
                  <br />
                  neighbors
                </h3>
                <p className="text-xs sm:text-sm text-pink-100 mb-5">
                  Neighborhood hosts make it natural to show up solo and leave with familiar faces
                  two blocks away.
                </p>
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-5 py-2 text-xs font-bold text-[#111110] bg-white hover:bg-[#E3FF42] rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Download HELLO</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={reducedMotion ? undefined : { opacity: 0, x: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              whileHover={reducedMotion ? undefined : { y: -4 }}
              transition={{ type: 'spring', stiffness: 290, damping: 24, delay: 0.08 }}
              className="group relative rounded-3xl overflow-hidden bg-[#F6F6F7] text-[#111110] border border-black/[0.06] min-h-[340px] flex flex-col justify-end p-6 sm:p-9"
            >
              <SafeImage
                src="/src/assets/images/hello_craft_workshop_1794897952858.jpg"
                alt="Sunlit studio craft table where neighbors sketch and glaze ceramics"
                fallbackTitle="Archive of local circles"
                className="absolute inset-0 w-full h-full object-cover opacity-35 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white via-white/85 to-transparent" />
              <div className="relative z-10 max-w-sm">
                <h3 className="font-display font-bold text-3xl sm:text-4xl tracking-[-0.03em] leading-[1.08] mb-2">
                  Archive of
                  <br />
                  local circles
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5952] mb-5">
                  Browse sample run clubs, chai tables, supper clubs, and craft jams across your
                  pin code.
                </p>
                <a
                  href="#circles"
                  className="inline-flex items-center justify-center min-h-[40px] px-5 py-2 text-xs font-semibold text-white bg-[#111110] hover:bg-[#E84A27] rounded-full transition-colors"
                >
                  Browse Circles
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
