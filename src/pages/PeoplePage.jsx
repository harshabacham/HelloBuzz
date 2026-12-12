import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { AppAccessSection } from '../components/AppAccessSection';
import { MemberSpotlights } from '../components/MemberSpotlights';
import { SafeImage } from '../components/SafeImage';
import { StoriesSection } from '../components/StoriesSection';
import {
  SectionHeaderReveal,
  usePrefersReducedMotion,
} from '../components/ui/MotionPrimitives';
import { GOOGLE_PLAY_URL } from '../components/ui/StoreBadges';

const NEIGHBOR_FACES = [
  {
    name: 'Priya D.',
    city: 'Bengaluru',
    image: '/src/assets/images/hello_portrait_priya_1794897954208.jpg',
  },
  {
    name: 'Farhan S.',
    city: 'Hyderabad',
    image: '/src/assets/images/hello_portrait_farhan_1794897955005.jpg',
  },
  {
    name: 'Zoya M.',
    city: 'Mumbai',
    image: '/src/assets/images/hello_portrait_zoya_1794897956014.jpg',
  },
  {
    name: 'Kavya S.',
    city: 'Delhi NCR',
    image: '/src/assets/images/hello_phone_portrait_one_1794848120077.jpg',
  },
];

export function PeoplePage() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <>
      {/* 1. Clean Centered People Hero + Face Strip */}
      <section className="bg-white text-[#111110] pt-10 pb-14 sm:pt-14 sm:pb-18 border-b border-black/[0.06]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeaderReveal className="max-w-3xl mx-auto text-center">
            <p className="font-mono text-xs font-medium text-[#4A4B44] mb-3">
              People on elloh · Real Neighbors, Not Profiles
            </p>

            <h1 className="font-display font-bold tracking-[-0.035em] leading-[1.06] text-[#111110] text-[clamp(2.2rem,4.6vw,3.75rem)]">
              Meet the neighbors keeping{' '}
              <span className="inline-block bg-[#E3FF42] text-[#111110] px-2.5 py-0.5 rounded-xl">
                every seat warm.
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-[1.6] text-[#4A4B44] max-w-[50ch] mx-auto">
              Every circle on elloh is led by a verified local host and joined by neighbors living
              within 1–5 km—so showing up solo always feels natural.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={GOOGLE_PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-bold text-[#111110] bg-[#E3FF42] hover:bg-[#111110] hover:text-[#E3FF42] border border-[#111110]/15 rounded-full shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
              >
                <span>Meet Neighbors on elloh</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <Link
                to="/community"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 text-sm font-semibold text-[#111110] bg-white hover:bg-[#F6F9E6] border border-[#111110]/15 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
              >
                Explore City Circles
              </Link>
            </div>
          </SectionHeaderReveal>

          {/* Clean 4-Portrait Horizontal Strip (Symmetric at every viewport width) */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {NEIGHBOR_FACES.map((person, idx) => (
              <motion.div
                key={person.name}
                initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-2xl overflow-hidden border border-[#111110]/10 bg-[#F6F9E6] aspect-[4/5]"
              >
                <SafeImage
                  src={person.image}
                  alt={`${person.name} in ${person.city}`}
                  fallbackTitle={person.name}
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#111110]/85 via-[#111110]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4 text-white">
                  <p className="font-display text-sm sm:text-base font-bold leading-tight">
                    {person.name}
                  </p>
                  <p className="font-mono text-[11px] text-[#E3FF42] mt-0.5">{person.city}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Quiet Unboxed Proof Bar */}
          <div className="mt-10 pt-6 border-t border-black/[0.08] flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-center">
            <div>
              <span className="font-display text-xl font-extrabold text-[#111110] tabular-nums">
                142
              </span>{' '}
              <span className="text-xs sm:text-sm text-[#4A4B44]">verified neighborhood hosts</span>
            </div>
            <span className="hidden sm:inline text-black/20" aria-hidden="true">
              ·
            </span>
            <div>
              <span className="font-display text-xl font-extrabold text-[#111110] tabular-nums">
                12–24
              </span>{' '}
              <span className="text-xs sm:text-sm text-[#4A4B44]">seats per circle</span>
            </div>
            <span className="hidden sm:inline text-black/20" aria-hidden="true">
              ·
            </span>
            <div>
              <span className="font-display text-xl font-extrabold text-[#111110] tabular-nums">
                1–5 km
              </span>{' '}
              <span className="text-xs sm:text-sm text-[#4A4B44]">walk-or-cycle radius</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive City-Filtered 3x2 Host Directory */}
      <StoriesSection />

      {/* 3. Dark Obsidian Member Spotlights Marquee */}
      <MemberSpotlights />

      {/* 4. Official App Download Band */}
      <AppAccessSection />
    </>
  );
}
