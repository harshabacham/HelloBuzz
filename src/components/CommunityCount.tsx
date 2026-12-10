import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { NEIGHBORHOODS } from '../data/helloData';
import {
  MotionCardEntrance,
  SectionHeaderReveal,
  SlidingPillTabs,
  SpotlightSurface,
} from './ui/MotionPrimitives';

interface CitySnapshot {
  id: string;
  label: string;
  activeNeighbors: number;
  neighborhoodsAlive: number;
  weeklyCircles: number;
}

const CITY_SNAPSHOTS: CitySnapshot[] = [
  {
    id: 'all',
    label: 'All Cities',
    activeNeighbors: 14820,
    neighborhoodsAlive: 142,
    weeklyCircles: NEIGHBORHOODS.reduce((sum, n) => sum + n.weeklyGatherings, 0),
  },
  {
    id: 'indiranagar',
    label: 'Bengaluru',
    activeNeighbors: 5140,
    neighborhoodsAlive: 44,
    weeklyCircles: NEIGHBORHOODS[0].weeklyGatherings,
  },
  {
    id: 'bandra',
    label: 'Mumbai',
    activeNeighbors: 4680,
    neighborhoodsAlive: 41,
    weeklyCircles: NEIGHBORHOODS[1].weeklyGatherings,
  },
  {
    id: 'hauzkhas',
    label: 'Delhi NCR',
    activeNeighbors: 2910,
    neighborhoodsAlive: 32,
    weeklyCircles: NEIGHBORHOODS[2].weeklyGatherings,
  },
  {
    id: 'jubileehills',
    label: 'Hyderabad',
    activeNeighbors: 2090,
    neighborhoodsAlive: 25,
    weeklyCircles: NEIGHBORHOODS[3].weeklyGatherings,
  },
];

export function CommunityCount() {
  const [selectedScopeId, setSelectedScopeId] = useState<string>('all');

  const activeSnapshot = useMemo(
    () => CITY_SNAPSHOTS.find((item) => item.id === selectedScopeId) ?? CITY_SNAPSHOTS[0],
    [selectedScopeId]
  );

  return (
    <section
      aria-label="Community Snapshot"
      className="bg-white text-[#141413] py-12 sm:py-16 border-b border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="bg-[#FDFBF7] border border-black/[0.08] rounded-3xl p-6 sm:p-8 lg:p-10">
          <SectionHeaderReveal>
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-black/[0.08]">
              <div>
                <p className="text-xs sm:text-sm font-semibold text-[#E84A27] mb-1">
                  Community Snapshot
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.01em] text-[#141413]">
                  Cities on HELLO
                </h2>
              </div>

              <SlidingPillTabs
                items={CITY_SNAPSHOTS.map((c) => ({ id: c.id, label: c.label }))}
                value={selectedScopeId}
                onChange={setSelectedScopeId}
                layoutId="community-count-tabs"
                ariaLabel="Switch city snapshot"
                className="max-w-full"
              />
            </div>
          </SectionHeaderReveal>

          <div className="pt-7 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <MotionCardEntrance index={0} direction="pop" className="h-full">
              <SpotlightSurface
                spotlightColor="rgba(232, 74, 39, 0.12)"
                className="h-full p-5 sm:p-6 rounded-2xl bg-white border border-black/[0.08]"
              >
                <p className="text-xs font-medium text-[#5C5952] mb-2">
                  Neighbors on HELLO
                </p>
                <p className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#E84A27] tabular-nums">
                  {activeSnapshot.activeNeighbors.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-[#5C5952] mt-2">
                  Verified members across {activeSnapshot.label.toLowerCase()}
                </p>
              </SpotlightSurface>
            </MotionCardEntrance>

            <MotionCardEntrance index={1} direction="pop" className="h-full">
              <SpotlightSurface
                spotlightColor="rgba(20, 20, 19, 0.08)"
                className="h-full p-5 sm:p-6 rounded-2xl bg-white border border-black/[0.08]"
              >
                <p className="text-xs font-medium text-[#5C5952] mb-2">
                  Active neighborhoods
                </p>
                <p className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#141413] tabular-nums">
                  {activeSnapshot.neighborhoodsAlive.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-[#5C5952] mt-2">
                  Walkable blocks hosting local plans
                </p>
              </SpotlightSurface>
            </MotionCardEntrance>

            <MotionCardEntrance index={2} direction="pop" className="h-full">
              <SpotlightSurface
                spotlightColor="rgba(30, 142, 90, 0.12)"
                className="h-full p-5 sm:p-6 rounded-2xl bg-white border border-black/[0.08]"
              >
                <div className="h-full flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#5C5952] mb-2">
                      Weekly circles &amp; tables
                    </p>
                    <p className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] text-[#1E8E5A] tabular-nums">
                      {activeSnapshot.weeklyCircles.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="mt-3 pt-3 border-t border-black/[0.06] flex items-center justify-between">
                    <span className="text-xs text-[#5C5952]">Capped at 12–24 seats</span>
                    <a
                      href="#circles"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#141413] hover:text-[#E84A27] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Explore circles</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </SpotlightSurface>
            </MotionCardEntrance>
          </div>
        </div>
      </div>
    </section>
  );
}
