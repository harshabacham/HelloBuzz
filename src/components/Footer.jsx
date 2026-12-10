import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { HelloLogo } from './ui/HelloLogo';
import { GOOGLE_PLAY_URL } from './ui/StoreBadges';

const SHOWCASE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Community', to: '/community' },
  { label: 'People', to: '/people' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Safety', to: '/safety' },
];

export function Footer() {
  const handleBackToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="bg-[#111110] text-white border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* App Showcase Closing Band */}
        <div className="py-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <Link
                to="/"
                aria-label="HELLO home"
                className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3FF42] rounded-sm"
              >
                <HelloLogo variant="onDark" size="md" />
              </Link>
              <span className="font-mono text-xs text-neutral-400">
                App Showcase <span aria-hidden="true">·</span> com.hellobuzz.in
              </span>
            </div>

            <p className="text-sm sm:text-base leading-[1.6] text-neutral-300 max-w-[48ch]">
              A showcase of the HELLO mobile app — preview local circles, neighborhood hosts, and
              community safety before installing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={GOOGLE_PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get HELLO on Google Play"
              className="inline-flex items-center gap-3 min-h-[48px] px-4 py-2 rounded-xl bg-[#1C1C1A] hover:bg-[#282825] border border-white/15 hover:border-[#E3FF42]/60 text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3FF42]"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="w-5 h-5 shrink-0"
                fill="none"
              >
                <path
                  d="M3.6 2.3C3.2 2.7 3 3.3 3 4.1v15.8c0 .8.2 1.4.6 1.8l.1.1 8.9-8.9v-.2L3.7 2.2l-.1.1z"
                  fill="#34A853"
                />
                <path
                  d="M15.6 15.9l-3-3v-.2l3-3 .1.1 3.5 2c1 .6 1 1.5 0 2.1l-3.5 2-.1 0z"
                  fill="#FBBC04"
                />
                <path
                  d="M15.7 15.8L12.6 12.7 3.6 21.7c.3.3.9.4 1.6 0l10.5-5.9z"
                  fill="#EA4335"
                />
                <path
                  d="M15.7 8.2L5.2 2.3C4.5 1.9 3.9 2 3.6 2.3l9 9 3.1-3.1z"
                  fill="#4285F4"
                />
              </svg>
              <span className="text-left leading-tight">
                <span className="block font-mono text-[10px] tracking-wide text-neutral-400">
                  Google Play
                </span>
                <span className="block font-display text-sm font-semibold text-white">
                  Get the App
                </span>
              </span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 ml-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Showcase Links & Attribution Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <nav
            aria-label="Showcase navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-neutral-400"
          >
            {SHOWCASE_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="inline-flex items-center min-h-[40px] hover:text-[#E3FF42] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3FF42] rounded-sm"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="mailto:childsafety@hellobuzz.in"
              className="inline-flex items-center gap-1.5 min-h-[40px] hover:text-[#E3FF42] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3FF42] rounded-sm"
            >
              <Mail className="w-3.5 h-3.5 text-[#E3FF42] shrink-0" aria-hidden="true" />
              <span>childsafety@hellobuzz.in</span>
            </a>
          </nav>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-x-5 gap-y-2 text-xs text-neutral-400">
            <p className="leading-relaxed">
              HELLO App by HELLO Buzz Technologies Pvt. Ltd.{' '}
              <span aria-hidden="true" className="mx-1 text-neutral-600">
                ·
              </span>
              <span className="text-neutral-300">hellobuzz.in</span>
            </p>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-2 -mx-2 text-xs font-medium text-neutral-300 hover:text-[#E3FF42] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3FF42] rounded-sm"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
