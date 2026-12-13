import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover object-center',
  loading = 'eager',
  fallbackTitle = 'VISUAL UNAVAILABLE',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(!src);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-surface-container-lowest flex flex-col items-center justify-center p-gutter-md text-center gap-gutter-xs"
      >
        <span className="font-mono text-label-sm uppercase text-accent-text">
          {fallbackTitle}
        </span>
        <span className="font-body text-body-sm text-on-surface-variant max-w-xs">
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
