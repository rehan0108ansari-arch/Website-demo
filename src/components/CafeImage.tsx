import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface CafeImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
}

export function CafeImage({
  src,
  alt,
  className = '',
  objectPosition = '50% 50%',
  loading = 'lazy',
}: CafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EDE3] via-[#EAE0D2] to-[#DFD2C0] text-[#5C4438] p-6 text-center ${className}`}
      >
        <Coffee className="w-7 h-7 mb-2 text-[#3A5F4B]" strokeWidth={1.5} />
        <span className="font-serif text-sm text-[#2A1C16] line-clamp-2 max-w-[18ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`object-cover ${className}`}
    />
  );
}
