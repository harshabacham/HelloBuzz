import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { usePrefersReducedMotion } from './ui/MotionPrimitives';
import { GOOGLE_PLAY_URL } from './ui/StoreBadges';

export function HeroSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section className="bg-white text-[#0F172A] border-b border-black/[0.06] overflow-hidden min-h-[calc(100svh-64px)] sm:min-h-[calc(100svh-72px)] flex flex-col justify-between">
      {/* Centered Hero Copy & Dual Pill CTAs */}
      <div className="relative z-20 max-w-[780px] mx-auto px-4 sm:px-6 pt-10 sm:pt-14 lg:pt-16 text-center">
        <motion.h1
          initial={reducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold tracking-[-0.035em] leading-[1.08] text-[#0F172A] text-[clamp(2.25rem,5vw,3.9rem)]"
        >
          Find Your Tribe,
          <br />
          Meet Your Real City.
        </motion.h1>

        <motion.p
          initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-[15px] sm:text-[17px] leading-[1.55] text-[#4B5563] max-w-[44ch] mx-auto"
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
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 text-sm font-semibold text-white bg-[#0F172A] hover:bg-[#E84A27] rounded-full shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A27]"
          >
            <span>Get the App</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>

          <a
            href="#circles"
            className="inline-flex items-center justify-center gap-2.5 min-h-[44px] pl-2 pr-5 py-1.5 text-sm font-semibold text-[#0F172A] bg-white hover:bg-[#F9FAFB] border border-black/12 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A27]"
          >
            <span className="w-7 h-7 rounded-full overflow-hidden border border-black/10 shrink-0 bg-[#F4F0E8]">
              <SafeImage
                src="/src/assets/images/hello_portrait_priya_1794897954208.jpg"
                alt=""
                className="w-full h-full object-cover"
              />
            </span>
            <span>Explore Circles</span>
          </a>
        </motion.div>
      </div>

      {/* Full-Screen Edge-to-Edge Illustrated Community Group */}
      <motion.div
        initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full -mt-2 sm:-mt-10 lg:-mt-16"
      >
        <div className="relative w-[145%] -left-[22.5%] sm:w-full sm:left-0 aspect-[1130/528] overflow-hidden bg-white select-none">
          <img
            src="/assets/aistudio/image_834470a0.png"
            alt="Smiling neighborhood friends waving and pointing together"
            referrerPolicy="no-referrer"
            className="pointer-events-none max-w-none absolute w-[106.1947%] h-[227.2727%] -left-[3.0088%] -top-[83.3333%]"
          />
          {/* Clean white mask covering only the empty center button-clearance pocket */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bg-white left-[33%] w-[34.5%] top-0 h-[18%]"
          />
        </div>
      </motion.div>
    </section>
  );
}
