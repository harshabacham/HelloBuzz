import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import {
  HAPPENING_CATEGORIES,
  HappeningCategory,
  HappeningItem,
  NEIGHBORHOODS,
} from '../data/helloData';
import {
  MotionCardEntrance,
  SectionHeaderReveal,
  SlidingPillTabs,
  usePrefersReducedMotion,
} from './ui/MotionPrimitives';
import { GOOGLE_PLAY_URL } from './ui/StoreBadges';

interface NeighborhoodExplorerProps {
  activeNeighborhoodId?: string;
  activeCategory?: HappeningCategory;
  onActiveSelectionChange?: (
    neighborhoodId: string,
    category?: HappeningCategory
  ) => void;
}

const FOLDER_TAB_STYLES: Record<
  string,
  { activeBg: string; inactiveBg: string; border: string; text: string }
> = {
  indiranagar: {
    activeBg: 'bg-[#FF6B4A] text-white',
    inactiveBg: 'bg-[#FFE1D9] text-[#7A2311] hover:bg-[#FFCFC3]',
    border: 'border-[#FF6B4A]',
    text: 'text-[#E84A27]',
  },
  bandra: {
    activeBg: 'bg-[#F4B41A] text-[#141413]',
    inactiveBg: 'bg-[#FDF0C7] text-[#694B04] hover:bg-[#FCE6A4]',
    border: 'border-[#F4B41A]',
    text: 'text-[#B47D00]',
  },
  hauzkhas: {
    activeBg: 'bg-[#1E8E5A] text-white',
    inactiveBg: 'bg-[#D5EFE2] text-[#0E482D] hover:bg-[#BCE5D1]',
    border: 'border-[#1E8E5A]',
    text: 'text-[#1E8E5A]',
  },
  jubileehills: {
    activeBg: 'bg-[#2563EB] text-white',
    inactiveBg: 'bg-[#DBEAFE] text-[#1E3A8A] hover:bg-[#BFDBFE]',
    border: 'border-[#2563EB]',
    text: 'text-[#2563EB]',
  },
};

interface CirclePreviewCardProps {
  event: HappeningItem;
  index: number;
}

function CirclePreviewCard({ event, index }: CirclePreviewCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  const rawPx = useMotionValue(0);
  const rawPy = useMotionValue(0);
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);

  const springConfig = { stiffness: 280, damping: 24, mass: 0.7 };
  const px = useSpring(rawPx, springConfig);
  const py = useSpring(rawPy, springConfig);

  const rotateX = useTransform(py, [-0.5, 0.5], [3, -3]);
  const rotateY = useTransform(px, [-0.5, 0.5], [-3, 3]);
  const metaX = useTransform(px, [-0.5, 0.5], [-2, 2]);
  const metaY = useTransform(py, [-0.5, 0.5], [-1.5, 1.5]);
  const titleX = useTransform(px, [-0.5, 0.5], [-4, 4]);
  const titleY = useTransform(py, [-0.5, 0.5], [-2.5, 2.5]);

  const sheenBackground = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(232, 74, 39, 0.08), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    rawPx.set(x / rect.width - 0.5);
    rawPy.set(y / rect.height - 0.5);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    rawPx.set(0);
    rawPy.set(0);
    mouseX.set(-200);
    mouseY.set(-200);
  };

  const filledSeats = event.capacity - event.spotsLeft;
  const fillPct = Math.min(100, Math.round((filledSeats / event.capacity) * 100));

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      whileHover={reducedMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.2, delay: index * 0.03 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              transformStyle: 'preserve-3d',
            }
      }
      className="group relative h-full overflow-hidden p-5 rounded-2xl border bg-[#FDFBF7] border-black/[0.08] hover:border-black/18 hover:shadow-sm transition-[border-color,box-shadow] duration-150 flex flex-col justify-between"
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ background: sheenBackground }}
        />
      )}

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          <motion.div
            style={reducedMotion ? undefined : { x: metaX, y: metaY }}
            className="flex items-center justify-between gap-2 text-xs text-[#5C5952] mb-2"
          >
            <div className="flex items-center gap-1.5 min-w-0 truncate">
              <span className="font-mono font-semibold text-[#E84A27] tabular-nums shrink-0">
                0{index + 1}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-[#141413] truncate">{event.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums truncate">{event.schedule}</span>
            </div>
            <span className="font-mono tabular-nums shrink-0">{event.distanceKm} km</span>
          </motion.div>

          <motion.div style={reducedMotion ? undefined : { x: titleX, y: titleY }}>
            <h3 className="font-display text-lg font-bold text-[#141413] leading-snug">
              {event.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#5C5952] mt-1">
              {event.venue} · Hosted by {event.host}
            </p>
          </motion.div>

          <p className="mt-3 pt-3 border-t border-black/[0.06] text-xs sm:text-sm leading-relaxed text-[#3F3D38]">
            {event.vibeNote}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-black/[0.06]">
          <div className="flex items-center justify-between text-xs text-[#5C5952] mb-1.5">
            <span className="font-mono tabular-nums">
              Typical table · {event.capacity} seats
            </span>
            <span className="font-mono font-semibold text-[#E84A27] tabular-nums">
              {filledSeats}/{event.capacity}
            </span>
          </div>
          <div className="h-1.5 w-full bg-black/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#E84A27] rounded-full"
              style={{ width: `${fillPct}%` }}
            />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function NeighborhoodExplorer({
  activeNeighborhoodId,
  activeCategory,
  onActiveSelectionChange,
}: NeighborhoodExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>(
    activeNeighborhoodId || NEIGHBORHOODS[0].id
  );
  const [selectedCategory, setSelectedCategory] = useState<HappeningCategory>(
    activeCategory ?? 'All'
  );

  useEffect(() => {
    if (activeNeighborhoodId && activeNeighborhoodId !== selectedId) {
      setSelectedId(activeNeighborhoodId);
      setSelectedCategory('All');
    }
  }, [activeNeighborhoodId, selectedId]);

  useEffect(() => {
    if (activeCategory && activeCategory !== selectedCategory) {
      setSelectedCategory(activeCategory);
    }
  }, [activeCategory, selectedCategory]);

  const activeNeighborhood =
    NEIGHBORHOODS.find((item) => item.id === selectedId) ?? NEIGHBORHOODS[0];

  const activeTheme =
    FOLDER_TAB_STYLES[activeNeighborhood.id] ?? FOLDER_TAB_STYLES.indiranagar;

  const visibleHappenings = useMemo(() => {
    if (selectedCategory === 'All') {
      return activeNeighborhood.featuredHappenings;
    }
    return activeNeighborhood.featuredHappenings.filter(
      (item) => item.category === selectedCategory
    );
  }, [activeNeighborhood, selectedCategory]);

  const handleSelectNeighborhood = (id: string) => {
    setSelectedId(id);
    setSelectedCategory('All');
    onActiveSelectionChange?.(id, 'All');
  };

  const handleCategoryChange = (cat: HappeningCategory) => {
    setSelectedCategory(cat);
    onActiveSelectionChange?.(selectedId, cat);
  };

  return (
    <section
      id="circles"
      className="bg-[#FDFBF7] text-[#141413] py-16 sm:py-22 border-b border-black/[0.06]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <SectionHeaderReveal className="max-w-2xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#E84A27] mb-2">
            Neighborhood Circles
          </p>
          <h2 className="font-display font-bold tracking-[-0.01em] leading-[1.08] text-[#141413] text-[clamp(2rem,4.2vw,3.3rem)] mb-3">
            Inside a neighborhood folder.
          </h2>
          <p className="text-base text-[#5C5952]">
            Switch cities to preview sample neighborhood circles hosted inside the HELLO app.
          </p>
        </SectionHeaderReveal>

        <MotionCardEntrance direction="up" delay={0.06}>
          <div
            role="tablist"
            aria-label="Select neighborhood preview"
            className="flex items-end gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar px-1"
          >
            {NEIGHBORHOODS.map((area) => {
              const isActive = area.id === activeNeighborhood.id;
              const theme = FOLDER_TAB_STYLES[area.id] ?? FOLDER_TAB_STYLES.indiranagar;
              return (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectNeighborhood(area.id)}
                  className={`relative min-h-[46px] px-5 sm:px-7 py-2.5 text-sm sm:text-base font-display font-bold rounded-t-2xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413] ${
                    isActive
                      ? `${theme.activeBg} pt-3.5 pb-3`
                      : `${theme.inactiveBg} opacity-90 hover:opacity-100`
                  }`}
                >
                  <span>{area.city}</span>
                  {isActive && (
                    <motion.span
                      layoutId="active-folder-dot"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      aria-hidden="true"
                      className="inline-block w-1.5 h-1.5 rounded-full bg-current ml-2 align-middle opacity-80"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div
            className={`bg-white rounded-b-3xl rounded-tr-3xl border-2 ${activeTheme.border} p-4 sm:p-6 lg:p-8 shadow-sm`}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-black/[0.08]">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#5C5952]">
                <MapPin className={`w-4 h-4 shrink-0 ${activeTheme.text}`} aria-hidden="true" />
                <span className="font-display text-base font-bold text-[#141413]">
                  {activeNeighborhood.neighborhood}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">PIN {activeNeighborhood.pinCode}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {activeNeighborhood.activeCircles} active circles
                </span>
              </div>

              <SlidingPillTabs
                items={HAPPENING_CATEGORIES.map((cat) => ({ id: cat, label: cat }))}
                value={selectedCategory}
                onChange={handleCategoryChange}
                layoutId="explorer-category-tabs"
                ariaLabel="Preview circles by category"
                className="max-w-full"
              />
            </div>

            <div className="pt-6 space-y-5">
              {visibleHappenings.length === 0 ? (
                <div className="p-6 rounded-2xl bg-[#F4F0E8] space-y-3">
                  <p className="font-display text-lg font-bold text-[#141413]">
                    No {selectedCategory} circles in this city preview.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCategoryChange('All')}
                    className="min-h-[44px] px-4 py-2 text-sm font-semibold text-white bg-[#141413] rounded-full cursor-pointer"
                  >
                    Show all sample circles
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
                  <AnimatePresence mode="popLayout">
                    {visibleHappenings.map((event, index) => (
                      <CirclePreviewCard key={event.id} event={event} index={index} />
                    ))}
                  </AnimatePresence>
                </div>
              )}

              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.06]">
                <p className="text-xs text-[#5C5952]">
                  Sample circles shown from the HELLO mobile app. Seats are booked inside the app.
                </p>
                <a
                  href={GOOGLE_PLAY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#E84A27] hover:text-[#D13B1A] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Browse live in HELLO</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </MotionCardEntrance>
      </div>
    </section>
  );
}
