import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LightboxMedia, Language } from '../types';
import { PortfolioImage } from './PortfolioImage';

interface LightboxModalProps {
  media: LightboxMedia | null;
  lang: Language;
  onClose: () => void;
}

export function LightboxModal({ media, lang, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!media) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [media, onClose]);

  if (!media) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/80 backdrop-blur-xs p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={media.caption}
      onClick={onClose}
    >
      <div
        className="relative max-w-6xl w-full bg-[#FAF9F6] border border-[#E5E2DC] rounded-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E5E2DC] bg-white">
          <div className="min-w-0">
            {media.subtitle && (
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#8E5D6E] truncate">
                {media.subtitle}
              </p>
            )}
            <h3 className="font-serif text-lg font-medium tracking-tight text-[#141517] truncate">
              {media.caption}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close preview' : 'Fermer l’aperçu'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E2DC] text-[#141517] hover:bg-[#F2F0EC] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 md:p-6 bg-white flex items-center justify-center max-h-[85vh] overflow-auto">
          <PortfolioImage
            src={media.src}
            alt={media.alt}
            fallbackTitle={media.caption}
            className="max-h-[78vh] w-auto object-contain rounded-lg"
          />
        </div>
      </div>
    </div>
  );
}
