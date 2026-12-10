import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, MapPin, Navigation } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/helloData';
import {
  MotionCardEntrance,
  SectionHeaderReveal,
  SlidingPillTabs,
  usePrefersReducedMotion,
} from './ui/MotionPrimitives';
import { HelloLogo } from './ui/HelloLogo';

const STEP_COLORS = ['bg-[#FF6B4A]', 'bg-[#F4B41A]', 'bg-[#1E8E5A]'];

export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="how-it-works"
      className="bg-[#F4F0E8] text-[#141413] py-16 sm:py-24 border-b border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeaderReveal className="max-w-2xl mb-10 sm:mb-14">
          <p className="text-sm font-semibold text-[#E84A27] mb-2">
            How HELLO works
          </p>
          <h2 className="font-display font-bold tracking-[-0.01em] leading-[1.06] text-[#141413] text-[clamp(2rem,4vw,3.3rem)]">
            Off the screen in under three minutes.
          </h2>
        </SectionHeaderReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left 6 columns: Step switcher cards */}
          <div className="lg:col-span-6 space-y-3.5">
            {HOW_IT_WORKS_STEPS.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  initial={reducedMotion ? undefined : { opacity: 0, x: -20, scale: 0.98 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    type: 'spring',
                    stiffness: 300,
                    damping: 24,
                    delay: idx * 0.08,
                  }}
                  className={`relative w-full text-left p-5 sm:p-6 rounded-2xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E84A27] ${
                    isSelected
                      ? 'border-[#141413] shadow-sm'
                      : 'bg-white/55 border-black/[0.06] hover:bg-white'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="how-step-active-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-2xl bg-white -z-0"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center gap-3.5 mb-2">
                      <span
                        className={`w-8 h-8 rounded-full font-mono text-xs font-bold text-white flex items-center justify-center shrink-0 tabular-nums ${
                          STEP_COLORS[idx % STEP_COLORS.length]
                        }`}
                      >
                        {item.step}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.005em] text-[#141413]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm sm:text-base leading-[1.6] text-[#5C5952] pl-11">
                      {item.description}
                    </p>

                    {isSelected && (
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-mono text-xs font-medium text-[#E84A27] pl-11 mt-2.5"
                      >
                        {item.appHint}
                      </motion.p>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right 6 columns: Static app screen mockup */}
          <MotionCardEntrance
            direction="right"
            delay={0.12}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-[420px] bg-[#141413] text-[#FDFBF7] rounded-[32px] p-5 border-4 border-white shadow-xl">
              <div className="flex items-center justify-between px-2 pb-4 border-b border-white/10">
                <HelloLogo variant="onDark" size="sm" />
                <span className="font-mono text-xs text-neutral-400 tabular-nums">
                  App preview · 0{activeStep + 1} / 03
                </span>
              </div>

              <div className="py-5 px-2 min-h-[330px] flex flex-col justify-between gap-6">
                <AnimatePresence mode="wait">
                  {activeStep === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold text-[#FF6B4A] mb-1">
                            Corner Radius
                          </p>
                          <h4 className="font-display text-2xl font-bold leading-tight">
                            Indiranagar · 12th Main
                          </h4>
                        </div>

                        <div
                          aria-hidden="true"
                          className="relative w-14 h-14 rounded-full bg-[#1F1F1D] border border-white/15 flex items-center justify-center shrink-0 overflow-hidden"
                        >
                          <div className="w-9 h-9 rounded-full bg-[#FF6B4A]/25 border border-[#FF6B4A]" />
                          <span className="absolute w-2 h-2 rounded-full bg-[#FF6B4A]" />
                        </div>
                      </div>

                      <div className="bg-[#1F1F1D] border border-white/10 rounded-2xl p-4 space-y-4">
                        <div className="flex items-baseline justify-between">
                          <span className="text-sm text-neutral-300">Walk / cycle range</span>
                          <span className="font-mono text-2xl font-bold text-white tabular-nums">
                            2.0 km
                          </span>
                        </div>

                        <div
                          aria-hidden="true"
                          className="relative h-2 w-full rounded-full bg-white/12 overflow-hidden"
                        >
                          <div className="h-full w-2/5 rounded-full bg-[#FF6B4A]" />
                        </div>

                        <div className="flex justify-between font-mono text-[11px] text-neutral-400 tabular-nums">
                          <span>1 km</span>
                          <span>3 km</span>
                          <span>5 km</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-white/10 text-sm">
                        <span className="text-neutral-300">Circles in range</span>
                        <span className="font-mono font-bold text-[#F4B41A] tabular-nums">
                          18 active this week
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#F4B41A] mb-1">
                          Books &amp; Music · Sun 4:30 PM
                        </p>
                        <h4 className="font-display text-2xl font-bold leading-tight">
                          Silent Reading &amp; Paperback Swap
                        </h4>
                      </div>

                      <div className="bg-[#1F1F1D] border border-white/10 rounded-2xl p-4 space-y-3 text-sm">
                        <div className="flex items-center gap-2 text-neutral-300">
                          <MapPin className="w-4 h-4 text-[#F4B41A] shrink-0" aria-hidden="true" />
                          <span>Defence Colony Courtyard · 1.3 km</span>
                        </div>
                        <p className="text-neutral-400 text-xs leading-relaxed">
                          Hosted by Meera Nair · Capped at 14 seats so solo guests meet everyone at
                          the table.
                        </p>
                        <div className="pt-2 border-t border-white/10 flex items-center justify-between font-mono text-xs tabular-nums">
                          <span className="text-neutral-300">Sample availability</span>
                          <span className="text-[#F4B41A]">4 of 14 open</span>
                        </div>
                      </div>

                      <div
                        aria-hidden="true"
                        className="w-full min-h-[46px] px-4 py-2.5 text-sm font-semibold rounded-full bg-[#E84A27]/90 text-white flex items-center justify-center select-none"
                      >
                        One-tap seat claim in app
                      </div>
                    </motion.div>
                  )}

                  {activeStep === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.18 }}
                      className="space-y-5"
                    >
                      <div>
                        <p className="text-xs font-semibold text-[#8BD3B2] mb-1">
                          Arrival Pass · Today 6:30 AM
                        </p>
                        <h4 className="font-display text-2xl font-bold leading-tight">
                          100ft Road Dawn 5K &amp; Filter Coffee
                        </h4>
                      </div>

                      <div className="bg-[#1F1F1D] border border-white/10 rounded-2xl p-4 space-y-3 text-sm">
                        <div className="flex items-center gap-2 text-neutral-300">
                          <Navigation
                            className="w-4 h-4 text-[#8BD3B2] shrink-0"
                            aria-hidden="true"
                          />
                          <span>Meet at 12th Main Park Gate</span>
                        </div>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          Host Rohan Kulkarni meets 14 neighbors at the gate. No group chat
                          clutter—just show up and tap in.
                        </p>
                      </div>

                      <div
                        aria-hidden="true"
                        className="w-full min-h-[46px] px-4 py-2.5 text-sm font-semibold rounded-full bg-[#1E8E5A]/90 text-white flex items-center justify-center gap-2 select-none"
                      >
                        <Check className="w-4 h-4" />
                        <span>Checked in at 12th Main Gate</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pt-3 border-t border-white/10 flex justify-center">
                  <SlidingPillTabs
                    items={HOW_IT_WORKS_STEPS.map((s, idx) => ({
                      id: String(idx),
                      label: s.step,
                    }))}
                    value={String(activeStep)}
                    onChange={(val) => setActiveStep(Number(val))}
                    layoutId="phone-step-tabs"
                    ariaLabel="Switch phone preview step"
                    variant="dark"
                    className="w-full justify-between"
                  />
                </div>
              </div>
            </div>
          </MotionCardEntrance>
        </div>
      </div>
    </section>
  );
}
