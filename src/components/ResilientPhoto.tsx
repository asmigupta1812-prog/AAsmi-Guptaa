import {ImageOff} from 'lucide-react';
import {useEffect, useState} from 'react';

interface ResilientPhotoProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function ResilientPhoto({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackLabel,
}: ResilientPhotoProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full bg-gradient-to-br from-[#FEF2F2] via-white to-[#FEE2E2] flex flex-col items-center justify-center p-4 text-center ${className}`}
      >
        <ImageOff className="w-6 h-6 text-[#B91C1C]/60 mb-2" />
        <span className="font-mono-hud text-xs text-[#991B1B]/80">
          {fallbackLabel || alt}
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
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
