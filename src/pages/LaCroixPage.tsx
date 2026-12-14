import { ArrowRight } from 'lucide-react';
import { Language, LightboxMedia, PageId } from '../types';
import { IMAGES } from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';
import { InternshipSwitcher } from '../components/InternshipSwitcher';

interface LaCroixPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (media: LightboxMedia) => void;
}

export function LaCroixPage({
  lang,
  onNavigate,
  onOpenLightbox,
}: LaCroixPageProps) {
  const t =
    lang === 'en'
      ? {
          kicker: 'Paris · January – June 2026 · 6-month internship',
          titlePrefix: 'Marketing Assistant — ',
          companyName: 'La Croix',
          titleSuffix: ' / Bayard Group',
          subtitle: 'Customer marketing, CRM, and e-commerce',
          companyTitle: 'The Company',
          companyParagraphs: [
            'Bayard is a mission-driven media group providing access to quality journalism and content across newspapers, magazines, apps, books, and websites, focusing on education, spirituality, ecology, and personal growth. La Croix, its daily newspaper, and La Croix L’Hebdo, its weekly magazine, build a subscriber portfolio grown by Customer Marketing through acquisition and retention across print and digital.',
            'I spent six months within the Customer Marketing Department, immersing myself in a brand-new industry for me: press publishing and subscription marketing.',
          ],
          missionsTitle: 'My Responsibilities',
          missions: [
            {
              title: 'Marketing Campaigns & CRM',
              body: 'Designed and deployed 360° acquisition, conversion, and retention campaigns. Created, scheduled, and sent email campaigns via Adobe Campaign to databases of over 170,000 recipients. Segmented audiences (prospects, active subscribers, former subscribers) and tailored each campaign to the target profile and objective, while contributing to retention and anti-churn initiatives.',
              media: [
                {
                  src: IMAGES.laCroixBundle,
                  alt: "Bi-monthly 360° campaigns — La Croix L'Hebdo + Notre Temps Jeux bundle",
                  caption: "360° Bundle · La Croix L'Hebdo + Notre Temps Jeux",
                  imgClass: 'w-full h-auto rounded-lg',
                },
              ],
            },
            {
              title: 'Data & Marketing Analytics',
              body: 'Tracked campaign performance and identified optimization levers. Ran A/B tests on offers, pricing, messaging, and hooks, compared results across audience segments, and conducted competitive benchmarks. Used Tableau to read and analyze performance dashboards.',
              media: [
                {
                  src: IMAGES.laCroixKpis,
                  alt: 'La Croix email open rate KPIs',
                  caption: 'Email Open Rate KPIs',
                  imgClass: 'w-full h-auto rounded-lg',
                },
              ],
            },
            {
              title: 'Web Marketing & Digital Acquisition',
              body: 'Implemented and monitored banners, pop-ins, and conversion funnels across group websites. Built and optimized landing pages and worked on paywalls with Poool to boost visitor conversion. Configured redirect URLs and tracked links (Bitly).',
              media: [
                {
                  src: IMAGES.laCroixLanding,
                  alt: 'Optimized La Croix subscription landing page',
                  caption: 'Subscription Landing Page',
                  imgClass: 'w-full h-64 sm:h-72 object-cover object-top rounded-lg',
                },
              ],
            },
            {
              title: 'Creative Production & Quality Control',
              body: 'Designed multi-channel assets (email, print, web, social media). Drafted over 60 creative briefs for graphic designers, managed creative iterations, and ensured alignment with campaign goals. Handled final proofing (BAT), checking copy, commercial terms, and links prior to publication or print.',
              media: [
                {
                  src: IMAGES.laCroixBriefs,
                  alt: 'Tracking 60+ design briefs on GitLab',
                  caption: '60+ Design Briefs',
                  imgClass: 'w-full h-64 sm:h-72 object-cover object-top rounded-lg',
                },
              ],
            },
            {
              title: 'E-Commerce & Online Store',
              body: 'Contribution to operational management of the online store (Sylius). Drafting of sales pitches, creation and updating of product pages, and management of offer redirect links ahead of and following commercial operations.',
              fullWidth: true,
              media: [
                {
                  src: IMAGES.laCroixPrimo,
                  alt: 'La Croix Primo digital offer visual',
                  caption: 'Digital offer « primo »',
                  imgClass: 'w-full h-auto rounded-lg',
                },
                {
                  src: IMAGES.laCroixEssentiel,
                  alt: 'La Croix Essentielle digital offer visual',
                  caption: 'Digital offer « essentielle »',
                  imgClass: 'w-full h-auto rounded-lg',
                },
              ],
            },
            {
              title: 'Sales Coordination & Project Management',
              body: 'Organized and led monthly meetings with sales and customer experience teams, presenting the editorial calendar, upcoming campaigns, and sales enablement kits. Gathered field feedback to refine campaigns and coordinated end-to-end delivery across designers, sales, customer experience, and tech teams.',
              fullWidth: true,
              media: [
                {
                  src: IMAGES.laCroixProg,
                  alt: "La Croix L'Hebdo — February 2026 Editorial Programming Presentation",
                  caption: "La Croix L'Hebdo · February 2026 Editorial Programming",
                  imgClass: 'w-full h-auto rounded-lg',
                },
              ],
            },
          ],
          toolsTitle: 'Tools Used',
          tools:
            'Adobe Campaign, Mailrose (email & CRM) · Qualifio (digital activations) · Poool (paywall & conversion) · Marfeel, Tableau (analytics & data) · Sylius (e-commerce) · CUE (editorial CMS) · Bitly (tracked links) · GitLab (digital project tracking) · Microsoft Excel, PowerPoint, Teams, Word',
          takeawayTitle: 'Key Takeaways',
          takeawayParagraphs: [
            'This internship introduced me to subscription marketing, where every decision is measurable: a message, price, or headline is tested and then refined based on live results.',
            'I also learned how to align teams with very different workflows: marketing, sales, and designers. After two internships in small organizations, it was an invaluable immersion into a major press group and its processes.',
          ],
          quotePrefix:
            '“From the very first days of her 6-month internship, Louise grasped and took ownership of her responsibilities with great autonomy, in a sector that was brand new to her. [...] She very quickly became a full-fledged member of our marketing team, someone we could truly rely on. [...] ',
          quoteBold:
            'we would gladly have kept her alongside us as a product manager—I wholeheartedly recommend this standout talent!”',
          quoteAuthor: 'Solenn Bersauter',
          quoteRole: 'E-commerce / Marketing & Communication Manager, Bayard',
          nextLabel: 'Next internship · Wind Support NYC (2024)',
        }
      : {
          kicker: 'Paris · Janvier – Juin 2026 · Stage de 6 mois',
          titlePrefix: 'Assistante marketing — ',
          companyName: 'La Croix',
          titleSuffix: ' / Groupe Bayard',
          subtitle: 'Marketing client, CRM et e-commerce',
          companyTitle: "L'entreprise",
          companyParagraphs: [
            "Bayard est un groupe de médias, entreprise à mission, qui donne accès à une information de qualité à travers des journaux, magazines, applications, livres et sites. Ses thèmes de prédilection sont l'éducation, la spiritualité, l'écologie et le développement de soi. La Croix, son quotidien d'information, et La Croix L'Hebdo, magazine, développent un portefeuille d'abonnés que le marketing client fait grandir par des actions de prospection et de fidélisation, en print comme en digital.",
            "J'y ai passé six mois au sein de la Direction Marketing Client, dans un secteur nouveau pour moi : la presse et le marketing d'abonnement.",
          ],
          missionsTitle: 'Mes missions',
          missions: [
            {
              title: 'Campagnes marketing et CRM',
              body: "Conception et déploiement de campagnes 360° d'acquisition, de conversion et de fidélisation. J'ai créé, programmé et envoyé des emailings sur Adobe Campaign, auprès de bases de plus de 170 000 destinataires. Je segmentais les audiences (prospects, abonnés, anciens abonnés) et j'adaptais chaque campagne au profil visé et à l'objectif. J'ai aussi participé à des actions de fidélisation et de lutte contre le churn.",
              media: [
                {
                  src: IMAGES.laCroixBundle,
                  alt: "Campagnes 360° bi-mensuelles — Offre bundle La Croix L'Hebdo + Notre Temps Jeux",
                  caption: "Bundle La Croix L'Hebdo + Notre Temps Jeux",
                  imgClass: 'w-full h-auto rounded-lg',
                },
              ],
            },
            {
              title: 'Data et analyse marketing',
              body: "Suivi des performances de chaque campagne et identification de leviers d'optimisation. J'ai mené des A/B tests sur les offres, les prix, les messages et les accroches, comparé les résultats entre audiences, et réalisé des benchmarks concurrentiels. J'ai utilisé Tableau pour lire et analyser les tableaux de bord.",
              media: [
                {
                  src: IMAGES.laCroixKpis,
                  alt: "Performances et taux d'ouverture emailing La Croix",
                  caption: 'KPIs Ouverture Emailing',
                  imgClass: 'w-full h-auto rounded-lg',
                },
              ],
            },
            {
              title: 'Webmarketing et acquisition digitale',
              body: "Mise en place et suivi de bannières, de pop-ins et de dispositifs de conversion sur les sites du groupe. J'ai créé et optimisé des landing pages et travaillé sur les paywalls avec Poool pour améliorer la conversion des visiteurs. Je paramétrais aussi les liens de redirection et les liens trackés (Bitly).",
              media: [
                {
                  src: IMAGES.laCroixLanding,
                  alt: "Landing page d'abonnement La Croix optimisée",
                  caption: 'Landing Page Abonnement',
                  imgClass: 'w-full h-64 sm:h-72 object-cover object-top rounded-lg',
                },
              ],
            },
            {
              title: 'Création et production des supports',
              body: "Conception de dispositifs multicanaux (emailing, print, web, réseaux sociaux). J'ai rédigé plus de 60 briefs à destination des graphistes, suivi les allers-retours créatifs et vérifié la conformité des créations avec les objectifs de campagne. J'ai réalisé les BAT et contrôlé textes, informations commerciales et liens avant toute diffusion ou impression, jusqu'à la validation finale.",
              media: [
                {
                  src: IMAGES.laCroixBriefs,
                  alt: 'Suivi des 60+ briefs graphistes sur GitLab',
                  caption: '60+ briefs graphiste',
                  imgClass: 'w-full h-64 sm:h-72 object-cover object-top rounded-lg',
                },
              ],
            },
            {
              title: 'E-commerce et boutique en ligne',
              body: "Participation à la gestion opérationnelle de la boutique (Sylius). Rédaction d'argumentaires de vente, création et mise à jour de fiches produits, et gestion des liens de redirection associés aux offres, en préparation et en suivi des opérations commerciales.",
              fullWidth: true,
              media: [
                {
                  src: IMAGES.laCroixPrimo,
                  alt: 'Visuel Offre numérique Primo La Croix',
                  caption: 'Offre numérique « primo »',
                  imgClass: 'w-full h-auto rounded-lg',
                },
                {
                  src: IMAGES.laCroixEssentiel,
                  alt: 'Visuel Offre numérique Essentielle La Croix',
                  caption: 'Offre numérique « essentielle »',
                  imgClass: 'w-full h-auto rounded-lg',
                },
              ],
            },
            {
              title: 'Coordination commerciale et gestion de projet',
              body: "J'ai organisé et animé les réunions mensuelles avec les équipes commerciales et expérience client. J'y présentais le programme éditorial, les campagnes à venir et les supports de vente. Je recueillais les retours du terrain pour les intégrer aux dispositifs, et je préparais des supports pour faciliter l'appropriation des campagnes. Je suivais chaque campagne de la conception à la diffusion, en coordonnant graphistes, commerciaux, expérience client et équipes digitales.",
              fullWidth: true,
              media: [
                {
                  src: IMAGES.laCroixProg,
                  alt: "La Croix L'Hebdo — Présentation Programmation Février 2026",
                  caption: "La Croix L'Hebdo · Programmation Février 2026",
                  imgClass: 'w-full h-auto rounded-lg',
                },
              ],
            },
          ],
          toolsTitle: 'Outils utilisés',
          tools:
            'Adobe Campaign, Mailrose (emailing et CRM) · Qualifio (dispositifs digitaux) · Poool (paywall et conversion) · Marfeel, Tableau (analyse et data) · Sylius (e-commerce) · CUE (environnement éditorial) · Bitly (liens trackés) · GitLab (suivi des projets digitaux) · Microsoft Excel, PowerPoint, Teams, Word',
          takeawayTitle: "Ce que j'en retiens",
          takeawayParagraphs: [
            "Ce stage m'a fait entrer dans le marketing d'abonnement, où chaque décision se mesure : un message, un prix ou une accroche se teste, puis se corrige à partir des résultats.",
            "J'y ai aussi appris à faire travailler ensemble des équipes aux logiques différentes, du marketing aux commerciaux et aux graphistes. Après deux stages dans des petites structures, c'était la découverte d'un grand groupe de presse et de ses process.",
          ],
          quotePrefix:
            "« Dès les premiers jours de son stage de 6 mois, Louise a cerné et pris en main ses missions avec beaucoup d'autonomie, dans un secteur nouveau pour elle. [...] Elle est devenue très rapidement une membre à part entière de notre équipe marketing, sur qui nous pouvions compter. [...] ",
          quoteBold:
            "nous l'aurions bien gardée à nos côtés comme cheffe de produit, je vous recommande vivement ce profil pépite ! »",
          quoteAuthor: 'Solenn Bersauter',
          quoteRole: 'E-commerce / Marketing & Communication Manager, Bayard',
          nextLabel: 'Stage suivant · Wind Support NYC (2024)',
        };

  return (
    <div className="flex-1 bg-[#FAF9F6] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-10">
        <InternshipSwitcher
          activePage="lacroix"
          lang={lang}
          onNavigate={onNavigate}
        />

        {/* Hero Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-[#E5E2DC] pb-8">
          <div className="flex flex-col gap-4 min-w-0">
            <span className="font-mono text-xs text-[#8E5D6E] tracking-wide">
              {t.kicker}
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#141517] text-balance">
              {t.titlePrefix}
              <a
                href="https://www.la-croix.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#E5E2DC] underline-offset-4 hover:text-[#8E5D6E] hover:decoration-[#8E5D6E] transition-colors"
              >
                {t.companyName}
              </a>
              {t.titleSuffix}
            </h1>
            <p className="font-serif italic text-xl text-[#5B5955]">
              {t.subtitle}
            </p>
          </div>
          <div className="flex flex-col gap-2 shrink-0 self-start sm:self-center">
            <div className="h-12 w-32 rounded-xl border border-[#E5E2DC] bg-white px-3 py-2 flex items-center justify-center">
              <img
                src="/assets/logos/lacroix.svg"
                alt="Logo La Croix"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="h-10 w-32 rounded-xl border border-[#E5E2DC] bg-white px-3 py-2 flex items-center justify-center">
              <img
                src="/assets/logos/bayard.svg"
                alt="Logo Groupe Bayard"
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>
        </header>

        {/* L'entreprise */}
        <section className="rounded-2xl border border-[#E5E2DC] bg-white p-6 md:p-8 space-y-4">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141517]">
            {t.companyTitle}
          </h2>
          {t.companyParagraphs.map((p) => (
            <p key={p} className="text-sm sm:text-base leading-relaxed text-[#2C2B28]">
              {p}
            </p>
          ))}
        </section>

        {/* Mes missions + documents liés */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141517]">
            {t.missionsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
            {t.missions.map((m, idx) => (
              <article
                key={m.title}
                className={`rounded-2xl border border-[#E5E2DC] bg-white p-6 flex flex-col justify-between gap-4 ${
                  m.fullWidth ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex flex-col gap-2.5">
                  <span className="font-mono text-xs text-[#8E5D6E] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                    {m.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#2C2B28]">
                    {m.body}
                  </p>
                </div>

                {m.media && m.media.length > 0 && (
                  <div
                    className={`grid gap-4 pt-1 ${
                      m.media.length > 1
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : m.fullWidth
                          ? 'grid-cols-1 max-w-2xl'
                          : 'grid-cols-1'
                    }`}
                  >
                    {m.media.map((item) => (
                      <div
                        key={item.caption}
                        className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-2.5 flex flex-col gap-2"
                      >
                        <PortfolioImage
                          src={item.src}
                          alt={item.alt}
                          fallbackTitle={item.caption}
                          className={item.imgClass}
                          onZoom={() =>
                            onOpenLightbox({
                              src: item.src,
                              alt: item.alt,
                              caption: item.caption,
                              subtitle: 'La Croix · Groupe Bayard (2026)',
                            })
                          }
                        />
                        <span className="text-xs font-medium text-[#2C2B28] px-1">
                          {item.caption}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Outils utilisés */}
        <section className="rounded-2xl border border-[#E5E2DC] bg-[#F2F0EC] p-6 md:p-8 space-y-2">
          <h2 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
            {t.toolsTitle}
          </h2>
          <p className="text-sm leading-relaxed text-[#2C2B28]">{t.tools}</p>
        </section>

        {/* Ce que j'en retiens + Quote */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl border border-[#E5E2DC] bg-white p-6 md:p-8 space-y-4">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141517]">
              {t.takeawayTitle}
            </h2>
            {t.takeawayParagraphs.map((p) => (
              <p key={p} className="text-sm sm:text-base leading-relaxed text-[#2C2B28]">
                {p}
              </p>
            ))}
          </div>

          <blockquote className="lg:col-span-5 rounded-2xl border border-[#8E5D6E]/40 bg-white p-6 md:p-8 flex flex-col justify-between gap-6">
            <p className="font-serif italic text-[15px] sm:text-base leading-relaxed text-[#4A4742]">
              {t.quotePrefix}
              <strong className="font-bold text-[#141517]">
                {t.quoteBold}
              </strong>
            </p>
            <footer className="border-t border-[#E5E2DC] pt-4">
              <p className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                {t.quoteAuthor}
              </p>
              <p className="text-xs text-[#5B5955]">{t.quoteRole}</p>
            </footer>
          </blockquote>
        </section>

        {/* Next Internship Link */}
        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => onNavigate('windsupport')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#8E5D6E] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#744757] transition-colors cursor-pointer"
          >
            <span>{t.nextLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
