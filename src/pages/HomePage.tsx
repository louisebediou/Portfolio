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
      {/* HERO SECTION (16:9 Desktop Video, 9:16 Mobile Video) */}
      <section className="relative w-full bg-[#F2F0EC] overflow-hidden border-b border-[#E5E2DC]">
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
          className="hidden md:block w-full aspect-video object-cover"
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
          className="block md:hidden w-full aspect-[9/16] object-cover"
        />

        {/* Bottom Editorial Overlay (below video on mobile so 9:16 title stays unobstructed, docked bottom on desktop) */}
        <div className="relative md:absolute md:inset-x-0 md:bottom-0 bg-[#FAF9F6]/92 backdrop-blur-sm border-t border-[#E5E2DC]">
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-6 md:py-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="flex flex-col gap-2 max-w-2xl">
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#141517] text-balance">
                {t.heroTitle}
              </h1>
              <p className="text-base sm:text-lg text-[#5B5955] max-w-prose text-pretty leading-relaxed">
                {t.heroSub}
              </p>
            </div>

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
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-3.5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center">
          {t.strip.map((item, idx) => (
            <div key={item} className="inline-flex items-center gap-6">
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
              <div className="flex flex-col gap-2">
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141517] text-balance">
                  {t.manifTitle}
                </h2>
                <p className="font-serif italic text-xl sm:text-2xl text-[#8E5D6E]">
                  {t.manifSub}
                </p>
              </div>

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
            {t.chapters.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigate(chapter.id)}
                className="text-left h-full bg-white border border-[#E5E2DC] rounded-2xl p-6 flex flex-col justify-between gap-4 hover:border-[#8E5D6E] transition-colors duration-150 cursor-pointer"
              >
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[11px] text-[#8E5D6E]">
                    {chapter.eyebrow}
                  </span>
                  <h3 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-[#5B5955] leading-relaxed">
                    {chapter.body}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#8E5D6E]">
                  {t.seePage}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
