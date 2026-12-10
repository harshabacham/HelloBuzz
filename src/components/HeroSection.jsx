import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { usePrefersReducedMotion } from './ui/MotionPrimitives';
import { GOOGLE_PLAY_URL } from './ui/StoreBadges';

export function HeroSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative bg-white text-[#111110] border-b border-black/[0.06] overflow-hidden min-h-[calc(100svh-64px)] sm:min-h-[calc(100svh-72px)] flex flex-col justify-between">
      {/* Centered Hero Copy & Dual Pill CTAs */}
      <div className="relative z-20 max-w-[780px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 lg:pt-16 text-center">
        <motion.h1
          initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold tracking-[-0.035em] leading-[1.08] text-[#111110] text-[clamp(2.25rem,5vw,3.9rem)]"
        >
          Find Your Tribe,
          <br />
          Meet Your{' '}
          <span className="inline-block bg-[#E3FF42] px-2.5 py-0.5 rounded-xl text-[#111110]">
            Real City.
          </span>
        </motion.h1>

        <motion.p
          initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[#52524E] max-w-[44ch] mx-auto"
        >
          Connect with neighbors around your corner for morning runs, chai tables, and real-world
          circles.
        </motion.p>

        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-bold text-[#111110] bg-[#E3FF42] hover:bg-[#111110] hover:text-[#E3FF42] border border-[#111110]/15 rounded-full shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
          >
            <span>Get the App</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <Link
            to="/people"
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] pl-2 pr-5 py-1.5 text-sm font-semibold text-[#111110] bg-white hover:bg-[#F6F9E6] border border-[#111110]/15 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
          >
            <span className="w-7 h-7 rounded-full overflow-hidden border border-[#111110]/15 shrink-0 bg-[#F6F9E6]">
              <SafeImage
                src="/src/assets/images/hello_portrait_priya_1794897954208.jpg"
                alt=""
                className="w-full h-full object-cover"
              />
            </span>
            <span>Explore Stories</span>
          </Link>
        </motion.div>
      </div>

      {/* Full-Screen Ultra-HD Edge-to-Edge Illustrated Community Group */}
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full -mt-4 sm:-mt-14 lg:-mt-24 xl:-mt-28 select-none"
      >
        <div className="relative w-[136%] -left-[18%] sm:w-full sm:left-0 overflow-hidden bg-white">
          <img
            src="/src/assets/images/hero_neighbors_uhd_1796877412521.jpg"
            alt="Smiling neighborhood friends waving and pointing together"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="pointer-events-none block w-full h-auto object-cover object-bottom"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-white to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
