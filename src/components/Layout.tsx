import { useState, useRef, useEffect, ReactNode } from 'react';
import { ChevronDown, FileText, Menu, X } from 'lucide-react';
import { Language, PageId } from '../types';
import { FOOTER_COPY, NAV_LABELS } from '../data/portfolioData';

interface LayoutProps {
  activePage: PageId;
  lang: Language;
  onNavigate: (page: PageId) => void;
  onToggleLang: (lang: Language) => void;
  onOpenCv: () => void;
  children: ReactNode;
}

const INTERNSHIP_ITEMS: {
  id: PageId;
  labelKey: 'lacroix' | 'windsupport' | 'fms';
  place: string;
}[] = [
  { id: 'lacroix', labelKey: 'lacroix', place: 'Paris · 6 mois' },
  { id: 'windsupport', labelKey: 'windsupport', place: 'New York · 4 mois' },
  { id: 'fms', labelKey: 'fms', place: 'Paris · 3 mois' },
];

export function Layout({
  activePage,
  lang,
  onNavigate,
  onToggleLang,
  onOpenCv,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expMenuOpen, setExpMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const tNav = NAV_LABELS[lang];
  const tFooter = FOOTER_COPY[lang];
  const isInternshipPage =
    activePage === 'lacroix' || activePage === 'windsupport' || activePage === 'fms';

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setExpMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    setExpMenuOpen(false);
    onNavigate(page);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#141517]">
      {/* Top Bar Contract: 3-zone header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-sm border-b border-[#E5E2DC]">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#141517] whitespace-nowrap shrink-0 hover:text-[#8E5D6E] transition-colors cursor-pointer"
          >
            Louise Bediou
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label={lang === 'en' ? 'Primary navigation' : 'Navigation principale'}
            className="hidden lg:flex items-center gap-5 xl:gap-6"
          >
            {/* Expériences dropdown for the 3 dedicated stage pages */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setExpMenuOpen((prev) => !prev)}
                aria-expanded={expMenuOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-1 ${
                  isInternshipPage
                    ? 'text-[#8E5D6E] border-b-2 border-[#8E5D6E]'
                    : 'text-[#5B5955] hover:text-[#141517]'
                }`}
              >
                <span>{tNav.experiences}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    expMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {expMenuOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-72 rounded-2xl border border-[#E5E2DC] bg-white p-2 shadow-lg z-50"
                >
                  {INTERNSHIP_ITEMS.map((item) => {
                    const active = activePage === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="menuitem"
                        onClick={() => handleNavClick(item.id)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#8E5D6E]/10 text-[#8E5D6E]'
                            : 'text-[#141517] hover:bg-[#FAF9F6]'
                        }`}
                      >
                        <span className="text-sm font-medium">{tNav[item.labelKey]}</span>
                        <span className="font-mono text-[11px] text-[#6E6B64]">
                          {item.place}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {(
              [
                { id: 'engagements', key: 'engagements' },
                { id: 'formation', key: 'formation' },
                { id: 'recommandations', key: 'recommandations' },
              ] as { id: PageId; key: 'formation' | 'engagements' | 'recommandations' }[]
            ).map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer pb-1 ${
                    isActive
                      ? 'text-[#8E5D6E] border-b-2 border-[#8E5D6E]'
                      : 'text-[#5B5955] hover:text-[#141517]'
                  }`}
                >
                  {tNav[item.key]}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language switch + primary Contact CTA + mobile menu toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div
              className="inline-flex rounded-lg border border-[#E5E2DC] bg-white overflow-hidden"
              role="group"
              aria-label={lang === 'en' ? 'Language' : 'Langue'}
            >
              <button
                type="button"
                onClick={() => onToggleLang('fr')}
                aria-pressed={lang === 'fr'}
                className={`px-2.5 py-1.5 text-xs font-medium uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-[#8E5D6E] text-white'
                    : 'bg-white text-[#5B5955] hover:text-[#141517]'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2.5 py-1.5 text-xs font-medium uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#8E5D6E] text-white'
                    : 'bg-white text-[#5B5955] hover:text-[#141517]'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              aria-current={activePage === 'contact' ? 'page' : undefined}
              className={`inline-flex items-center justify-center rounded-lg px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                activePage === 'contact'
                  ? 'bg-[#744757] text-white'
                  : 'bg-[#8E5D6E] text-white hover:bg-[#744757]'
              }`}
            >
              {tNav.contact}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label="Menu"
              className="lg:hidden inline-flex items-center justify-center p-2 border border-[#E5E2DC] rounded-lg bg-white text-[#141517] hover:bg-[#F2F0EC] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label={lang === 'en' ? 'Mobile menu' : 'Menu mobile'}
            className="lg:hidden border-t border-[#E5E2DC] bg-white px-6 py-4 flex flex-col gap-3"
          >
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`text-left text-sm font-medium ${
                activePage === 'home' ? 'text-[#8E5D6E]' : 'text-[#5B5955]'
              }`}
            >
              {tNav.home}
            </button>
            <div className="border-y border-[#E5E2DC] py-2.5 flex flex-col gap-2">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E6B64]">
                {tNav.experiences}
              </span>
              {INTERNSHIP_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left text-sm font-medium pl-2 ${
                    activePage === item.id ? 'text-[#8E5D6E]' : 'text-[#141517]'
                  }`}
                >
                  {tNav[item.labelKey]}
                </button>
              ))}
            </div>
            {(
              [
                { id: 'engagements', key: 'engagements' },
                { id: 'formation', key: 'formation' },
                { id: 'recommandations', key: 'recommandations' },
                { id: 'contact', key: 'contactNav' },
              ] as {
                id: PageId;
                key: 'formation' | 'engagements' | 'recommandations' | 'contactNav';
              }[]
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`text-left text-sm font-medium ${
                  activePage === item.id ? 'text-[#8E5D6E]' : 'text-[#5B5955]'
                }`}
              >
                {tNav[item.key]}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main id="top" className="flex-1 flex flex-col">
        {children}
      </main>

      {/* Contact & CV Footer */}
      <footer className="bg-[#F2F0EC] text-[#141517] border-t border-[#E5E2DC]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 flex flex-col gap-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium tracking-tight text-[#141517]">
              {tFooter.title}
            </h2>
            <p className="text-sm sm:text-base text-[#5B5955] max-w-prose leading-relaxed">
              {tFooter.sub}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 bg-[#8E5D6E] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#744757] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>{tFooter.cv}</span>
              </button>
              <a
                href="https://www.linkedin.com/in/louise-bediou"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#E5E2DC] bg-white text-[#141517] px-5 py-2.5 rounded-lg text-sm font-medium hover:border-[#8E5D6E] hover:text-[#8E5D6E] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex flex-col gap-2 text-sm text-[#5B5955]">
            <a
              href="mailto:louise.bediou@efap.com"
              className="hover:text-[#8E5D6E] transition-colors"
            >
              louise.bediou@efap.com
            </a>
            <a
              href="tel:+33771784845"
              className="hover:text-[#8E5D6E] transition-colors font-mono tabular-nums"
            >
              +33 7 71 78 48 45
            </a>
            <span>75015 Paris, France</span>
            <span className="text-xs text-[#6E6B64] pt-4">
              © 2026 Louise Bediou · EFAP Paris
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
