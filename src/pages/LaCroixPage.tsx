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
          briefLabel: 'In brief',
          briefText:
            'Email campaigns to 150,000+ recipients · 60+ creative briefs drafted · A/B tests, paywalls, landing pages, and e-commerce · Monthly meetings with sales teams',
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
            },
            {
              title: 'Data & Marketing Analytics',
              body: 'Tracked campaign performance and identified optimization levers. Ran A/B tests on offers, pricing, messaging, and hooks, compared results across audience segments, and conducted competitive benchmarks. Used Tableau to read and analyze performance dashboards.',
            },
            {
              title: 'Web Marketing & Digital Acquisition',
              body: 'Implemented and monitored banners, pop-ins, and conversion funnels across group websites. Built and optimized landing pages and worked on paywalls with Poool to boost visitor conversion. Configured redirect URLs and tracked links (Bitly).',
            },
            {
              title: 'Creative Production & Quality Control',
              body: 'Designed multi-channel assets (email, print, web, social media). Drafted over 60 creative briefs for graphic designers, managed creative iterations, and ensured alignment with campaign goals. Handled final proofing (BAT), checking copy, commercial terms, and links prior to publication or print.',
            },
            {
              title: 'E-Commerce & Online Store',
              body: 'Contributed to operational management of the online store (Sylius). Wrote sales pitches, created and updated product pages, and managed offer redirect links ahead of and during commercial operations.',
            },
            {
              title: 'Sales Coordination & Project Management',
              body: 'Organized and led monthly meetings with sales and customer experience teams, presenting the editorial calendar, upcoming campaigns, and sales enablement kits. Gathered field feedback to refine campaigns and coordinated end-to-end delivery across designers, sales, customer experience, and tech teams.',
            },
          ],
          galleryTitle: 'Campaign Visuals & Deliverables',
          gallery: [
            {
              src: IMAGES.laCroixLanding,
              alt: 'Optimized La Croix subscription landing page',
              caption: 'Subscription Landing Page',
            },
            {
              src: IMAGES.laCroixBriefs,
              alt: 'Tracking 60+ design briefs on GitLab',
              caption: '60+ Design Briefs',
            },
            {
              src: IMAGES.laCroixKpis,
              alt: 'La Croix email open rate KPIs',
              caption: 'Email Open Rate KPIs',
            },
            {
              src: IMAGES.laCroixBundle,
              alt: "Bi-monthly 360° campaigns — La Croix L'Hebdo + Notre Temps Jeux bundle",
              caption: "360° Bundle · La Croix L'Hebdo + Notre Temps Jeux",
            },
            {
              src: IMAGES.laCroixPrimo,
              alt: 'La Croix Primo digital offer visual',
              caption: 'Digital offer « primo »',
            },
            {
              src: IMAGES.laCroixEssentiel,
              alt: 'La Croix Essentielle digital offer visual',
              caption: 'Digital offer « essentielle »',
            },
          ],
          toolsTitle: 'Tools Used',
          tools:
            'Adobe Campaign, Mailrose (email & CRM) · Qualifio (digital activations) · Poool (paywall & conversion) · Marfeel, Tableau (analytics & data) · Sylius (e-commerce) · CUE (editorial CMS) · Bitly (tracked links) · GitLab (digital project tracking) · Microsoft Excel, PowerPoint, Teams, Word',
          takeawayTitle: 'Key Takeaways',
          takeawayParagraphs: [
            'This internship introduced me to subscription marketing, where every decision is measurable: a message, price, or headline is tested and then refined based on live results. I learned to bridge campaign strategy and hands-on execution, from creative briefs to final BAT sign-off.',
            'I also learned how to align teams with very different workflows—marketing, sales, designers, and technical teams. After four months in a small agile team in New York, it was an invaluable immersion into a major press group and its methodologies.',
          ],
          quote:
            '“Dès les premiers jours de son stage de 6 mois, Louise a cerné et pris en main ses missions avec beaucoup d’autonomie, dans un secteur nouveau pour elle. [...] Elle est devenue très rapidement une membre à part entière de notre équipe marketing, sur qui nous pouvions compter. [...] Nous l’aurions bien gardée à nos côtés comme cheffe de produit.”',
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
          briefLabel: 'En bref',
          briefText:
            "Campagnes d'emailing à plus de 150 000 destinataires · 60+ briefs créatifs rédigés · A/B tests, paywalls, landing pages et e-commerce · Animation des réunions mensuelles avec les équipes commerciales",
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
            },
            {
              title: 'Data et analyse marketing',
              body: "Suivi des performances de chaque campagne et identification de leviers d'optimisation. J'ai mené des A/B tests sur les offres, les prix, les messages et les accroches, comparé les résultats entre audiences, et réalisé des benchmarks concurrentiels. J'ai utilisé Tableau pour lire et analyser les tableaux de bord.",
            },
            {
              title: 'Webmarketing et acquisition digitale',
              body: "Mise en place et suivi de bannières, de pop-ins et de dispositifs de conversion sur les sites du groupe. J'ai créé et optimisé des landing pages et travaillé sur les paywalls avec Poool pour améliorer la conversion des visiteurs. Je paramétrais aussi les liens de redirection et les liens trackés (Bitly).",
            },
            {
              title: 'Création et production des supports',
              body: "Conception de dispositifs multicanaux (emailing, print, web, réseaux sociaux). J'ai rédigé plus de 60 briefs à destination des graphistes, suivi les allers-retours créatifs et vérifié la conformité des créations avec les objectifs de campagne. J'ai réalisé les BAT et contrôlé textes, informations commerciales et liens avant toute diffusion ou impression, jusqu'à la validation finale.",
            },
            {
              title: 'E-commerce et boutique en ligne',
              body: "Participation à la gestion opérationnelle de la boutique (Sylius). J'ai rédigé des argumentaires de vente, créé et mis à jour des fiches produits et géré les liens de redirection associés aux offres, en préparation et en suivi des opérations commerciales.",
            },
            {
              title: 'Coordination commerciale et gestion de projet',
              body: "J'ai organisé et animé les réunions mensuelles avec les équipes commerciales et expérience client. J'y présentais le programme éditorial, les campagnes à venir et les supports de vente. Je recueillais les retours du terrain pour les intégrer aux dispositifs, et je préparais des supports pour faciliter l'appropriation des campagnes. Je suivais chaque campagne de la conception à la diffusion, en coordonnant graphistes, commerciaux, expérience client et équipes digitales.",
            },
          ],
          galleryTitle: 'Réalisations & visuels de campagnes',
          gallery: [
            {
              src: IMAGES.laCroixLanding,
              alt: "Landing page d'abonnement La Croix optimisée",
              caption: 'Landing Page Abonnement',
            },
            {
              src: IMAGES.laCroixBriefs,
              alt: 'Suivi des 60+ briefs graphistes sur GitLab',
              caption: '60+ briefs graphiste',
            },
            {
              src: IMAGES.laCroixKpis,
              alt: "Performances et taux d'ouverture emailing La Croix",
              caption: 'KPIs Ouverture Emailing',
            },
            {
              src: IMAGES.laCroixBundle,
              alt: "Campagnes 360° bi-mensuelles — Offre bundle La Croix L'Hebdo + Notre Temps Jeux",
              caption: "Bundle La Croix L'Hebdo + Notre Temps Jeux",
            },
            {
              src: IMAGES.laCroixPrimo,
              alt: 'Visuel Offre numérique Primo La Croix',
              caption: 'Offre numérique « primo »',
            },
            {
              src: IMAGES.laCroixEssentiel,
              alt: 'Visuel Offre numérique Essentielle La Croix',
              caption: 'Offre numérique « essentielle »',
            },
          ],
          toolsTitle: 'Outils utilisés',
          tools:
            'Adobe Campaign, Mailrose (emailing et CRM) · Qualifio (dispositifs digitaux) · Poool (paywall et conversion) · Marfeel, Tableau (analyse et data) · Sylius (e-commerce) · CUE (environnement éditorial) · Bitly (liens trackés) · GitLab (suivi des projets digitaux) · Microsoft Excel, PowerPoint, Teams, Word',
          takeawayTitle: "Ce que j'en retiens",
          takeawayParagraphs: [
            "Ce stage m'a fait entrer dans le marketing d'abonnement, où chaque décision se mesure : un message, un prix ou une accroche se teste, puis se corrige à partir des résultats. J'y ai appris à passer de la stratégie de campagne à la production concrète, avec le contrôle qualité des BAT jusqu'à la diffusion finale.",
            "J'y ai aussi appris à faire travailler ensemble des équipes aux logiques différentes, du marketing aux commerciaux, des graphistes aux équipes techniques. Après quatre mois dans une petite structure à New York, c'était la découverte d'un grand groupe de presse et de ses méthodes.",
          ],
          quote:
            "« Dès les premiers jours de son stage de 6 mois, Louise a cerné et pris en main ses missions avec beaucoup d'autonomie, dans un secteur nouveau pour elle. [...] Elle est devenue très rapidement une membre à part entière de notre équipe marketing, sur qui nous pouvions compter. [...] Nous l'aurions bien gardée à nos côtés comme cheffe de produit. »",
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
        <header className="flex flex-col gap-4 border-b border-[#E5E2DC] pb-8">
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
          <div className="rounded-2xl border border-[#E5E2DC] bg-white p-5 mt-2">
            <p className="font-mono text-xs uppercase tracking-wider text-[#8E5D6E] mb-1.5">
              {t.briefLabel}
            </p>
            <p className="text-sm leading-relaxed text-[#2C2B28]">
              {t.briefText}
            </p>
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

        {/* Mes missions */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141517]">
            {t.missionsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.missions.map((m, idx) => (
              <article
                key={m.title}
                className="rounded-2xl border border-[#E5E2DC] bg-white p-6 flex flex-col gap-2.5"
              >
                <span className="font-mono text-xs text-[#8E5D6E] tabular-nums">
                  0{idx + 1}
                </span>
                <h3 className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                  {m.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#2C2B28]">
                  {m.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Galerie */}
        <section className="space-y-5">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141517]">
            {t.galleryTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {t.gallery.map((item) => (
              <div
                key={item.caption}
                className="rounded-2xl border border-[#E5E2DC] bg-white p-3 flex flex-col gap-2.5"
              >
                <PortfolioImage
                  src={item.src}
                  alt={item.alt}
                  fallbackTitle={item.caption}
                  className="w-full h-72 sm:h-80 object-cover object-top rounded-xl"
                  onZoom={() =>
                    onOpenLightbox({
                      src: item.src,
                      alt: item.alt,
                      caption: item.caption,
                      subtitle: 'La Croix · Groupe Bayard (2026)',
                    })
                  }
                />
                <span className="text-sm font-medium text-[#2C2B28] px-1">
                  {item.caption}
                </span>
              </div>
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
            <p className="text-sm leading-relaxed text-[#2C2B28]">{t.quote}</p>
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
