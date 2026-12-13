import { useState } from 'react';
import { Image as ImageIcon, ZoomIn } from 'lucide-react';

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  onZoom?: () => void;
}

export function PortfolioImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  onZoom,
}: PortfolioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F2F0EC] text-[#5B5955] p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageIcon className="w-6 h-6 mb-2 opacity-70" aria-hidden="true" />
        <span className="text-xs font-medium text-[#5B5955]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  if (onZoom) {
    return (
      <button
        type="button"
        onClick={onZoom}
        className="group relative block w-full text-left overflow-hidden rounded-lg focus-visible:outline-2 focus-visible:outline-[#8E5D6E] cursor-pointer"
        aria-label={alt}
      >
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setHasError(true)}
          className={`${className} transition-transform duration-200 group-hover:scale-[1.02]`}
        />
        <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#141517]/80 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-150">
          <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
        </span>
      </button>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
