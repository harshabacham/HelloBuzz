import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { usePrefersReducedMotion } from './ui/MotionPrimitives';
import { GOOGLE_PLAY_URL } from './ui/StoreBadges';

export function HeroSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="relative w-full bg-white text-[#111110] border-b border-black/[0.06] overflow-hidden pt-6 sm:pt-8 lg:pt-9">
      {/* Centered Two-Line Hero Copy & Dual Pill CTAs */}
      <div className="relative z-20 max-w-[780px] mx-auto px-4 sm:px-6 text-center">
        <motion.h1
          initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold tracking-[-0.035em] leading-[1.08] text-[#111110] text-[clamp(2rem,4.5vw,3.6rem)]"
        >
          Find Your Tribe,
          <br />
          Meet Your{' '}
          <span className="inline-block bg-[#E3FF42] px-2.5 py-0.5 rounded-xl text-[#111110]">
            Real City.
          </span>
        </motion.h1>

        <motion.p
          initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3 text-[14.5px] sm:text-[16.5px] leading-[1.5] text-[#4A4B44] max-w-[44ch] mx-auto"
        >
          Connect with neighbors around your corner for morning runs, chai tables, and real-world
          circles.
        </motion.p>

        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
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

      {/* Full-Width Uncropped Ultra-4K Hero Artwork */}
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.16, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full -mt-2 sm:-mt-12 md:-mt-20 lg:-mt-28 select-none pointer-events-none"
      >
        <img
          src="/src/assets/images/hero_tribe_4k_uhd_1796882959533.jpg"
          alt="Smiling neighborhood friends waving hi together"
          referrerPolicy="no-referrer"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="block w-full h-auto"
        />
      </motion.div>
    </section>
  );
}
