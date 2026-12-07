'use client';

import * as React from 'react';
import Image, { type ImageProps } from 'next/image';
import { Compass } from 'lucide-react';
import { cn } from '@/lib/cn';

interface SafeImageProps extends Omit<ImageProps, 'onError'> {
  fallbackTitle?: string;
}

export function SafeImage({
  className,
  alt,
  fallbackTitle,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = React.useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex h-full w-full flex-col items-center justify-center gap-2 bg-muted px-6 text-center text-muted-foreground',
          className
        )}
      >
        <Compass className="h-6 w-6 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={className}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
    />
  );
}
