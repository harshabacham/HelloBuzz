import { AppAccessSection } from '../components/AppAccessSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { MotionCardEntrance, SectionHeaderReveal } from '../components/ui/MotionPrimitives';
import { PLATFORM_PILLARS } from '../data/helloData';

export function HowItWorksPage() {
  return (
    <>
      <HowItWorksSection />

      <section className="bg-[#111110] text-white py-16 sm:py-20 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeaderReveal className="max-w-2xl mb-10">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#E3FF42] mb-2">
              Design Principles
            </p>
            <h2 className="font-display font-bold tracking-[-0.02em] leading-[1.06] text-white text-[clamp(1.9rem,3.8vw,3rem)]">
              Built for real-world presence, not feeds.
            </h2>
          </SectionHeaderReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLATFORM_PILLARS.map((pillar, idx) => (
              <MotionCardEntrance key={pillar.label} index={idx}>
                <div className="bg-[#1B1B19] border border-white/10 rounded-2xl p-6 h-full flex flex-col justify-between gap-3">
                  <p className="font-display text-4xl font-extrabold tracking-tight text-[#E3FF42] tabular-nums">
                    {pillar.value}
                  </p>
                  <p className="text-sm text-neutral-300 leading-relaxed">{pillar.label}</p>
                </div>
              </MotionCardEntrance>
            ))}
          </div>
        </div>
      </section>

      <AppAccessSection />
    </>
  );
}
