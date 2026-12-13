import { ArrowLeft } from 'lucide-react';
import { Language, LightboxMedia, PageId } from '../types';
import { IMAGES } from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';
import { InternshipSwitcher } from '../components/InternshipSwitcher';

interface FmsPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (media: LightboxMedia) => void;
}

export function FmsPage({ lang, onNavigate, onOpenLightbox }: FmsPageProps) {
  const t =
    lang === 'en'
      ? {
          kicker: 'Paris · April – June 2023 · 3-month internship',
          titlePrefix: 'Communications Assistant — ',
          orgName: 'Foundation for the Memory of the Shoah',
          subtitle: 'Communications, CRM, and Holocaust remembrance',
          briefLabel: 'In brief',
          briefText:
            'Selection, setup, and deployment of the Foundation’s CRM (Ohme), including team training · A single reliable contact database built from scattered files · Twitter and Instagram management · Monthly newsletter, daily press review, and website overhaul',
          companyTitle: 'The Organization',
          companyParagraphs: [
            'The Foundation for the Memory of the Shoah is a Paris-based public-interest foundation with fewer than fifty employees. It funds projects dedicated to Holocaust history and remembrance—with 374 supported projects featured in its annual activity report. Its initial €393M endowment stems from the restitution by the French State and financial institutions of unclaimed assets looted from French Jews; in 2020, it awarded over €22M in grants.',
            'Operating without commercial incentives, the Foundation relies on communications built around reputation and trust: addressing partners, grant recipients, institutions, and audiences committed to historical memory. I joined its Communications Department as an assistant for three months, gaining exposure to the full scope of its work.',
          ],
          missionsTitle: 'My Responsibilities',
          missions: [
            {
              title: 'CRM & Contact Management (Core Mission)',
              body: 'Conducted a comparative benchmark of available CRM platforms and presented the advantages of Ohme to leadership. Once subscribed, I configured the tool and trained staff on its usage, defining contact classification criteria and consolidating fragmented, disorganized spreadsheets into a single unified database that became the backbone of the Foundation’s outreach.',
            },
            {
              title: 'Official Correspondence & Book Collection Promotion',
              body: 'Drafted formal correspondence for commemorative ceremonies and promoted publications from the Foundation’s book collection to its stakeholder network.',
            },
            {
              title: 'Social Media',
              body: 'Managed the Foundation’s social accounts—particularly Twitter, where it maintains a strong presence, and Instagram—serving as its public showcase where every post carries institutional weight.',
            },
            {
              title: 'Newsletter & Daily Press Review',
              body: 'Contributed to producing the monthly newsletter on Sendinblue (now Brevo), including topic sourcing and article drafting, and helped compile the daily internal press review.',
            },
            {
              title: 'Website & Redesign',
              body: 'Updated the website and wrote new articles, then participated in the site redesign—particularly the section dedicated to data protection, giving me firsthand insight into the scale of such an overhaul.',
            },
            {
              title: 'Annual Activity Report',
              body: 'Contributed to drafting the activity report presenting the 374 projects supported by the Foundation.',
            },
          ],
          galleryTitle: 'Editorial & Activity Report',
          img4: 'Activity Report · Front Cover',
          img5: 'Activity Report · Back Cover',
          toolsTitle: 'Tools Used',
          tools:
            'Ohme (CRM) · Sendinblue / Brevo (newsletter) · Twitter, Instagram (social media)',
          takeawayTitle: 'Key Takeaways',
          takeawayParagraphs: [
            'This was my first multi-month professional experience, teaching me as much about day-to-day office dynamics—corporate codes, meetings, and collaboration across assistants, program officers, and directors—as about communications itself. I learned how to find my footing and integrate warmly into the team.',
            'My proudest achievement was the contact database: starting from numerous disorganized files, I delivered a single, reliable tool on schedule and trained colleagues to adopt it, discovering how structured data empowers communications. I also loved uniting communications and history—a passion I missed in class—and was later invited back to my high school to present this internship to senior students studying “History and Memory” in geopolitics.',
          ],
          quote:
            '“Elle a fait preuve d’une grande autonomie, d’esprit d’initiative, de capacités de travail et d’adaptation, tout en sachant s’intégrer à l’équipe dans la discrétion et la gentillesse. [...] J’ai suivi son parcours remarquable et ne peux que la recommander dans le cadre de son insertion professionnelle.”',
          quoteAuthor: 'Isabelle Dubois',
          quoteRole:
            'Communications Officer, Foundation for the Memory of the Shoah',
          prevLabel: 'Wind Support NYC (2024)',
        }
      : {
          kicker: 'Paris · Avril – Juin 2023 · Stage de 3 mois',
          titlePrefix: 'Assistante communication — ',
          orgName: 'Fondation pour la Mémoire de la Shoah',
          subtitle: 'Communication, CRM et devoir de mémoire',
          briefLabel: 'En bref',
          briefText:
            'Choix, mise en place et déploiement du CRM de la Fondation (Ohme), avec formation des équipes · Une base de contacts unique et fiable, construite à partir de fichiers dispersés · Animation de Twitter et Instagram · Newsletter mensuelle, revue de presse quotidienne et refonte du site',
          companyTitle: "L'entreprise",
          companyParagraphs: [
            "La Fondation pour la Mémoire de la Shoah est une fondation de moins de cinquante salariés, installée à Paris. Elle finance des projets autour de l'histoire de la Shoah et du devoir de mémoire : 374 projets soutenus, présentés dans son rapport d'activité. Sa dotation initiale de 393 millions d'euros provient de la restitution, par l'État et des institutions financières, des fonds en déshérence issus de la spoliation des Juifs de France. En 2020, elle a ainsi attribué plus de 22 millions d'euros.",
            "Sans logique commerciale, la Fondation ne fonctionne pas comme une entreprise classique. Sa communication est un enjeu d'image et de confiance : elle s'adresse à des partenaires, des porteurs de projets, des institutions et un public attaché à la mémoire. J'ai rejoint son département communication comme assistante pendant trois mois, ce qui m'a permis de découvrir l'ensemble de ses missions.",
          ],
          missionsTitle: 'Mes missions',
          missions: [
            {
              title: 'CRM et gestion des contacts (mission principale)',
              body: "J'ai mené une analyse comparative des plateformes de gestion de la relation client disponibles, puis présenté à la Fondation les avantages d'Ohme. Elle a souscrit un abonnement, et j'ai ensuite mis en place l'outil et formé les équipes à son utilisation. J'ai défini les critères de classement des contacts et rassemblé dans une base unique des contacts éparpillés dans de nombreux fichiers, mal organisés. Cette base est devenue le point de départ des actions de communication de la Fondation.",
            },
            {
              title: 'Courriers et promotion de la collection de livres',
              body: "Rédaction de courriers à l'occasion de cérémonies, et pour mettre en avant les ouvrages de la collection de la Fondation auprès de ses contacts.",
            },
            {
              title: 'Réseaux sociaux',
              body: 'Animation des comptes de la Fondation, en particulier Twitter, où elle est très active, et Instagram. Ces comptes sont sa vitrine, et chaque publication engage son image.',
            },
            {
              title: 'Newsletter et revue de presse',
              body: "Participation à la création de la newsletter mensuelle sur Sendinblue (devenu Brevo), avec recherche de sujets et rédaction d'articles. J'ai également contribué à la revue de presse interne quotidienne.",
            },
            {
              title: 'Site internet',
              body: "Actualisation du site et rédaction d'articles, puis participation à sa refonte, notamment la partie consacrée à la protection des données, qui m'a fait mesurer l'ampleur d'un tel chantier.",
            },
            {
              title: "Rapport d'activité",
              body: 'Participation à la rédaction du rapport présentant les 374 projets soutenus par la Fondation.',
            },
          ],
          galleryTitle: "Rapport d'activité & réalisations",
          img4: "Rapport d'activité · 1ère de couverture",
          img5: "Rapport d'activité · 4ème de couverture",
          toolsTitle: 'Outils utilisés',
          tools:
            'Ohme (CRM) · Sendinblue / Brevo (newsletter) · Twitter, Instagram (réseaux sociaux)',
          takeawayTitle: "Ce que j'en retiens",
          takeawayParagraphs: [
            "C'était ma première expérience professionnelle de plusieurs mois, et j'en retiens autant les missions que la vie en entreprise : les codes, les réunions, la hiérarchie entre assistants, chargés de mission et directeurs. J'ai appris à trouver ma place dans cet environnement et j'ai été bien intégrée par toute l'équipe.",
            "Mon principal motif de fierté est la base de contacts : en partant de fichiers nombreux et désordonnés, j'ai livré un outil unique et fiable, à temps, et j'ai aidé les équipes à s'en servir. J'y ai découvert ce que peut apporter la structuration des données à une communication. J'ai aussi aimé rapprocher communication et histoire, un domaine qui me passionne et qui me manquait à l'école. Cette expérience m'a même permis de retourner dans mon lycée présenter mon stage aux élèves de terminale, en lien avec le thème « Histoire et mémoires » du programme de géopolitique.",
          ],
          quote:
            "« Elle a fait preuve d'une grande autonomie, d'esprit d'initiative, de capacités de travail et d'adaptation, tout en sachant s'intégrer à l'équipe dans la discrétion et la gentillesse. [...] J'ai suivi son parcours remarquable et ne peux que la recommander dans le cadre de son insertion professionnelle. »",
          quoteAuthor: 'Isabelle Dubois',
          quoteRole: 'Chargée de communication, Fondation pour la Mémoire de la Shoah',
          prevLabel: 'Wind Support NYC (2024)',
        };

  return (
    <div className="flex-1 bg-[#FAF9F6] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-10">
        <InternshipSwitcher activePage="fms" lang={lang} onNavigate={onNavigate} />

        {/* Hero Header */}
        <header className="flex flex-col gap-4 border-b border-[#E5E2DC] pb-8">
          <span className="font-mono text-xs text-[#8E5D6E] tracking-wide">
            {t.kicker}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#141517] text-balance">
            {t.titlePrefix}
            <a
              href="https://www.fondationshoah.org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#E5E2DC] underline-offset-4 hover:text-[#8E5D6E] hover:decoration-[#8E5D6E] transition-colors"
            >
              {t.orgName}
            </a>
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch">
            <div className="rounded-2xl border border-[#E5E2DC] bg-white p-3 flex flex-col gap-2.5">
              <PortfolioImage
                src={IMAGES.fmsFront}
                alt="Première de couverture du Rapport d'activité Fondation pour la Mémoire de la Shoah"
                fallbackTitle={t.img4}
                className="w-full h-96 sm:h-[28rem] object-cover object-top rounded-xl"
                onZoom={() =>
                  onOpenLightbox({
                    src: IMAGES.fmsFront,
                    alt: "Première de couverture du Rapport d'activité Fondation pour la Mémoire de la Shoah",
                    caption: t.img4,
                    subtitle: 'Fondation pour la Mémoire de la Shoah (2023)',
                  })
                }
              />
              <span className="text-sm font-medium text-[#2C2B28] px-1">
                {t.img4}
              </span>
            </div>
            <div className="rounded-2xl border border-[#E5E2DC] bg-white p-3 flex flex-col gap-2.5">
              <PortfolioImage
                src={IMAGES.fmsBack}
                alt="Quatrième de couverture du Rapport d'activité"
                fallbackTitle={t.img5}
                className="w-full h-96 sm:h-[28rem] object-cover object-top rounded-xl"
                onZoom={() =>
                  onOpenLightbox({
                    src: IMAGES.fmsBack,
                    alt: "Quatrième de couverture du Rapport d'activité",
                    caption: t.img5,
                    subtitle: 'Fondation pour la Mémoire de la Shoah (2023)',
                  })
                }
              />
              <span className="text-sm font-medium text-[#2C2B28] px-1">
                {t.img5}
              </span>
            </div>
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

        {/* Prev Navigation */}
        <div className="flex justify-start pt-2">
          <button
            type="button"
            onClick={() => onNavigate('windsupport')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5E2DC] bg-white text-[#141517] px-4 py-2.5 text-sm font-medium hover:border-[#8E5D6E] hover:text-[#8E5D6E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.prevLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
