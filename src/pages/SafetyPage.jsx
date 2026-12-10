import { AppAccessSection } from '../components/AppAccessSection';
import { SafetyAndAccountSection } from '../components/SafetyAndAccountSection';
import { SectionHeaderReveal } from '../components/ui/MotionPrimitives';

export function SafetyPage() {
  return (
    <>
      <section className="bg-[#111110] text-white pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeaderReveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#E3FF42] mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E3FF42]" aria-hidden="true" />
              <span>Trust &amp; Standards</span>
            </p>
            <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.05] text-white text-[clamp(2.25rem,5vw,3.9rem)]">
              Built around{' '}
              <span className="inline-block bg-[#E3FF42] text-[#111110] px-2.5 py-0.5 rounded-xl">
                public spaces
              </span>{' '}
              and clean account control.
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-[1.6] text-neutral-300 max-w-[52ch]">
              Review HELLO Buzz Technologies Pvt. Ltd. safety policies, verified public venue
              standards, and direct account removal channels for com.hellobuzz.in.
            </p>
          </SectionHeaderReveal>
        </div>
      </section>

      <SafetyAndAccountSection />
      <AppAccessSection />
    </>
  );
}
