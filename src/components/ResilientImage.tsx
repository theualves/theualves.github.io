import { useEffect, useState } from 'react';

type ImageStage = 'primary' | 'fallback' | 'empty';

const failedUrls = new Set<string>();

function resolveInitialStage(primarySrc: string, fallbackSrc?: string): ImageStage {
  if (primarySrc && !failedUrls.has(primarySrc)) {
    return 'primary';
  }
  if (fallbackSrc && !failedUrls.has(fallbackSrc)) {
    return 'fallback';
  }
  return 'empty';
}

interface ResilientImageProps {
  primarySrc: string;
  fallbackSrc?: string;
  alt: string;
  fallbackLabel: string;
  className?: string;
  fallbackClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
}

export function ResilientImage({
  primarySrc,
  fallbackSrc,
  alt,
  fallbackLabel,
  className = '',
  fallbackClassName = 'bg-soft-lilac text-deep-purple',
  loading = 'eager',
  decoding = 'async',
}: ResilientImageProps) {
  const [stage, setStage] = useState<ImageStage>(() =>
    resolveInitialStage(primarySrc, fallbackSrc),
  );

  useEffect(() => {
    setStage(resolveInitialStage(primarySrc, fallbackSrc));
  }, [primarySrc, fallbackSrc]);

  const handleError = () => {
    if (stage === 'primary') {
      failedUrls.add(primarySrc);
      if (fallbackSrc && !failedUrls.has(fallbackSrc)) {
        setStage('fallback');
      } else {
        setStage('empty');
      }
      return;
    }

    if (stage === 'fallback' && fallbackSrc) {
      failedUrls.add(fallbackSrc);
      setStage('empty');
    }
  };

  if (stage === 'empty') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center font-display font-bold tracking-tight select-none ${fallbackClassName} ${className}`}
      >
        <span className="px-4 text-center text-sm sm:text-base">{fallbackLabel}</span>
      </div>
    );
  }

  const activeSrc = stage === 'primary' ? primarySrc : fallbackSrc!;

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy={stage === 'primary' ? 'no-referrer' : undefined}
      onError={handleError}
      className={className}
    />
  );
}
