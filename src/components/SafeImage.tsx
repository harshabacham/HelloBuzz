import { useState } from 'react';
import { MapPin } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Local Community Gathering',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#F6F6F4] text-[#5C5B56] p-6 text-center ${className}`}
      >
        <span className="w-11 h-11 rounded-full bg-[#E3FF42] text-[#111110] flex items-center justify-center mb-2.5">
          <MapPin className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <p className="font-display text-sm font-semibold text-[#111110]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
