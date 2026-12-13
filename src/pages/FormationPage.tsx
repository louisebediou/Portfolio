import { ArrowLeft, Award } from 'lucide-react';
import { Language, PageId } from '../types';
import { NAV_LABELS } from '../data/portfolioData';

interface FormationPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function FormationPage({ lang, onNavigate }: FormationPageProps) {
  const t =
    lang === 'en'
      ? {
          ch: 'Education',
          title: 'Education, Certificates & Honors',
          sub: 'International academic path centered on EFAP Paris and its university exchanges.',
          efapTitle: 'EFAP School of Communication',
          efapSub:
            'Paris · 100% English track · 5th year: Strategic Communication & Marketing',
          efapCourses:
            'Marketing, Budget & KPIs, Events, Partnerships, Digital Marketing, Crisis Communication, Strategic Planning, Storytelling.',
          efapRole: 'Class representative (2nd to 5th year) & Student Union.',
          umhTitle:
            'Erasmus Exchange (EFAP 3rd year) — Universidad Miguel Hernández',
          umhLoc: 'Elche, Spain',
          umhDesc:
            '100% Spanish track · Database Management, Communication Theory, Social Anthropology, Crisis Communication.',
          iulmTitle:
            'Erasmus+ PAROLO Intensive Program (EFAP 2nd year) — Università IULM',
          iulmLoc: 'Milan, Italy · May 2024',
          iulmDesc:
            'Blended Intensive Program winner: developed a PR and communication strategy with Italian, British, and Dutch students for Italian brand Autentico.',
          lyceePrefix: 'French Baccalauréat · ',
          lyceeHonors: 'Highest Honors (Mention très bien)',
          lyceeSuffix: '. Majors: Mathematics, Economics, Geopolitics.',
          lfizTitle: 'LFIZ - Lycée Français International de Zurich',
          lfizLoc: 'Zurich (Switzerland)',
          lfizDesc:
            'Elementary and middle school · Multilingual (German / French / English) and intercultural course.',
          cert1Date: 'October 2026 · Columbia University',
          cert1Title: 'AI for Business',
          cert2Date: 'June 2025 · LVMH',
          cert2LinkLabel: 'Inside LVMH Certificate',
          cert2Suffix: ' | Creation & Branding, Retail & Customer Experience',
        }
      : {
          ch: 'Formation',
          title: 'Formation, Certificats & Distinctions',
          sub: 'Parcours académique international autour de l’EFAP Paris et ses échanges universitaires.',
          efapTitle: 'EFAP École de Communication',
          efapSub:
            'Paris · Parcours 100 % en anglais · 5ème année : Communication & Marketing Stratégique',
          efapCourses:
            'Marketing, Budget & KPIs, Événementiel, Partenariats, Marketing Digital, Communication de Crise, Planification Stratégique, Storytelling.',
          efapRole: 'Déléguée de promotion (2ème à 5ème année) & BDE.',
          umhTitle:
            'Échange Erasmus (EFAP 3ème année) — Universidad Miguel Hernández',
          umhLoc: 'Elche, Espagne',
          umhLinkLabel: 'Parcours 100 % en espagnol',
          umhDesc:
            ' · Gestion de bases de données, Théorie de la communication, Anthropologie sociale, Communication de crise.',
          iulmTitle:
            'Programme intensif Erasmus+ PAROLO (EFAP 2ème année) — Università IULM',
          iulmLoc: 'Milan, Italie · Mai 2024',
          iulmPrefix: 'Lauréate du « ',
          iulmLinkLabel: 'Blended Intensive Program',
          iulmDesc:
            ' » : élaboration avec des étudiants italiens, britanniques et néerlandais d’une stratégie RP et de communication pour la marque italienne Autentico.',
          lyceePrefix: 'Baccalauréat général · ',
          lyceeHonors: 'Mention très bien',
          lyceeSuffix: '. Spécialités : Mathématiques, Économie, Géopolitique.',
          lfizTitle: 'LFIZ - Lycée Français International de Zurich',
          lfizLoc: 'Zurich (Suisse)',
          lfizDesc:
            'École élémentaire et collège · Parcours multilingue (allemand / français / anglais) et interculturel.',
          cert1Date: 'Octobre 2026 · Columbia University',
          cert1Title: 'AI for Business (L’IA au service de l’entreprise)',
          cert2Date: 'Juin 2025 · LVMH',
          cert2LinkLabel: 'Certificat Inside LVMH',
          cert2Suffix: ' | Création & Image de marque, Retail & Expérience client',
        };

  const linkClass =
    'underline decoration-[#E5E2DC] underline-offset-4 hover:text-[#8E5D6E] hover:decoration-[#8E5D6E] transition-colors';

  const logoBoxClass =
    'w-14 h-11 rounded-xl border border-[#E5E2DC] bg-white px-1.5 py-1.5 flex items-center justify-center shrink-0';

  return (
    <div className="flex-1 bg-[#FAF9F6] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-10">
        <div>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E5D6E] hover:text-[#744757] transition-colors mb-5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{NAV_LABELS[lang].backToHome}</span>
          </button>

          <div className="border-b border-[#E5E2DC] pb-6">
            <span className="font-mono text-xs text-[#8E5D6E]">{t.ch}</span>
            <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141517] mt-1 text-balance">
              {t.title}
            </h1>
            <p className="text-sm sm:text-base text-[#5B5955] mt-2">{t.sub}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <article className="lg:col-span-8 h-full bg-white border border-[#E5E2DC] rounded-2xl p-6 flex flex-col gap-5">
            <header className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
              <div className="flex items-start gap-3.5 min-w-0">
                <div className={logoBoxClass}>
                  <img
                    src="/assets/logos/efap.svg"
                    alt="Logo EFAP"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h2 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
                    <a
                      href="https://www.efap.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {t.efapTitle}
                    </a>
                  </h2>
                  <p className="text-xs sm:text-sm text-[#5B5955] mt-1">
                    {t.efapSub}
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#8E5D6E] shrink-0 tabular-nums pt-0.5">
                2022 – 2027
              </span>
            </header>

            <p className="text-sm sm:text-base text-[#2C2B28] leading-relaxed">
              {t.efapCourses}
              <br />
              {t.efapRole}
            </p>

            <div className="flex flex-col gap-4 pt-1">
              <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-4 flex items-start gap-3.5">
                <div className={`${logoBoxClass} mt-0.5`}>
                  <img
                    src="/assets/logos/umh.png"
                    alt="Logo Universidad Miguel Hernández"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-serif text-base font-medium text-[#141517]">
                      <a
                        href="https://www.umh.es/contenido/Estudios/:tit_g_140_R1/datos_es.html"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {t.umhTitle}
                      </a>
                    </h3>
                    <span className="font-mono text-xs text-[#8E5D6E] shrink-0">
                      {t.umhLoc}
                    </span>
                  </div>
                  <p className="text-sm text-[#5B5955] leading-relaxed">
                    {lang === 'en' ? (
                      <>
                        <a
                          href="https://www.umh.es/contenido/Estudios/:tit_g_140_R1/datos_es.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          100% Spanish track
                        </a>
                        {' · Database Management, Communication Theory, Social Anthropology, Crisis Communication.'}
                      </>
                    ) : (
                      <>
                        <a
                          href="https://www.umh.es/contenido/Estudios/:tit_g_140_R1/datos_es.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {t.umhLinkLabel}
                        </a>
                        {t.umhDesc}
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="bg-[#FAF9F6] border border-[#E5E2DC] rounded-xl p-4 flex items-start gap-3.5">
                <div className={`${logoBoxClass} mt-0.5`}>
                  <img
                    src="/assets/logos/iulm-favicon.png"
                    alt="Logo Università IULM"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-4">
                    <h3 className="font-serif text-base font-medium text-[#141517]">
                      <a
                        href="https://www.iulm.it/en/news-ed-eventi/news/bip-parolo-2024"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {t.iulmTitle}
                      </a>
                    </h3>
                    <span className="font-mono text-xs text-[#8E5D6E] shrink-0">
                      {t.iulmLoc}
                    </span>
                  </div>
                  <p className="text-sm text-[#5B5955] leading-relaxed">
                    {lang === 'en' ? (
                      <>
                        <a
                          href="https://www.iulm.it/en/news-ed-eventi/news/bip-parolo-2024"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          Blended Intensive Program
                        </a>
                        {' winner: developed a PR and communication strategy with Italian, British, and Dutch students for Italian brand Autentico.'}
                      </>
                    ) : (
                      <>
                        {t.iulmPrefix}
                        <a
                          href="https://www.iulm.it/en/news-ed-eventi/news/bip-parolo-2024"
                          target="_blank"
                          rel="noopener noreferrer"
                          className={linkClass}
                        >
                          {t.iulmLinkLabel}
                        </a>
                        {t.iulmDesc}
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </article>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <article className="flex-1 bg-white border border-[#E5E2DC] rounded-2xl p-6 flex flex-col gap-3">
              <header className="flex items-start justify-between gap-3 border-b border-[#E5E2DC] pb-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-12 h-11 rounded-xl border border-[#E5E2DC] bg-white p-1 flex items-center justify-center shrink-0">
                    <img
                      src="/assets/logos/saintetherese.png"
                      alt="Logo Lycée Sainte Thérèse"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
                      <a
                        href="https://saintethereserambouillet.fr/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        Lycée Sainte Thérèse
                      </a>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5B5955] mt-1">
                      Rambouillet, France
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#8E5D6E] shrink-0 tabular-nums pt-0.5">
                  2016 – 2022
                </span>
              </header>
              <p className="text-sm sm:text-base text-[#2C2B28] leading-relaxed">
                {t.lyceePrefix}
                <strong className="font-semibold text-[#141517]">
                  {t.lyceeHonors}
                </strong>
                {t.lyceeSuffix}
              </p>
            </article>

            <article className="flex-1 bg-white border border-[#E5E2DC] rounded-2xl p-6 flex flex-col gap-3">
              <header className="flex items-start justify-between gap-3 border-b border-[#E5E2DC] pb-4">
                <div className="flex items-start gap-3 min-w-0">
                  <div className="w-12 h-11 rounded-xl border border-[#E5E2DC] bg-white p-1.5 flex items-center justify-center shrink-0">
                    <img
                      src="/assets/logos/lfiz.webp"
                      alt="Logo LFIZ"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
                      <a
                        href="https://lfiz.ch/en/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {t.lfizTitle}
                      </a>
                    </h2>
                    <p className="text-xs sm:text-sm text-[#5B5955] mt-1">
                      {t.lfizLoc}
                    </p>
                  </div>
                </div>
                <span className="font-mono text-xs text-[#8E5D6E] shrink-0 tabular-nums pt-0.5">
                  2012 – 2016
                </span>
              </header>
              <p className="text-sm sm:text-base text-[#2C2B28] leading-relaxed">
                {t.lfizDesc}
              </p>
            </article>
          </div>
        </div>

        {/* Certificats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="bg-[#F2F0EC] border border-[#E5E2DC] rounded-2xl p-6 flex items-start gap-4">
            <div className="h-11 w-28 sm:w-32 rounded-xl border border-[#E5E2DC] bg-white px-2.5 py-1.5 flex items-center justify-center shrink-0 mt-0.5">
              <img
                src="/assets/logos/columbia.svg"
                alt="Logo Columbia University"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div>
              <p className="font-mono text-xs text-[#8E5D6E] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.cert1Date}</span>
              </p>
              <h2 className="font-serif text-lg font-medium tracking-tight text-[#141517] mt-1">
                <a
                  href="https://plus.columbia.edu/content/ai-business"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {t.cert1Title}
                </a>
              </h2>
            </div>
          </div>

          <div className="bg-[#F2F0EC] border border-[#E5E2DC] rounded-2xl p-6 flex items-start gap-4">
            <div className={`${logoBoxClass} mt-0.5`}>
              <img
                src="/assets/logos/lvmh-black.png"
                alt="Logo LVMH"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div>
              <p className="font-mono text-xs text-[#8E5D6E] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t.cert2Date}</span>
              </p>
              <h2 className="font-serif text-lg font-medium tracking-tight text-[#141517] mt-1">
                <a
                  href="https://www.insidelvmh.com/certificate"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {t.cert2LinkLabel}
                </a>
                {t.cert2Suffix}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
