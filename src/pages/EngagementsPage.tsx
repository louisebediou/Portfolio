import { ArrowLeft } from 'lucide-react';
import { Language, LightboxMedia, PageId } from '../types';
import { IMAGES, NAV_LABELS } from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';

interface EngagementsPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (media: LightboxMedia) => void;
}

export function EngagementsPage({
  lang,
  onNavigate,
  onOpenLightbox,
}: EngagementsPageProps) {
  const t =
    lang === 'en'
      ? {
          ch: 'Community Engagements',
          title: 'Community Engagements & Leadership',
          sub: 'European, community, and student leadership initiatives.',
          e1TitlePrefix: 'EMEA Ambassador · NewFutures Project — ',
          e1Org: 'Chance',
          e1Desc:
            'Selected to represent the program backed by Google.org and INCO (100,000 students, 24 countries): strategic networking, community outreach, and EMEA partnerships.',
          fdnuEyebrow: '2023 · FDNU · International Relations',
          fdnuTitlePrefix: 'Communications Officer — ',
          fdnuOrg: 'FDNU',
          fdnuDesc:
            'Managed social media communications for the Federation for Diplomacy and the United Nations to make international relations accessible to young people.',
          asapOrg: 'ASAP (BDE)',
          asapSubtitle: 'Student Union of the EDH School Group',
          asapRoles: [
            {
              title: 'Vice-President',
              period: '2022 – 2024',
              desc: 'Organized events for students across four schools, oversaw association members and budgets, and developed partnerships to energize student life.',
            },
            {
              title: 'Head of Partnerships',
              period: 'Dec. 2023 – Apr. 2024',
              desc: 'Led the partnerships team. Negotiated corporate partnerships from prospecting to contract signing to provide student perks and fund the association.',
            },
            {
              title: 'Secretary',
              period: 'Apr. 2023 – Jan. 2024',
              desc: 'Drafted meeting minutes and official records ensuring executive board coordination. Acted as direct liaison between the student team and school leadership.',
            },
            {
              title: 'Events Coordinator',
              period: 'November 2022 – Jan. 2024',
              desc: 'Designed and organized student events (masterclasses, internship speed-dating, afterworks, boat parties…) and managed event budgets.',
            },
          ],
          escalEyebrow: '2025 · ESCAL · International Solidarity',
          escalTitlePrefix: 'Member of ',
          escalOrg: 'ESCAL Association',
          escalDesc:
            'Solidarity trip in Morocco, socio-educational workshops, and intercultural teamwork supporting local community development.',
          resEyebrow: 'Since 2021 · Remembrance',
          resTitlePrefix: 'Member of the ',
          resOrg: 'Association of Descendants of Resistance Medalists',
          resDesc:
            'Civic engagement and participation in historical transmission and remembrance initiatives.',
        }
      : {
          ch: 'Engagements associatifs',
          title: 'Engagements associatifs & Leadership',
          sub: 'Initiatives européennes, associatives et étudiantes.',
          e1TitlePrefix: 'Ambassadrice EMEA · Projet NewFutures — ',
          e1Org: 'Chance',
          e1Desc:
            'Sélectionnée pour représenter le programme soutenu par Google.org et INCO (100 000 étudiants, 24 pays) : réseautage stratégique, sensibilisation communautaire et partenariats EMEA.',
          fdnuEyebrow: '2023 · FDNU · Relations Internationales',
          fdnuTitlePrefix: 'Chargée de communication — ',
          fdnuOrg: 'FDNU',
          fdnuDesc:
            'Communication sur les réseaux sociaux de la Fédération pour la Diplomatie et les Nations Unies afin de rendre la diplomatie et les relations internationales accessibles aux jeunes.',
          asapOrg: 'ASAP (BDE)',
          asapSubtitle: "Bureau des étudiants du groupe d'écoles EDH",
          asapRoles: [
            {
              title: 'Vice-présidente',
              period: '2022 – 2024',
              desc: "Organisation d'événements pour les étudiants de quatre écoles, supervision des membres et des budgets de l'association, et développement de partenariats pour dynamiser la vie étudiante.",
            },
            {
              title: 'Responsable du pôle partenariats',
              period: 'Déc. 2023 – Avr. 2024',
              desc: "Direction de l'équipe partenariats. Négociation de partenariats avec les entreprises, de la prospection à la signature des accords, pour offrir des avantages aux étudiants et financer l'association.",
            },
            {
              title: 'Secrétaire',
              period: 'Avr. 2023 – Jan. 2024',
              desc: "Rédaction des comptes rendus de réunions et des procès-verbaux assurant la coordination du bureau. Lien direct entre l'équipe étudiante et la direction de l'école.",
            },
            {
              title: 'Coordinatrice événementielle',
              period: 'Novembre 2022 – Jan. 2024',
              desc: "Conception et organisation d'événements étudiants (masterclasses, speed-datings stages, afterworks, soirées bateau…) et gestion des budgets.",
            },
          ],
          escalEyebrow: '2025 · ESCAL · Solidarité Internationale',
          escalTitlePrefix: 'Membre de l’',
          escalOrg: 'association ESCAL',
          escalDesc:
            'Espace d’Échanges et d’Actions Solidaires : séjour solidaire au Maroc, animations socio-éducatives et travail interculturel en équipe pour le développement local.',
          resEyebrow: 'Depuis 2021 · Devoir de Mémoire',
          resTitlePrefix: 'Membre de l’',
          resOrg: 'Association des Descendants des Médaillés de la Résistance',
          resDesc:
            'Engagement citoyen et participation aux initiatives de transmission historique et de devoir de mémoire.',
        };

  const linkClass =
    'underline decoration-[#E5E2DC] underline-offset-4 hover:text-[#8E5D6E] hover:decoration-[#8E5D6E] transition-colors';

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          <article className="h-full bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden flex flex-col">
            <PortfolioImage
              src={IMAGES.chanceCollective}
              alt="100,000 students, 24 countries, One mission — Chance Collective backed by Google.org"
              fallbackTitle="Chance Collective · Google.org"
              className="w-full h-72 sm:h-80 object-cover object-top border-b border-[#E5E2DC]"
              onZoom={() =>
                onOpenLightbox({
                  src: IMAGES.chanceCollective,
                  alt: '100,000 students, 24 countries, One mission — Chance Collective backed by Google.org',
                  caption: `${t.e1TitlePrefix}${t.e1Org}`,
                  subtitle: '2026 · Chance Collective · Google.org',
                })
              }
            />
            <div className="p-6 flex flex-col gap-3 flex-1">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2 min-w-0">
                  <span className="font-mono text-xs text-[#8E5D6E]">
                    2026 ·{' '}
                    <a
                      href="https://www.chance.co/en/ambassador/chance-collective"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      Chance Collective
                    </a>{' '}
                    · Google.org
                  </span>
                  <h2 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
                    {t.e1TitlePrefix}
                    <a
                      href="https://www.chance.co/en/ambassador/chance-collective"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {t.e1Org}
                    </a>
                  </h2>
                </div>
                <div className="w-20 h-11 rounded-xl border border-[#E5E2DC] bg-white px-2.5 py-2 flex items-center justify-center shrink-0">
                  <img
                    src="/assets/logos/chance.avif"
                    alt="Logo Chance"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
              <p className="text-sm text-[#2C2B28] leading-relaxed">
                {t.e1Desc}
              </p>
            </div>
          </article>

          <article className="h-full bg-white border border-[#E5E2DC] rounded-2xl overflow-hidden flex flex-col">
            <PortfolioImage
              src={IMAGES.fdnuLogo}
              alt="Logo de la Fédération pour la Diplomatie et les Nations Unies (FDNU)"
              fallbackTitle="FDNU · Relations Internationales"
              className="w-full h-80 sm:h-[26rem] object-contain bg-white p-6 border-b border-[#E5E2DC]"
              onZoom={() =>
                onOpenLightbox({
                  src: IMAGES.fdnuLogo,
                  alt: 'Logo de la Fédération pour la Diplomatie et les Nations Unies (FDNU)',
                  caption: `${t.fdnuTitlePrefix}${t.fdnuOrg}`,
                  subtitle: t.fdnuEyebrow,
                })
              }
            />
            <div className="p-6 flex flex-col gap-3 flex-1">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2 min-w-0">
                  <span className="font-mono text-xs text-[#8E5D6E]">
                    {t.fdnuEyebrow}
                  </span>
                  <h2 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
                    {t.fdnuTitlePrefix}
                    <a
                      href="https://fdnu.fr/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {t.fdnuOrg}
                    </a>
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-xl border border-[#E5E2DC] bg-[#141517] p-1 flex items-center justify-center shrink-0">
                  <img
                    src="/assets/logos/fdnu.png"
                    alt="Logo FDNU"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </div>
              <p className="text-sm text-[#2C2B28] leading-relaxed">
                {t.fdnuDesc}
              </p>
            </div>
          </article>
        </div>

        {/* ASAP (BDE) */}
        <article className="bg-white border border-[#E5E2DC] rounded-2xl p-6 md:p-8 flex flex-col gap-6">
          <header className="flex items-start justify-between gap-4 border-b border-[#E5E2DC] pb-4">
            <div className="flex flex-col gap-1 min-w-0">
              <span className="font-mono text-xs text-[#8E5D6E] tabular-nums">
                2022 – 2024
              </span>
              <h2 className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#141517]">
                <a
                  href="https://www.linkedin.com/company/asapedh"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {t.asapOrg}
                </a>{' '}
                · {t.asapSubtitle}
              </h2>
            </div>
            <div className="w-16 h-11 rounded-xl border border-[#E5E2DC] bg-[#141517] px-2.5 py-2 flex items-center justify-center shrink-0">
              <img
                src="/assets/logos/edh.png"
                alt="Logo Groupe EDH"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.asapRoles.map((role) => (
              <div
                key={role.title}
                className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-5 flex flex-col gap-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-serif text-lg font-medium text-[#141517]">
                    {role.title}
                  </h3>
                  <span className="font-mono text-xs text-[#8E5D6E] tabular-nums">
                    · {role.period}
                  </span>
                </div>
                <p className="text-sm text-[#2C2B28] leading-relaxed">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </article>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <article className="h-full bg-white border border-[#E5E2DC] rounded-2xl p-6 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2 min-w-0">
                <span className="font-mono text-xs text-[#8E5D6E]">
                  {t.escalEyebrow}
                </span>
                <h2 className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                  {t.escalTitlePrefix}
                  <a
                    href="https://www.ouest-france.fr/bretagne/arradon-56610/des-occasions-de-vivre-ensemble-entre-maroc-et-arradon-lassociation-escal-developpe-ses-actions-8cdbeaea-3346-11f1-b090-b59f289742db"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {t.escalOrg}
                  </a>
                </h2>
              </div>
              <div className="w-16 h-11 rounded-xl border border-[#E5E2DC] bg-white px-1.5 py-1 flex items-center justify-center shrink-0">
                <img
                  src="/assets/logos/escal.png"
                  alt="Logo Association ESCAL"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <p className="text-sm text-[#2C2B28] leading-relaxed">
              {t.escalDesc}
            </p>
          </article>

          <article className="h-full bg-white border border-[#E5E2DC] rounded-2xl p-6 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-2 min-w-0">
                <span className="font-mono text-xs text-[#8E5D6E]">
                  {t.resEyebrow}
                </span>
                <h2 className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                  {t.resTitlePrefix}
                  <a
                    href="https://annuaire-entreprises.data.gouv.fr/entreprise/association-nationale-des-descendants-des-medailles-de-la-resistance-francaise-a-n-d-m-r-f-888369188"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {t.resOrg}
                  </a>
                </h2>
              </div>
              <div className="w-11 h-11 rounded-xl border border-[#E5E2DC] bg-white p-1 flex items-center justify-center shrink-0">
                <img
                  src="/assets/logos/andmrf-medaille.jpg"
                  alt="Médaille de la Résistance française"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            </div>
            <p className="text-sm text-[#2C2B28] leading-relaxed">
              {t.resDesc}
            </p>
          </article>
        </div>
      </div>
    </div>
  );
}
