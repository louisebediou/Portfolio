import { Language, LightboxMedia, PageId } from '../types';
import { HOME_COPY, IMAGES } from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';

interface HomePageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (media: LightboxMedia) => void;
}

export function HomePage({ lang, onNavigate, onOpenLightbox }: HomePageProps) {
  const t = HOME_COPY[lang];

  return (
    <>
      {/* HERO SECTION (Full uncropped 16:9 Desktop Video & 9:16 Mobile Video) */}
      <section className="w-full bg-[#FAF9F6] border-b border-[#E5E2DC]">
        <div className="w-full bg-[#1B1917]">
          <video
            src="/assets/aistudio/Louise_Bediou_ecriture_attachee_187afe4c.mp4"
            autoPlay
            loop
            muted
            playsInline
            aria-label={
              lang === 'en'
                ? 'Video presentation of Louise Bediou'
                : 'Présentation vidéo de Louise Bediou'
            }
            className="hidden md:block w-full max-h-[calc(100svh-4.5rem)] mx-auto object-contain"
          />
          <video
            src="/assets/aistudio/Louise_Bediou_vertical_9x16_e2adf4a6.mp4"
            autoPlay
            loop
            muted
            playsInline
            aria-label={
              lang === 'en'
                ? 'Vertical video presentation of Louise Bediou'
                : 'Vidéo de présentation verticale de Louise Bediou'
            }
            className="block md:hidden w-full max-h-[calc(100svh-4.5rem)] mx-auto object-contain"
          />
        </div>

        {/* Editorial Intro Bar below video so 100% of the video stays unobstructed */}
        <div className="bg-[#FAF9F6] border-t border-[#E5E2DC]">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 md:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <h1 className="sr-only">Louise Bediou</h1>
            <p className="text-base sm:text-lg text-[#2C2B28] max-w-2xl text-pretty leading-relaxed">
              {t.heroSub}
            </p>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('lacroix')}
                className="inline-flex items-center justify-center bg-[#8E5D6E] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#744757] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.heroCtaExp}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center border border-[#E5E2DC] bg-white text-[#141517] px-5 py-2.5 rounded-lg text-sm font-medium hover:border-[#8E5D6E] hover:text-[#8E5D6E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.heroCtaContact}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL TICKER STRIP */}
      <section
        aria-label={lang === 'en' ? 'Areas of expertise' : "Domaines d'expertise"}
        className="bg-[#8E5D6E]/10 border-b border-[#E5E2DC]"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-3.5 flex flex-wrap lg:flex-nowrap items-center justify-center gap-x-5 gap-y-2 text-center">
          {t.strip.map((item, idx) => (
            <div key={item} className="inline-flex items-center gap-5 whitespace-nowrap">
              <span className="font-mono text-xs tracking-wider text-[#744757]">
                {item}
              </span>
              {idx < t.strip.length - 1 && (
                <span className="text-[#8E5D6E]" aria-hidden="true">
                  ·
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ASYMMETRIC MANIFESTO, PORTRAIT & KEY METRICS */}
      <section className="bg-[#FAF9F6] py-16 border-b border-[#E5E2DC]">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <div className="bg-white border border-[#E5E2DC] rounded-2xl p-2.5 w-full max-w-md lg:max-w-none">
                <PortfolioImage
                  src={IMAGES.portrait}
                  alt="Portrait de Louise Bediou"
                  fallbackTitle="Louise Bediou"
                  className="w-full aspect-[3/4] object-cover object-top rounded-xl"
                  onZoom={() =>
                    onOpenLightbox({
                      src: IMAGES.portrait,
                      alt: 'Portrait de Louise Bediou',
                      caption: 'Louise Bediou',
                      subtitle: 'EFAP Paris · Marketing & Communication Internationale',
                    })
                  }
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-sm sm:text-base text-[#2C2B28] max-w-prose text-pretty leading-relaxed">
                {t.manifBody}
              </p>

              {/* 4 Key Figures */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {t.kpis.map((kpi) => (
                  <div
                    key={kpi.label}
                    className="bg-white border border-[#E5E2DC] rounded-2xl p-5 flex flex-col gap-1.5"
                  >
                    <p className="font-serif text-3xl sm:text-4xl font-medium text-[#8E5D6E] tabular-nums">
                      {kpi.value}
                    </p>
                    <p className="text-sm font-semibold text-[#141517] leading-snug">
                      {kpi.label}
                    </p>
                    <p className="text-xs text-[#5B5955] leading-relaxed">
                      {kpi.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BROWSE PORTFOLIO (3 Dedicated Internship Pages + Formation + Engagements + Recommandations) */}
      <section className="bg-[#F2F0EC] py-16">
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-10">
          <div>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#141517]">
              {t.browseTitle}
            </h2>
            <p className="text-sm sm:text-base text-[#5B5955] mt-1.5">
              {t.browseSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {t.chapters.map((chapter) => {
              const expLogos: Partial<
                Record<PageId, { src: string; alt: string; box: string }[]>
              > = {
                lacroix: [
                  {
                    src: '/assets/logos/lacroix.svg',
                    alt: 'Logo La Croix',
                    box: 'h-7 w-20 px-2 py-1',
                  },
                  {
                    src: '/assets/logos/bayard.svg',
                    alt: 'Logo Groupe Bayard',
                    box: 'h-6 w-20 px-2 py-1',
                  },
                ],
                windsupport: [
                  {
                    src: '/assets/logos/windsupport.png',
                    alt: 'Logo Wind Support NYC',
                    box: 'h-9 w-20 px-2 py-1.5',
                  },
                ],
                fms: [
                  {
                    src: '/assets/logos/fms.png',
                    alt: 'Logo Fondation pour la Mémoire de la Shoah',
                    box: 'h-9 w-9 p-1',
                  },
                ],
              };

              const chapterStripLogos: Partial<
                Record<PageId, { src: string; alt: string; box: string }[]>
              > = {
                formation: [
                  {
                    src: '/assets/logos/efap.svg',
                    alt: 'Logo EFAP',
                    box: 'h-8 w-12 px-1.5 py-1 bg-white',
                  },
                  {
                    src: '/assets/logos/saintetherese.png',
                    alt: 'Logo Institution Sainte Thérèse',
                    box: 'h-8 w-8 p-1 bg-white',
                  },
                  {
                    src: '/assets/logos/umh.png',
                    alt: 'Logo Universidad Miguel Hernández (UMH)',
                    box: 'h-8 w-8 p-1 bg-white',
                  },
                  {
                    src: '/assets/logos/iulm-favicon.png',
                    alt: 'Logo Università IULM',
                    box: 'h-8 w-8 p-1 bg-white',
                  },
                  {
                    src: '/assets/logos/columbia.svg',
                    alt: 'Logo Columbia University',
                    box: 'h-8 w-20 px-1.5 py-1 bg-white',
                  },
                ],
                engagements: [
                  {
                    src: '/assets/logos/chance.avif',
                    alt: 'Logo Chance',
                    box: 'h-8 w-14 px-1.5 py-1 bg-white',
                  },
                  {
                    src: '/assets/logos/edh.png',
                    alt: 'Logo ASAP / Groupe EDH',
                    box: 'h-8 w-12 px-1.5 py-1 bg-[#141517]',
                  },
                  {
                    src: '/assets/logos/escal.png',
                    alt: 'Logo Association ESCAL',
                    box: 'h-8 w-12 px-1 py-0.5 bg-white',
                  },
                  {
                    src: '/assets/logos/fdnu.png',
                    alt: 'Logo FDNU',
                    box: 'h-8 w-8 p-1 bg-[#141517]',
                  },
                  {
                    src: '/assets/logos/andmrf-medaille.jpg',
                    alt: 'Logo Association des Descendants des Médaillés de la Résistance',
                    box: 'h-8 w-8 p-0.5 bg-white',
                  },
                ],
              };

              const logos = expLogos[chapter.id];
              const stripLogos = chapterStripLogos[chapter.id];

              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => onNavigate(chapter.id)}
                  className="text-left h-full bg-white border border-[#E5E2DC] rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#8E5D6E] transition-colors duration-150 cursor-pointer"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-mono text-[11px] text-[#8E5D6E]">
                        {chapter.eyebrow}
                      </span>
                      {logos && (
                        <span className="flex flex-col gap-1 shrink-0 items-end">
                          {logos.map((logo) => (
                            <span
                              key={logo.src}
                              className={`${logo.box} rounded-lg border border-[#E5E2DC] bg-white flex items-center justify-center`}
                            >
                              <img
                                src={logo.src}
                                alt={logo.alt}
                                className="max-h-full max-w-full object-contain"
                              />
                            </span>
                          ))}
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-[#5B5955] leading-relaxed">
                      {chapter.body}
                    </p>
                    {stripLogos && (
                      <div className="flex flex-wrap items-center gap-1.5 pt-2">
                        {stripLogos.map((logo) => (
                          <span
                            key={logo.src}
                            className={`${logo.box} rounded-lg border border-[#E5E2DC] flex items-center justify-center shrink-0`}
                          >
                            <img
                              src={logo.src}
                              alt={logo.alt}
                              className="max-h-full max-w-full object-contain"
                            />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-xs font-medium text-[#8E5D6E]">
                    {t.seePage}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
