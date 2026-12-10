import { AppAccessSection } from '../components/AppAccessSection';
import { SafeImage } from '../components/SafeImage';
import { StoriesSection } from '../components/StoriesSection';
import { MotionCardEntrance, SectionHeaderReveal } from '../components/ui/MotionPrimitives';
import { HERO_MOMENTS } from '../data/helloData';

export function PeoplePage() {
  return (
    <>
      <section className="bg-white text-[#111110] pt-14 pb-12 sm:pt-20 sm:pb-16 border-b border-black/[0.06]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeaderReveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#111110] mb-3">
              <span
                className="w-2.5 h-2.5 rounded-sm bg-[#E3FF42] border border-[#111110]/25"
                aria-hidden="true"
              />
              <span>People &amp; Hosts</span>
            </p>
            <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.05] text-[#111110] text-[clamp(2.25rem,5vw,3.9rem)]">
              Local hosts keeping{' '}
              <span className="inline-block bg-[#E3FF42] text-[#111110] px-2.5 py-0.5 rounded-xl">
                every seat warm.
              </span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-[1.6] text-[#4A4B44] max-w-[50ch]">
              Meet the neighborhood hosts who open reading circles, chai tables, and dawn runs
              around their block so newcomers feel welcome on day one.
            </p>
          </SectionHeaderReveal>
        </div>
      </section>

      <StoriesSection />

      <section className="bg-white text-[#111110] py-16 sm:py-22 border-b border-black/[0.06]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeaderReveal className="max-w-2xl mb-10">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#111110] mb-2">
              <span
                className="w-2.5 h-2.5 rounded-sm bg-[#E3FF42] border border-[#111110]/25"
                aria-hidden="true"
              />
              <span>Table Moments</span>
            </p>
            <h2 className="font-display font-bold tracking-[-0.02em] leading-[1.06] text-[#111110] text-[clamp(1.9rem,3.8vw,3rem)]">
              Scenes from neighborhood gatherings.
            </h2>
          </SectionHeaderReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HERO_MOMENTS.map((moment, idx) => (
              <MotionCardEntrance key={moment.id} index={idx}>
                <article className="group bg-[#F6F9E6] border border-[#111110]/10 rounded-3xl overflow-hidden flex flex-col h-full">
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#111110]">
                    <SafeImage
                      src={moment.image}
                      alt={moment.imageAlt}
                      fallbackTitle={moment.title}
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="inline-block bg-[#E3FF42] text-[#111110] font-mono text-[11px] font-bold px-2.5 py-0.5 rounded-md">
                          {moment.neighborhood}
                        </span>
                        <span className="font-mono text-xs text-[#4A4B44]">{moment.meta}</span>
                      </div>
                      <h3 className="font-display text-xl font-bold text-[#111110]">
                        {moment.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#4A4B44] leading-relaxed">{moment.caption}</p>
                  </div>
                </article>
              </MotionCardEntrance>
            ))}
          </div>
        </div>
      </section>

      <AppAccessSection />
    </>
  );
}
