import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface SmartImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackLabel,
}: SmartImageProps) {
  const [activeSrc, setActiveSrc] = useState(src);
  const [hasFailedCompletely, setHasFailedCompletely] = useState(false);

  const handleError = () => {
    if (fallbackSrc && activeSrc !== fallbackSrc) {
      setActiveSrc(fallbackSrc);
    } else {
      setHasFailedCompletely(true);
    }
  };

  if (hasFailedCompletely) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#201f1f] via-[#1c1b1b] to-[#2a1716] text-[#e8bcb7] ${className}`}
      >
        <div className="w-12 h-12 rounded-lg bg-[#ff544b]/15 border border-[#ff544b]/40 flex items-center justify-center text-[#ff544b]">
          <Dumbbell className="w-6 h-6" aria-hidden="true" />
        </div>
        {fallbackLabel ? (
          <span className="font-display text-xl tracking-wider text-[#e5e2e1]">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <img
      src={activeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={handleError}
      className={className}
    />
  );
}
