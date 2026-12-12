import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { usePrefersReducedMotion } from './ui/MotionPrimitives';
import { GOOGLE_PLAY_URL } from './ui/StoreBadges';

export function HeroSection() {
  const reducedMotion = usePrefersReducedMotion();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageScrollY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const copyScrollY = useTransform(scrollYProgress, [0, 1], [0, 24]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-white text-[#111110] overflow-hidden pt-6 sm:pt-9 lg:pt-11"
    >
      {/* Centered Two-Line Hero Copy & Dual Pill CTAs */}
      <motion.div
        style={reducedMotion ? undefined : { y: copyScrollY }}
        className="relative z-20 max-w-[680px] mx-auto px-4 sm:px-6 text-center"
      >
        <motion.h1
          initial={reducedMotion ? undefined : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-bold tracking-[-0.035em] leading-[1.06] text-[#111110] text-[clamp(2.15rem,4.4vw,3.65rem)]"
        >
          Find Your Tribe,
          <br />
          Meet Your Real City.
        </motion.h1>

        <motion.p
          initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-3.5 text-[14.5px] sm:text-[16px] leading-[1.5] text-[#4A4B44] max-w-[44ch] mx-auto"
        >
          Connect with verified neighbors 1–5 km away for real-world walks, chai tables, and hobby
          circles.
        </motion.p>

        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            whileHover={reducedMotion ? undefined : { scale: 1.04, y: -2 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
            href={GOOGLE_PLAY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 min-h-[42px] px-5.5 py-2 text-[13.5px] font-semibold text-white bg-[#111110] hover:bg-[#E3FF42] hover:text-[#111110] border border-[#111110] rounded-full shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
          >
            <span>Get the App</span>
            <ArrowRight
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </motion.a>

          <motion.div
            whileHover={reducedMotion ? undefined : { scale: 1.03, y: -2 }}
            whileTap={reducedMotion ? undefined : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          >
            <Link
              to="/community"
              className="inline-flex items-center justify-center gap-2.5 min-h-[42px] pl-1.5 pr-4.5 py-1.5 text-[13.5px] font-medium text-[#111110] bg-white hover:bg-[#F6F9E6] border border-[#111110]/15 rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110]"
            >
              <span className="w-7 h-7 rounded-full overflow-hidden border border-[#111110]/15 shrink-0 bg-[#F6F9E6]">
                <SafeImage
                  src="/src/assets/images/hello_portrait_priya_1794897954208.jpg"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </span>
              <span>Explore Circles</span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Full-Width Uncropped Character Group Framed Around Centered Copy */}
      <motion.div
        style={reducedMotion ? undefined : { y: imageScrollY }}
        className="relative z-10 w-full mt-1 sm:-mt-[9vw] md:-mt-[13vw] lg:-mt-[16.5vw] xl:-mt-[17.5vw] select-none pointer-events-none origin-bottom"
      >
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 24, scale: 0.985 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0, scale: 1 }
              : {
                  opacity: 1,
                  y: 0,
                  scale: [1, 1.012, 1],
                }
          }
          transition={
            reducedMotion
              ? undefined
              : {
                  opacity: { delay: 0.14, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                  y: { delay: 0.14, duration: 0.55, ease: [0.16, 1, 0.3, 1] },
                  scale: {
                    delay: 0.7,
                    duration: 6,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    ease: 'easeInOut',
                  },
                }
          }
          className="origin-bottom"
        >
          <img
            src="/src/assets/images/hero_neighbors_uhd_1796877412521.jpg"
            alt="Smiling neighborhood friends waving together"
            referrerPolicy="no-referrer"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="block w-full h-auto mix-blend-multiply"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
