import { MapPin } from 'lucide-react';
import { AppAccessSection } from '../components/AppAccessSection';
import { MemberSpotlights } from '../components/MemberSpotlights';
import { MotionCardEntrance, SectionHeaderReveal } from '../components/ui/MotionPrimitives';
import { NEIGHBORHOODS } from '../data/helloData';

export function CommunityPage() {
  return (
    <>
      <section className="bg-[#111110] text-white pt-14 pb-16 sm:pt-20 sm:pb-20 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
          <SectionHeaderReveal className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#E3FF42] mb-3">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#E3FF42]" aria-hidden="true" />
              <span>Neighborhood Community</span>
            </p>
            <h1 className="font-display font-bold tracking-[-0.03em] leading-[1.05] text-white text-[clamp(2.25rem,5vw,3.9rem)]">
              Walkable circles across{' '}
              <span className="inline-block bg-[#E3FF42] text-[#111110] px-2.5 py-0.5 rounded-xl">
                four launch cities.
              </span>
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-[1.6] text-neutral-300 max-w-[54ch]">
              Preview how neighbors use the elloh mobile app to turn their pin code into morning run
              clubs, Sunday chai tables, film walks, and small supper rooms within walking distance.
            </p>
          </SectionHeaderReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {NEIGHBORHOODS.map((area, idx) => (
              <MotionCardEntrance key={area.id} index={idx}>
                <article className="h-full bg-[#1B1B19] border border-white/10 rounded-2xl p-5 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="inline-block bg-[#E3FF42] text-[#111110] font-mono text-[11px] font-bold px-2 py-0.5 rounded-md">
                        {area.city}
                      </span>
                      <span className="font-mono text-[11px] text-neutral-400">
                        {area.pinCode}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-white leading-snug">
                      {area.neighborhood}
                    </h2>
                    <p className="text-xs text-neutral-400 mt-1">
                      {area.activeCircles} active circles · {area.weeklyGatherings} weekly tables
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-4 border-t border-white/10">
                    {area.featuredHappenings.map((item) => (
                      <li key={item.id} className="text-xs">
                        <p className="font-semibold text-white">{item.title}</p>
                        <p className="text-neutral-400 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-[#E3FF42] shrink-0" aria-hidden="true" />
                          <span className="truncate">
                            {item.venue} · {item.schedule}
                          </span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </article>
              </MotionCardEntrance>
            ))}
          </div>
        </div>
      </section>

      <MemberSpotlights />
      <AppAccessSection />
    </>
  );
}
