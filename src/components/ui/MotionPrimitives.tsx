import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from 'motion/react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
}: RevealOnScrollProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function SectionHeaderReveal({
  children,
  className = '',
  delay = 0,
}: SectionHeaderRevealProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        type: 'spring',
        stiffness: 310,
        damping: 26,
        mass: 0.85,
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type EntranceDirection = 'up' | 'left' | 'right' | 'pop';

interface MotionCardEntranceProps {
  children: ReactNode;
  className?: string;
  index?: number;
  delay?: number;
  direction?: EntranceDirection;
}

export function MotionCardEntrance({
  children,
  className = '',
  index = 0,
  delay,
  direction = 'up',
}: MotionCardEntranceProps) {
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const computedDelay = delay ?? index * 0.065;

  const initialState =
    direction === 'left'
      ? { opacity: 0, x: -24, y: 8, scale: 0.97 }
      : direction === 'right'
      ? { opacity: 0, x: 24, y: 8, scale: 0.97 }
      : direction === 'pop'
      ? { opacity: 0, y: 18, scale: 0.93 }
      : { opacity: 0, y: 26, scale: 0.97 };

  return (
    <motion.div
      initial={initialState}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        type: 'spring',
        stiffness: 295,
        damping: 24,
        mass: 0.88,
        delay: computedDelay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightSurfaceProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightSurface({
  children,
  className = '',
  spotlightColor = 'rgba(227, 255, 66, 0.24)',
}: SpotlightSurfaceProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const reducedMotion = usePrefersReducedMotion();

  const background = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden ${className}`}
    >
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          style={{ background }}
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface TiltFrameProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltFrame({
  children,
  className = '',
  maxTilt = 6,
}: TiltFrameProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 260, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateXRaw.set(-py * maxTilt * 2);
    rotateYRaw.set(px * maxTilt * 2);
  };

  const handleMouseLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        reducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface TabOption<T extends string> {
  id: T;
  label: string;
}

interface SlidingPillTabsProps<T extends string> {
  items: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  layoutId: string;
  ariaLabel: string;
  variant?: 'light' | 'dark';
  className?: string;
}

export function SlidingPillTabs<T extends string>({
  items,
  value,
  onChange,
  layoutId,
  ariaLabel,
  variant = 'light',
  className = '',
}: SlidingPillTabsProps<T>) {
  const isDark = variant === 'dark';

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex items-center gap-1 p-1 rounded-full overflow-x-auto no-scrollbar ${
        isDark
          ? 'bg-[#141413] border border-white/12'
          : 'bg-[#F6F6F4] border border-black/[0.06]'
      } ${className}`}
    >
      {items.map((item) => {
        const isActive = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.id)}
            className={`relative min-h-[38px] px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111110] ${
              isActive
                ? isDark
                  ? 'text-[#141413]'
                  : 'text-white'
                : isDark
                ? 'text-neutral-400 hover:text-white'
                : 'text-[#5C5952] hover:text-[#141413]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                aria-hidden="true"
                className={`absolute inset-0 rounded-full ${
                  isDark ? 'bg-white' : 'bg-[#141413]'
                }`}
              />
            )}
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 35,
    restDelta: 0.001,
  });
  const reducedMotion = usePrefersReducedMotion();

  if (reducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="h-[3px] bg-[#E3FF42] origin-left"
      style={{ scaleX }}
    />
  );
}
