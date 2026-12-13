import { ArrowLeft } from 'lucide-react';
import { Language, PageId } from '../types';
import { NAV_LABELS } from '../data/portfolioData';

interface InternshipSwitcherProps {
  activePage: 'lacroix' | 'windsupport' | 'fms';
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function InternshipSwitcher({
  activePage,
  lang,
  onNavigate,
}: InternshipSwitcherProps) {
  const tabs: { id: 'lacroix' | 'windsupport' | 'fms'; label: string }[] = [
    {
      id: 'lacroix',
      label: lang === 'en' ? '01 · La Croix / Bayard (2026)' : '01 · La Croix / Bayard (2026)',
    },
    {
      id: 'windsupport',
      label: lang === 'en' ? '02 · Wind Support NYC (2024)' : '02 · Wind Support NYC (2024)',
    },
    {
      id: 'fms',
      label: lang === 'en' ? '03 · Shoah Memorial Foundation (2023)' : '03 · Fondation Mémoire de la Shoah (2023)',
    },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5E2DC]">
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E5D6E] hover:text-[#744757] transition-colors cursor-pointer self-start"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{NAV_LABELS[lang].backToHome}</span>
      </button>

      <div
        role="tablist"
        aria-label={lang === 'en' ? 'Internships' : 'Stages'}
        className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F2F0EC] rounded-xl border border-[#E5E2DC]"
      >
        {tabs.map((tab) => {
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onNavigate(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-white text-[#141517] shadow-xs'
                  : 'text-[#5B5955] hover:text-[#141517]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
