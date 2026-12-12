import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/helloData';
import {
  MotionCardEntrance,
  SectionHeaderReveal,
  usePrefersReducedMotion,
} from './ui/MotionPrimitives';
import { HelloLogo } from './ui/HelloLogo';

export function HowItWorksSection() {
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="how-it-works"
      className="bg-[#E3FF42] text-[#111110] py-16 sm:py-24 border-b border-black/[0.08]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeaderReveal className="max-w-2xl mb-10 sm:mb-14">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#111110] mb-2">
            How elloh works
          </p>
          <h2 className="font-display font-bold tracking-[-0.02em] leading-[1.06] text-[#111110] text-[clamp(2rem,4vw,3.3rem)]">
            Off the screen and at a neighbor’s table in three steps.
          </h2>
        </SectionHeaderReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 6 columns: Clean static step overview */}
          <div className="lg:col-span-6 space-y-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <motion.article
                key={item.step}
                initial={reducedMotion ? undefined : { opacity: 0, x: -20, scale: 0.98 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                whileHover={reducedMotion ? undefined : { x: 6, y: -2 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  type: 'spring',
                  stiffness: 300,
                  damping: 24,
                  delay: idx * 0.08,
                }}
                className="p-5 sm:p-6 rounded-2xl border border-[#111110]/12 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3.5 mb-2">
                  <span className="w-8 h-8 rounded-full font-mono text-xs font-bold flex items-center justify-center shrink-0 tabular-nums bg-[#111110] text-[#E3FF42]">
                    {item.step}
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.005em] text-[#111110]">
                    {item.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base leading-[1.6] text-[#4A4B44] pl-11">
                  {item.description}
                </p>

                <p className="font-mono text-xs font-bold text-[#111110] pl-11 mt-2.5">
                  {item.appHint}
                </p>
              </motion.article>
            ))}
          </div>

          {/* Right 6 columns: Interactive floating app screen preview */}
          <MotionCardEntrance
            direction="right"
            delay={0.12}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <motion.div
              animate={reducedMotion ? undefined : { y: [0, -6, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
              }
              whileHover={reducedMotion ? undefined : { y: -8, rotate: -1, scale: 1.015 }}
              className="w-full max-w-[420px] bg-[#111110] text-white rounded-[32px] p-5 border-4 border-white shadow-xl select-none"
            >
              <div className="flex items-center justify-between px-2 pb-4 border-b border-white/10">
                <HelloLogo variant="onDark" size="sm" />
                <span className="font-mono text-xs text-neutral-400">
                  Indiranagar · 12th Main
                </span>
              </div>

              <div className="py-5 px-2 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-[#E3FF42] mb-1">
                    Books &amp; Music · Sun 4:30 PM
                  </p>
                  <h4 className="font-display text-2xl font-bold leading-tight">
                    Silent Reading &amp; Paperback Swap
                  </h4>
                </div>

                <div className="bg-[#1C1C1A] border border-white/10 rounded-2xl p-4 space-y-3 text-sm">
                  <div className="flex items-center gap-2 text-neutral-300">
                    <MapPin className="w-4 h-4 text-[#E3FF42] shrink-0" aria-hidden="true" />
                    <span>Defence Colony Courtyard · 1.3 km</span>
                  </div>
                  <p className="text-neutral-400 text-xs leading-relaxed">
                    Hosted by Meera Nair · Capped at 14 seats so solo guests meet everyone at the
                    table.
                  </p>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-xs tabular-nums">
                    <span className="text-neutral-300">Small-table format</span>
                    <span className="text-[#E3FF42]">14 seats max</span>
                  </div>
                </div>

                <div className="w-full min-h-[46px] px-4 py-2.5 text-sm font-bold rounded-full bg-[#E3FF42] text-[#111110] flex items-center justify-center">
                  One-tap seat claim inside the app
                </div>
              </div>
            </motion.div>
          </MotionCardEntrance>
        </div>
      </div>
    </section>
  );
}
