interface HelloLogoProps {
  variant?: 'default' | 'onDark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<HelloLogoProps['size']>, string> = {
  sm: 'h-7 w-auto',
  md: 'h-8 sm:h-9 w-auto',
  lg: 'h-11 w-auto',
};

const GLYPHS = [
  {
    id: 'H',
    d: 'M 14.5,12 L 16.5,12 Q 21,12 21,16.5 L 21,25 L 31,25 L 31,16.5 Q 31,12 35.5,12 L 37.5,12 Q 42,12 42,16.5 L 42,45.5 Q 42,50 37.5,50 L 35.5,50 Q 31,50 31,45.5 L 31,36 L 21,36 L 21,45.5 Q 21,50 16.5,50 L 14.5,50 Q 10,50 10,45.5 L 10,16.5 Q 10,12 14.5,12 Z',
    glint: 'M 14,16 L 14,22',
    rotate: 'rotate(-4 26 31)',
    isAccent: false,
  },
  {
    id: 'E',
    d: 'M 53.5,12 L 72.5,12 Q 77,12 77,16.5 L 77,17 Q 77,21.5 72.5,21.5 L 60,21.5 L 60,26.5 L 68.5,26.5 Q 73,26.5 73,31 Q 73,35.5 68.5,35.5 L 60,35.5 L 60,40.5 L 72.5,40.5 Q 77,40.5 77,45 L 77,45.5 Q 77,50 72.5,50 L 53.5,50 Q 49,50 49,45.5 L 49,16.5 Q 49,12 53.5,12 Z',
    glint: 'M 53,16 L 53,22',
    rotate: 'rotate(2.5 63 31)',
    isAccent: false,
  },
  {
    id: 'L1',
    d: 'M 88.5,12 L 90.5,12 Q 95,12 95,16.5 L 95,39 L 105.5,39 Q 110,39 110,43.5 L 110,45.5 Q 110,50 105.5,50 L 88.5,50 Q 84,50 84,45.5 L 84,16.5 Q 84,12 88.5,12 Z',
    glint: 'M 88,16 L 88,22',
    rotate: 'rotate(-3 97 31)',
    isAccent: false,
  },
  {
    id: 'L2',
    d: 'M 121.5,12 L 123.5,12 Q 128,12 128,16.5 L 128,39 L 138.5,39 Q 143,39 143,43.5 L 143,45.5 Q 143,50 138.5,50 L 121.5,50 Q 117,50 117,45.5 L 117,16.5 Q 117,12 121.5,12 Z',
    glint: 'M 121,16 L 121,22',
    rotate: 'rotate(3.5 130 31)',
    isAccent: false,
  },
  {
    id: 'O',
    d: 'M 169,11.5 A 18.5 19.5 0 1 0 169,50.5 A 18.5 19.5 0 1 0 169,11.5 Z M 169,23.8 A 6.2 7.2 0 1 1 169,38.2 A 6.2 7.2 0 1 1 169,23.8 Z',
    glint: 'M 157,21 C 158.5,17 162,15 166,15',
    rotate: 'rotate(-5 169 31)',
    isAccent: true,
  },
] as const;

/**
 * Custom-drawn 3D cel-shaded comic cartoon wordmark for HELLO.
 * Built with closed geometric-cartoon silhouettes, bold comic outlines,
 * offset pop-shadows, and specular highlight arcs.
 */
export function HelloLogo({
  variant = 'default',
  size = 'md',
  className = '',
}: HelloLogoProps) {
  const isDark = variant === 'onDark';
  const baseFill = isDark ? '#FFFDF7' : '#FFFFFF';
  const accentFill = '#FF5A36';
  const outline = '#111110';
  const shadowFill = isDark ? '#E84A27' : '#F4B41A';

  return (
    <svg
      viewBox="4 5 194 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="HELLO"
      className={`select-none ${SIZE_CLASSES[size]} ${className}`}
    >
      {/* Layer 1: Hard 3D comic offset shadow */}
      <g transform="translate(3, 3.5)">
        {GLYPHS.map((g) => (
          <path
            key={`${g.id}-shadow`}
            d={g.d}
            fill={shadowFill}
            stroke={outline}
            strokeWidth="4.2"
            strokeLinejoin="round"
            paintOrder="stroke fill"
            fillRule="evenodd"
            transform={g.rotate}
          />
        ))}
      </g>

      {/* Layer 2: Bold comic-inked plump cartoon foreground letters */}
      {GLYPHS.map((g) => (
        <g key={g.id} transform={g.rotate}>
          <path
            d={g.d}
            fill={g.isAccent ? accentFill : baseFill}
            stroke={outline}
            strokeWidth="4.2"
            strokeLinejoin="round"
            paintOrder="stroke fill"
            fillRule="evenodd"
          />
          <path
            d={g.glint}
            stroke={g.isAccent ? '#FFF7ED' : isDark ? '#FFFFFF' : '#E84A27'}
            strokeOpacity={g.isAccent ? 0.9 : 0.35}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}
