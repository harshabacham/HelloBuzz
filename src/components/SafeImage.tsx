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
        className={`flex flex-col items-center justify-center bg-[#EBE9E4] text-[#575652] p-6 text-center ${className}`}
      >
        <MapPin className="w-7 h-7 mb-2 text-[#E84A27]" strokeWidth={1.75} aria-hidden="true" />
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
