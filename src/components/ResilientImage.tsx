import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
}

export function ResilientImage({ src, alt, className = 'w-full h-full object-cover', eager = false }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center bg-gradient-to-br from-surface-container-low via-surface-container to-primary-container/60 text-on-surface-variant"
      >
        <ImageOff className="w-6 h-6 text-primary/70" aria-hidden="true" />
        <span className="font-body text-body-sm max-w-[26ch] text-pretty">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
