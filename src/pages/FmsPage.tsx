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
          companyTitle: 'The Organization',
          companyParagraphs: [
            'The Foundation for the Memory of the Shoah supports and funds projects in historical research, education, Holocaust remembrance, solidarity with Holocaust survivors, Jewish culture, combating antisemitism, and intercultural dialogue. Operating without commercial incentives, the Foundation relies on communications built around reputation and trust: addressing partners, grant recipients, institutions, and audiences committed to historical memory. I joined its Communications Department for three months, gaining exposure to the full scope of its work.',
          ],
          missionsTitle: 'My Responsibilities',
          missions: [
            {
              title: 'CRM & Contact Management (Core Mission)',
              body: 'Conducted a comparative benchmark of available CRM platforms and presented the advantages of Ohme to leadership. Once subscribed, I configured the tool and trained staff on its usage, defining contact classification criteria and consolidating contacts scattered across numerous files into a single unified database.',
            },
            {
              title: 'Official Correspondence & Book Collection Promotion',
              body: 'Drafted correspondence to promote publications from the Foundation’s book collection to its stakeholder network.',
            },
            {
              title: 'Annual Activity Report',
              body: 'Contributed to drafting the activity report presenting the 374 projects supported by the Foundation.',
              media: [
                {
                  src: IMAGES.fmsFront,
                  alt: "Première de couverture du Rapport d'activité Fondation pour la Mémoire de la Shoah",
                  caption: 'Activity Report · Front Cover',
                },
                {
                  src: IMAGES.fmsBack,
                  alt: "Quatrième de couverture du Rapport d'activité",
                  caption: 'Activity Report · Back Cover',
                },
              ],
            },
            {
              title: 'Social Media & Website',
              body: 'Managed the Foundation’s social accounts—particularly Twitter, where it maintains a strong presence, and Instagram. Updated the website, wrote new articles, and contributed to the site redesign.',
            },
            {
              title: 'Newsletter & Daily Press Review',
              body: 'Contributed to producing the monthly newsletter on Sendinblue (now Brevo) and helped compile the daily internal press review.',
            },
          ],
          toolsTitle: 'Tools Used',
          tools:
            'Ohme (CRM) · Sendinblue / Brevo (newsletter) · Twitter, Instagram (social media)',
          takeawayTitle: 'Key Takeaways',
          takeawayParagraphs: [
            'This was my first multi-month professional experience, teaching me as much about day-to-day office dynamics—corporate codes, meetings, and workplace hierarchy—as about communications itself. I learned how to find my footing and integrate warmly into the team.',
            'My proudest achievement was the contact database: starting from numerous disorganized files, I delivered a single, reliable tool on schedule and trained colleagues to adopt it, discovering how structured data empowers communications. I also loved uniting communications and history—a passion of mine—and was later invited back to my high school to present this internship to senior students studying “History and Memory” in geopolitics.',
          ],
          quotePrefix:
            '“Louise a fait son stage de première année à la Fondation pour la Mémoire de la Shoah. Elle a fait preuve d’une grande autonomie, d’esprit d’initiative, de capacités de travail et d’adaptation, tout en sachant s’intégrer à l’équipe dans la discrétion et la gentillesse. ',
          quoteBold:
            'J’ai suivi son parcours remarquable et ne peux que la recommander dans le cadre de son insertion professionnelle.',
          quoteClose: '”',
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
          companyTitle: "L'entreprise",
          companyParagraphs: [
            "La Fondation pour la Mémoire de la Shoah soutient et finance des projets dans les domaines de la recherche historique, l'enseignement, la transmission de la mémoire, la solidarité envers les survivants de la Shoah, la culture juive, la lutte contre l’antisémitisme et le dialogue interculturel. Sans logique commerciale, la Fondation ne fonctionne pas comme une entreprise classique. Sa communication est un enjeu d'image et de confiance : elle s'adresse à des partenaires, des porteurs de projets, des institutions et un public attaché à la mémoire. J'ai rejoint son département communication pendant trois mois, ce qui m'a permis de découvrir l'ensemble de ses missions.",
          ],
          missionsTitle: 'Mes missions',
          missions: [
            {
              title: 'CRM et gestion des contacts (mission principale)',
              body: "J'ai mené une analyse comparative des plateformes de gestion de la relation client disponibles, puis présenté à la Fondation les avantages d'Ohme. Elle a souscrit un abonnement, et j'ai ensuite mis en place l'outil et formé les équipes à son utilisation. J'ai défini les critères de classement des contacts et rassemblé dans une base unique des contacts éparpillés dans de nombreux fichiers.",
            },
            {
              title: 'Courriers et promotion de la collection de livres',
              body: 'Rédaction de courriers pour mettre en avant les ouvrages de la collection de la Fondation auprès de ses contacts.',
            },
            {
              title: "Rapport d'activité",
              body: 'Participation à la rédaction du rapport présentant les 374 projets soutenus par la Fondation.',
              media: [
                {
                  src: IMAGES.fmsFront,
                  alt: "Première de couverture du Rapport d'activité Fondation pour la Mémoire de la Shoah",
                  caption: "Rapport d'activité · 1ère de couverture",
                },
                {
                  src: IMAGES.fmsBack,
                  alt: "Quatrième de couverture du Rapport d'activité",
                  caption: "Rapport d'activité · 4ème de couverture",
                },
              ],
            },
            {
              title: 'Réseaux sociaux et site internet',
              body: "Animation des comptes de la Fondation, en particulier Twitter, où elle est très active, et Instagram. Actualisation du site et rédaction d'articles, puis participation à sa refonte.",
            },
            {
              title: 'Newsletter et revue de presse',
              body: "Participation à la création de la newsletter mensuelle sur Sendinblue (devenu Brevo). J'ai également contribué à la revue de presse interne quotidienne.",
            },
          ],
          toolsTitle: 'Outils utilisés',
          tools:
            'Ohme (CRM) · Sendinblue / Brevo (newsletter) · Twitter, Instagram (réseaux sociaux)',
          takeawayTitle: "Ce que j'en retiens",
          takeawayParagraphs: [
            "C'était ma première expérience professionnelle de plusieurs mois, et j'en retiens autant les missions que la vie en entreprise : les codes, les réunions, la hiérarchie. J'ai appris à trouver ma place dans cet environnement et j'ai été bien intégrée par toute l'équipe.",
            "Mon principal motif de fierté est la base de contacts : en partant de fichiers nombreux et désordonnés, j'ai livré un outil unique et fiable, à temps, et j'ai aidé les équipes à s'en servir. J'y ai découvert ce que peut apporter la structuration des données à une communication. J'ai aussi aimé rapprocher communication et histoire, un domaine qui me passionne. Cette expérience m'a même permis de retourner dans mon lycée présenter mon stage aux élèves de terminale, en lien avec le thème « Histoire et mémoires » du programme de géopolitique.",
          ],
          quotePrefix:
            "« Louise a fait son stage de première année à la Fondation pour la Mémoire de la Shoah. Elle a fait preuve d'une grande autonomie, d'esprit d'initiative, de capacités de travail et d'adaptation, tout en sachant s'intégrer à l'équipe dans la discrétion et la gentillesse. ",
          quoteBold:
            "J'ai suivi son parcours remarquable et ne peux que la recommander dans le cadre de son insertion professionnelle.",
          quoteClose: ' »',
          quoteAuthor: 'Isabelle Dubois',
          quoteRole: 'Chargée de communication, Fondation pour la Mémoire de la Shoah',
          prevLabel: 'Wind Support NYC (2024)',
        };

  return (
    <div className="flex-1 bg-[#FAF9F6] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-10">
        <InternshipSwitcher activePage="fms" lang={lang} onNavigate={onNavigate} />

        {/* Hero Header */}
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-b border-[#E5E2DC] pb-8">
          <div className="flex flex-col gap-4 min-w-0">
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
          </div>
          <div className="h-16 w-16 rounded-2xl border border-[#E5E2DC] bg-white p-1.5 flex items-center justify-center shrink-0 self-start sm:self-center overflow-hidden">
            <img
              src="/assets/logos/fms.png"
              alt="Logo Fondation pour la Mémoire de la Shoah"
              className="max-h-full max-w-full object-contain rounded-lg"
            />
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
                  idx === 0 ? 'md:col-span-2' : ''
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
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {m.media.map((item) => (
                      <div
                        key={item.caption}
                        className="rounded-xl border border-[#E5E2DC] bg-[#FAF9F6] p-2 flex flex-col gap-2"
                      >
                        <PortfolioImage
                          src={item.src}
                          alt={item.alt}
                          fallbackTitle={item.caption}
                          className="w-full h-56 sm:h-64 object-cover object-top rounded-lg"
                          onZoom={() =>
                            onOpenLightbox({
                              src: item.src,
                              alt: item.alt,
                              caption: item.caption,
                              subtitle: 'Fondation pour la Mémoire de la Shoah (2023)',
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
            <p className="text-sm leading-relaxed text-[#2C2B28]">
              {t.quotePrefix}
              <strong className="font-semibold text-[#141517]">
                {t.quoteBold}
              </strong>
              {t.quoteClose}
            </p>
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
