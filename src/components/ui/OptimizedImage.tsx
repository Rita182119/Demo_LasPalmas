// src/components/ui/OptimizedImage.tsx
'use client';

import Image from 'next/image';
import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  quality?: number;
  sizes?: string;
  objectPosition?: string;
}

export const OptimizedImage = ({
  src,
  alt,
  width,
  height,
  fill = false,
  className = '',
  priority = false,
  quality = 90,
  sizes = '100vw',
  objectPosition = 'center',
}: OptimizedImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-modern-negro/10 ${fill ? 'w-full h-full' : ''}`}>
      {!error ? (
        <Image
          src={src}
          alt={alt}
          width={!fill ? width : undefined}
          height={!fill ? height : undefined}
          fill={fill}
          sizes={sizes}
          quality={quality}
          priority={priority}
          className={`
            duration-700 ease-in-out
            ${isLoading ? 'scale-110 blur-2xl grayscale' : 'scale-100 blur-0 grayscale-0'}
            ${className}
          `}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setError(true);
            setIsLoading(false);
          }}
          style={{
            objectFit: fill ? 'cover' : undefined,
            objectPosition: objectPosition,
          }}
        />
      ) : (
        <div className="w-full h-full bg-modern-vino/20 flex items-center justify-center">
          <span className="text-modern-vino text-sm">Error al cargar imagen</span>
        </div>
      )}
      
      {isLoading && !error && (
        <div className="absolute inset-0 bg-modern-negro/20 animate-pulse" />
      )}
    </div>
  );
};