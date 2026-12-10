export const GOOGLE_PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.hellobuzz.in';

interface StoreBadgesProps {
  variant?: 'default' | 'onDark';
  showIosNote?: boolean;
  className?: string;
}

export function StoreBadges({
  variant = 'default',
  showIosNote = false,
  className = '',
}: StoreBadgesProps) {
  const buttonStyle =
    variant === 'onDark'
      ? 'bg-[#1F1F1D] hover:bg-[#2A2A27] border border-white/20 hover:border-[#E3FF42]/60'
      : 'bg-[#111110] hover:bg-[#262624] border border-black/15';

  const noteStyle = variant === 'onDark' ? 'text-neutral-400' : 'text-[#5C5B56]';

  return (
    <div className={`flex flex-wrap items-center justify-center gap-3.5 ${className}`}>
      <a
        href={GOOGLE_PLAY_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get HELLO on Google Play"
        className={`inline-flex items-center gap-3 min-h-[48px] px-4 py-2 text-white rounded-xl shadow-sm transition-all duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E3FF42] ${buttonStyle}`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="w-6 h-6 shrink-0"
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
          <span className="block font-mono text-[9px] tracking-wider uppercase text-neutral-300">
            GET IT ON
          </span>
          <span className="block font-display text-sm font-bold text-white">
            Google Play
          </span>
        </span>
      </a>

      {showIosNote && (
        <span className={`font-mono text-xs ${noteStyle}`}>
          iOS coming soon
        </span>
      )}
    </div>
  );
}
