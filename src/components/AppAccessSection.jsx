import { ArrowUpRight, MapPin, ShieldCheck, Smartphone, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_MOMENTS } from '../data/helloData';
import { SafeImage } from './SafeImage';
import { MotionCardEntrance, SectionHeaderReveal } from './ui/MotionPrimitives';
import { GOOGLE_PLAY_URL, StoreBadges } from './ui/StoreBadges';

const APP_SPECS = [
  {
    icon: Smartphone,
    accent: 'text-[#E3FF42]',
    label: 'Android Package',
    value: 'com.hellobuzz.in',
    href: GOOGLE_PLAY_URL,
  },
  {
    icon: MapPin,
    accent: 'text-[#E3FF42]',
    label: 'Launch Cities',
    value: 'Bengaluru · Mumbai · Delhi NCR · Hyderabad',
  },
  {
    icon: Users,
    accent: 'text-[#E3FF42]',
    label: 'Table Format',
    value: 'Small circles capped at 12–24 seats',
  },
  {
    icon: ShieldCheck,
    accent: 'text-[#E3FF42]',
    label: 'Venue Standard',
    value: 'Verified hosts in public neighborhood spots',
  },
];

export function AppAccessSection() {
  return (
    <section
      id="download"
      className="bg-[#F6F9E6] text-[#111110] py-16 sm:py-24 border-b border-black/[0.08]"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        <MotionCardEntrance direction="up">
          <div className="bg-[#111110] text-white rounded-3xl p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left 6 columns: Download callout */}
            <SectionHeaderReveal delay={0.05} className="lg:col-span-6">
              <p className="text-sm font-semibold text-[#E3FF42] mb-3">
                Get the elloh App
              </p>
              <h2 className="font-display font-bold tracking-[-0.035em] leading-[1.03] text-white text-[clamp(2rem,4.2vw,3.5rem)] mb-4">
                Step into your corner on elloh.
              </h2>
              <p className="text-base sm:text-lg leading-[1.6] text-neutral-300 max-w-[46ch] mb-7">
                See small neighborhood circles happening within 1–5 km, reserve a seat in one tap,
                and meet real people at local spots in the official elloh Android app.
              </p>

              <StoreBadges variant="onDark" showIosNote className="!justify-start mb-8" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/10">
                {APP_SPECS.map((spec) => {
                  const Icon = spec.icon;
                  return (
                    <div key={spec.label} className="flex items-start gap-3">
                      <Icon className={`w-4 h-4 shrink-0 mt-1 ${spec.accent}`} aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold text-white">{spec.label}</p>
                        {spec.href ? (
                          <a
                            href={spec.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-xs text-neutral-300 hover:text-[#E3FF42] underline underline-offset-4 font-mono mt-0.5 transition-colors"
                          >
                            <span>{spec.value}</span>
                            <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ) : (
                          <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">
                            {spec.value}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionHeaderReveal>

            {/* Right 6 columns: Editorial visual preview card */}
            <MotionCardEntrance direction="right" delay={0.1} className="lg:col-span-6">
              <div className="group relative rounded-2xl overflow-hidden border border-white/12 bg-[#1C1C1A] aspect-[4/3] shadow-2xl">
                <SafeImage
                  src={HERO_MOMENTS[0].image}
                  alt={HERO_MOMENTS[0].imageAlt}
                  fallbackTitle="elloh neighborhood table"
                  className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#E3FF42]">
                      elloh for Android
                    </p>
                    <p className="font-display text-lg sm:text-xl font-bold text-white leading-snug mt-0.5">
                      Free to download · Official Google Play listing
                    </p>
                  </div>
                  <motion.a
                    whileHover={{ scale: 1.1, rotate: 10 }}
                    whileTap={{ scale: 0.94 }}
                    transition={{ type: 'spring', stiffness: 380, damping: 20 }}
                    href={GOOGLE_PLAY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open elloh on Google Play"
                    className="w-10 h-10 rounded-full bg-[#E3FF42] text-[#111110] hover:bg-white flex items-center justify-center shrink-0 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </motion.a>
                </div>
              </div>
            </MotionCardEntrance>
          </div>
        </MotionCardEntrance>
      </div>
    </section>
  );
}
