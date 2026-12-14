import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Language, LightboxMedia, PageId } from '../types';
import { IMAGES } from '../data/portfolioData';
import { PortfolioImage } from '../components/PortfolioImage';
import { InternshipSwitcher } from '../components/InternshipSwitcher';

interface WindSupportPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (media: LightboxMedia) => void;
}

export function WindSupportPage({
  lang,
  onNavigate,
  onOpenLightbox,
}: WindSupportPageProps) {
  const t =
    lang === 'en'
      ? {
          kicker: 'New York · January – April 2024 · 4-month internship',
          roleTitle: 'Marketing & Events Assistant — ',
          companyName: 'Wind Support NYC',
          subtitle: 'Marketing, communications, and event programming',
          companyTitle: 'The Company',
          companyParagraphs: [
            'Wind Support NYC is an organization promoting wind-powered maritime transport and sustainable maritime practices across events, offshore racing partnerships, clean-tech market entry in the US, cultural programming, and podcasts.',
            'In 2024, for the New York Vendée and The Transat CIC, Wind Support was appointed the official agency to manage logistics, coordinate maritime operations, and produce promotional events in New York and Newport. That is the context in which I joined the team.',
          ],
          racesTitle: 'Spotlight on the Two Transatlantic Races',
          racesIntro:
            'Held just weeks apart, these two races formed a major highlight for competitive sailing in New York—one crossing the Atlantic east-to-west, the other returning west-to-east—both counting toward qualification for the solo nonstop Vendée Globe.',
          races: [
            {
              title: 'The Transat CIC',
              body: 'A solo transatlantic race from Lorient to New York in IMOCA and Class 40. For its 15th edition, it returned to New York after an eight-year absence. After eight days in the North Atlantic, the first boats crossed the finish line in early May. Wind Support spent months preparing the arrival with race organizer OC Sport, welcoming boats at One 15 Brooklyn Marina, coordinating finish-line interception with race direction, and managing communications with the New York Coast Guard. The Brittany Festival and awards ceremony took place aboard the Wavertree in the presence of the Mayor of Lorient.',
            },
            {
              title: 'The New York Vendée',
              body: 'The final qualifying race before the Vendée Globe, from New York to Les Sables-d’Olonne, with around thirty skippers at the start on May 29 (up from 14 in the inaugural 2016 edition). Wind Support integrated it into its New York program with an opening cocktail at the New York Yacht Club on May 23 bringing together organizers, sponsors, and skippers. On May 24, the Vendée Liberty gave New Yorkers an on-water exhibition as ~30 IMOCAs raced between the Statue of Liberty and Governors Island before spectators on the island.',
            },
          ],
          loungeTitle: 'A Hub at the Heart of South Street Seaport',
          loungeParagraphs: [
            'To accompany the arrival of both transatlantic races, Wind Support opened the Skipper Lounge, an event venue and art gallery at South Street Seaport. From March 27 to June 15, 2024, it served as a meeting hub for skippers, shore teams, partners, institutions, and the New York public.',
            'The Skipper Lounge hosted conferences and crew meet-and-greets, including the crew of Grain de Sail II—the largest modern cargo sailboat—on its inaugural zero-emission crossing to New York with 350 tonnes of freight. It also hosted the Wind Support Summit on wind propulsion in the energy mix, as well as the opening reception for the exhibition Odas Marinas: The Ocean Unbound.',
          ],
          missionsTitle: 'My Responsibilities',
          missions: [
            {
              title: 'Event Organization & Promotion',
              body: 'Contributed to organizing and promoting Skipper Lounge events—from venue setup to guest reception—around the New York arrival of the two transatlantic races.',
              media: [
                {
                  src: IMAGES.wsPoster,
                  alt: 'Skipper Lounge event schedule poster — Wind Support NYC',
                  caption: 'Schedule · Skipper Lounge',
                  subtitle: 'Wind Support · New York (2024)',
                  fitClass: 'object-contain bg-white',
                },
              ],
            },
            {
              title: 'Partnerships, Outreach & Marketing Initiatives',
              body: 'Developed partnerships and B2B outreach, and contributed to positioning Wind Support across diverse audiences in a Franco-American environment.',
              media: [
                {
                  src: IMAGES.wsRoadbook,
                  alt: 'Roadbook Welcome to New York City — Wind Support & New York Vendée',
                  caption: 'Roadbook · New York Vendée',
                  subtitle: 'Wind Support · New York (2024)',
                  fitClass: 'object-contain bg-white',
                },
              ],
            },
            {
              title: 'Trade Show & Product Launch (New York Boat Show)',
              body: 'Managed the Wind Support booth at the New York Boat Show (Javits Center, Jan 24–28, 2024), launching FinS—an electric marine motor by Paris startup FinX Motors that replaces the propeller with an undulating fin membrane saving up to 30% energy. Prepared the booth and marketing collateral, pitched visitors on-site, collected qualified leads, and ran post-show email follow-up.',
              fullWidth: true,
            },
            {
              title: 'Social Media, Website & Newsletter',
              body: 'Managed social channels (LinkedIn, Instagram, Twitter/X), updated the WordPress website, and distributed the newsletter with audience-targeted messaging.',
              fullWidth: true,
              media: [
                {
                  src: IMAGES.wsNl1,
                  alt: 'Skipper Lounge Newsletter Page 1 — Wind Support NYC',
                  caption: 'Skipper Lounge Newsletter · Page 1',
                  subtitle: 'Wind Support · New York (2024)',
                  fitClass: 'object-contain bg-white',
                },
                {
                  src: IMAGES.wsNl2,
                  alt: 'Skipper Lounge Newsletter Page 2 — Wind Support NYC',
                  caption: 'Skipper Lounge Newsletter · Page 2',
                  subtitle: 'Wind Support · New York (2024)',
                  fitClass: 'object-contain bg-white',
                },
              ],
            },
            {
              title: 'Communications & Press Relations',
              body: 'Drafted press releases—including the NYC Mayor’s Commendation declaring April 4, 2024 « Wind Support Day ». Designed the newsletter and event posters, and authored the roadbook for Vendée Globe organizers, elected officials, and visiting teams.',
              fullWidth: true,
              media: [
                {
                  src: IMAGES.wsPressRelease,
                  alt: 'Press Release — Wind Support NYC Receives Commendation from Mayor Eric Adams',
                  caption: 'Press Release · Mayor Eric Adams Proclamation',
                  subtitle: 'Wind Support NYC · April 2, 2024',
                  fitClass: 'object-contain bg-white',
                },
                {
                  src: IMAGES.wsProclamation,
                  alt: 'Official Wind Support NYC Day Proclamation signed by Mayor Eric Adams',
                  caption: 'Proclamation · Wind Support NYC Day',
                  subtitle: 'Office of the Mayor · City of New York · April 4, 2024',
                  fitClass: 'object-contain bg-white',
                },
              ],
            },
          ],
          takeawayTitle: 'Key Takeaways',
          takeawayParagraphs: [
            'This experience taught me that a successful program relies on seamless alignment between events, partnerships, communications, and guest experience. In a close-knit team, I contributed across the full chain: from strategy and prospecting to communications, event setup, and VIP hosting.',
            'That versatility unfolded at the crossroads of sailing, art, culture, clean-tech innovation, and major international sporting events—teaching me to understand an audience thoroughly before speaking to it.',
          ],
          quoteOpen:
            '“I have worked with many interns over the years, and ',
          quoteBold: 'Louise is the best I have ever had.',
          quoteMiddle:
            ' [...] She understood that a strong program needs more than good promotion: its events, partnerships, communications, and guest experience have to work together. [...] She was equally at ease with the behind-the-scenes work of an installation and the demands of a room full of discerning guests. [...] Louise joined a demanding project and made herself useful from the moment she arrived. She brought original ideas, sound judgment, and the willingness to do the practical work behind them. I trusted her with real responsibility, and she repeatedly earned that trust. Any organization would be fortunate to have her. ',
          quoteEndBold: 'I recommend her without hesitation.',
          quoteClose: '”',
          quoteAuthor: 'Allicette Torres',
          quoteRole: 'Marketing Director · Former Supervisor, Wind Support NYC',
          prevLabel: 'La Croix · Bayard (2026)',
          nextLabel: 'Next internship · Shoah Memorial Foundation (2023)',
        }
      : {
          kicker: 'New York · Janvier – Avril 2024 · Stage de 4 mois',
          roleTitle: 'Assistante marketing & événementiel — ',
          companyName: 'Wind Support NYC',
          subtitle: 'Marketing, communication et programmation événementielle',
          companyTitle: "L'entreprise",
          companyParagraphs: [
            "Wind Support NYC est une organisation qui promeut le transport maritime à la voile et les pratiques maritimes durables. Elle mène des activités variées autour du monde maritime : organisation d'événements, relations avec les acteurs de la course au large, introduction de technologies propres sur le marché américain, programmation culturelle et podcast.",
            "En 2024, pour la New York Vendée et la Transat CIC, Wind Support a été l'agence officielle choisie par l'organisation des deux courses pour organiser la logistique, coordonner les opérations maritimes et produire les événements de promotion à New York et à Newport. C'est dans ce cadre que j'ai rejoint l'équipe.",
          ],
          racesTitle: 'Focus sur les deux courses',
          racesIntro:
            "Ces deux courses se suivent à quelques semaines d'intervalle et forment un temps fort de la voile de compétition à New York. La première est une traversée de l'Atlantique d'est en ouest, la seconde repart dans l'autre sens. Toutes deux comptent pour la préparation du Vendée Globe, le tour du monde en solitaire, sans escale et sans assistance.",
          races: [
            {
              title: 'La Transat CIC',
              body: "Course transatlantique en solitaire reliant Lorient à New York, courue en IMOCA et en Class 40. Pour sa 15e édition, elle revenait à New York après huit ans d'absence. Après huit jours de course dans l'Atlantique Nord, les premiers bateaux ont franchi la ligne d'arrivée début mai. Wind Support a préparé cette arrivée pendant plusieurs mois avec l'organisation de la course, OC Sport. Le jour J, l'équipe a accueilli les bateaux à la marina One 15 de Brooklyn, a coordonné l'interception des bateaux sur la ligne d'arrivée avec la direction de course, et a assuré la communication avec les garde-côtes du secteur de New York. La Fête de la Bretagne et la cérémonie de remise des prix ont ensuite eu lieu à bord du Wavertree, en présence du maire de Lorient.",
            },
            {
              title: 'La New York Vendée',
              body: "Dernière course qualificative avant le Vendée Globe, entre New York et Les Sables-d'Olonne, avec une trentaine de skippers au départ le 29 mai, contre 14 lors de la première édition en 2016. Elle permet aux favoris de se mesurer une dernière fois avant le grand départ. Wind Support l'a intégrée à sa programmation new-yorkaise, avec un cocktail d'ouverture au New York Yacht Club le 23 mai, réunissant organisateurs, sponsors et skippers. Le 24 mai, la Vendée Liberty a offert au public new-yorkais un spectacle en pleine baie : une trentaine d'IMOCA y ont régaté entre la Statue de la Liberté et Governors Island, avec un public installé sur l'île.",
            },
          ],
          loungeTitle: 'Un projet au cœur de South Street Seaport',
          loungeParagraphs: [
            "Pour accompagner l'arrivée des deux courses transatlantiques, Wind Support a ouvert le Skipper Lounge, un espace événementiel et une galerie d'art installé au South Street Seaport. Du 27 mars au 15 juin 2024, il a servi de point de rencontre entre skippers, équipes, partenaires, institutions et public new-yorkais.",
            "Dans ce cadre, le Skipper Lounge a accueilli des conférences et des rencontres avec les équipages. Il a notamment reçu la visite de l'équipage de Grain de Sail II, le plus grand cargo à voile moderne, qui effectuait sa traversée inaugurale vers New York avec 350 tonnes de marchandises transportées sans émissions. Il a aussi accueilli le Wind Support Summit, consacré à la place de la propulsion vélique dans le mix énergétique. Enfin, l'espace a organisé un vernissage pour l'exposition Odas Marinas: The Ocean Unbound.",
          ],
          missionsTitle: 'Mes missions',
          missions: [
            {
              title: "Organisation et promotion d'événements",
              body: "Participation à l'organisation et à la promotion des événements du Skipper Lounge, de l'installation jusqu'à l'accueil des invités, dans le cadre de l'accueil à New York des deux courses transatlantiques.",
              media: [
                {
                  src: IMAGES.wsPoster,
                  alt: 'Affiche Planning du Skipper Lounge — Wind Support NYC',
                  caption: 'Planning · Skipper Lounge',
                  subtitle: 'Wind Support · New York (2024)',
                  fitClass: 'object-contain bg-white',
                },
              ],
            },
            {
              title: 'Partenariats, prospection et initiatives marketing',
              body: 'Développement de partenariats et prospection, réflexion sur le positionnement de Wind Support auprès de publics variés, dans un contexte franco-américain.',
              media: [
                {
                  src: IMAGES.wsRoadbook,
                  alt: 'Roadbook Welcome to New York City — Wind Support & New York Vendée',
                  caption: 'Roadbook · New York Vendée',
                  subtitle: 'Wind Support · New York (2024)',
                  fitClass: 'object-contain bg-white',
                },
              ],
            },
            {
              title: 'Salon et lancement produit (New York Boat Show)',
              body: "Gestion du stand de Wind Support au New York Boat Show (Javits Center, du 24 au 28 janvier 2024), présentant sur le marché américain le FinS, un moteur électrique développé par la start-up parisienne FinX Motors (membrane ondulante remplaçant l'hélice et économisant jusqu'à 30 % d'énergie). Préparation du stand et des supports marketing en amont, démonstration auprès des visiteurs, collecte de contacts qualifiés et relance par e-mail après le salon.",
              fullWidth: true,
            },
            {
              title: 'Réseaux sociaux, site internet et newsletter',
              body: 'Gestion des réseaux sociaux (LinkedIn, Instagram, Twitter), du site internet et diffusion de la newsletter, avec une communication pensée pour des publics ciblés.',
              fullWidth: true,
              media: [
                {
                  src: IMAGES.wsNl1,
                  alt: 'Skipper Lounge Newsletter Page 1 — Wind Support NYC',
                  caption: 'Skipper Lounge Newsletter · Page 1',
                  subtitle: 'Wind Support · New York (2024)',
                  fitClass: 'object-contain bg-white',
                },
                {
                  src: IMAGES.wsNl2,
                  alt: 'Skipper Lounge Newsletter Page 2 — Wind Support NYC',
                  caption: 'Skipper Lounge Newsletter · Page 2',
                  subtitle: 'Wind Support · New York (2024)',
                  fitClass: 'object-contain bg-white',
                },
              ],
            },
            {
              title: 'Communication et relations presse',
              body: "Rédaction de communiqués de presse, dont celui sur la distinction de la mairie de New York, qui a déclaré le 4 avril 2024 « Wind Support Day ». Conception de la newsletter et des affiches de programmation et rédaction du roadbook destiné à l'organisation du Vendée Globe, aux élus et aux équipes (skippers, etc.) venant à New York.",
              fullWidth: true,
              media: [
                {
                  src: IMAGES.wsPressRelease,
                  alt: 'Communiqué de presse — Distinction du Maire Eric Adams pour Wind Support NYC',
                  caption: 'Communiqué · Proclamation Maire Eric Adams',
                  subtitle: 'Wind Support NYC · 2 avril 2024',
                  fitClass: 'object-contain bg-white',
                },
                {
                  src: IMAGES.wsProclamation,
                  alt: 'Proclamation officielle Wind Support NYC Day signée par le Maire Eric Adams',
                  caption: 'Proclamation · Wind Support NYC Day',
                  subtitle: 'Office of the Mayor · City of New York · 4 avril 2024',
                  fitClass: 'object-contain bg-white',
                },
              ],
            },
          ],
          takeawayTitle: "Ce que j'en retiens",
          takeawayParagraphs: [
            "Cette expérience m'a appris qu'un programme réussi tient à la cohérence entre événements, partenariats, communication et expérience client. Grâce à la taille humaine de la structure, j'ai pu intervenir sur toute la chaîne : de la stratégie et de la prospection à la communication, de la préparation d'un événement à l'accueil des invités.",
            "Cette polyvalence s'est exercée dans un environnement qui mêlait voile, art, culture, innovation et grands événements internationaux. J'y ai aussi appris à comprendre un public avant de lui parler et à adapter mon message à son univers.",
          ],
          quoteOpen:
            '« J’ai travaillé avec de nombreux stagiaires au fil des années, et ',
          quoteBold: 'Louise est la meilleure que j’aie jamais eue.',
          quoteMiddle:
            " [...] Elle a compris qu’un programme réussi exige bien plus qu’une bonne promotion : événements, partenariats, communication et expérience des invités doivent fonctionner de concert. [...] Elle était tout aussi à l’aise dans les coulisses d’un montage que face à une salle remplie d’invités exigeants. [...] Louise a rejoint un projet exigeant et s’est rendue utile dès son arrivée. Elle a apporté des idées originales, un jugement sûr et la volonté d’accomplir le travail concret nécessaire à leur réalisation. Je lui ai confié de véritables responsabilités, et elle s’est montrée à la hauteur à chaque étape. Toute organisation aurait beaucoup de chance de pouvoir compter sur elle. ",
          quoteEndBold: 'Je la recommande sans hésitation.',
          quoteClose: ' »',
          quoteAuthor: 'Allicette Torres',
          quoteRole: 'Ancienne responsable de stage, Wind Support NYC',
          prevLabel: 'La Croix · Bayard (2026)',
          nextLabel: 'Stage suivant · Fondation Mémoire de la Shoah (2023)',
        };

  return (
    <div className="flex-1 bg-[#FAF9F6] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-10">
        <InternshipSwitcher
          activePage="windsupport"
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
              {t.roleTitle}
              <a
                href="https://windsupport.nyc"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#E5E2DC] underline-offset-4 hover:text-[#8E5D6E] hover:decoration-[#8E5D6E] transition-colors"
              >
                {t.companyName}
              </a>
            </h1>
            <p className="font-serif italic text-xl text-[#5B5955]">
              {t.subtitle}
            </p>
          </div>
          <div className="h-14 w-32 rounded-2xl border border-[#E5E2DC] bg-white px-3 py-2 flex items-center justify-center shrink-0 self-start sm:self-center">
            <img
              src="/assets/logos/windsupport.png"
              alt="Logo Wind Support NYC"
              className="max-h-full max-w-full object-contain"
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

        {/* Focus sur les deux courses */}
        <section className="space-y-5">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141517]">
              {t.racesTitle}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#5B5955]">
              {t.racesIntro}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {t.races.map((race) => (
              <article
                key={race.title}
                className="rounded-2xl border border-[#E5E2DC] bg-white p-6 space-y-3"
              >
                <h3 className="font-serif text-xl font-medium tracking-tight text-[#141517]">
                  {race.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#2C2B28]">
                  {race.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Skipper Lounge / South Street Seaport */}
        <section className="rounded-2xl border border-[#E5E2DC] bg-[#F2F0EC] p-6 md:p-8 space-y-4">
          <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141517]">
            {t.loungeTitle}
          </h2>
          {t.loungeParagraphs.map((p) => (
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
                      m.media.length > 1 || m.fullWidth
                        ? 'grid-cols-1 sm:grid-cols-2'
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
                          className="w-full h-auto rounded-lg"
                          onZoom={() =>
                            onOpenLightbox({
                              src: item.src,
                              alt: item.alt,
                              caption: item.caption,
                              subtitle: item.subtitle,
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
              {t.quoteOpen}
              <strong className="font-bold text-[#141517]">
                {t.quoteBold}
              </strong>
              {t.quoteMiddle}
              <strong className="font-bold text-[#141517]">
                {t.quoteEndBold}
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

        {/* Prev / Next Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('lacroix')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5E2DC] bg-white text-[#141517] px-4 py-2.5 text-sm font-medium hover:border-[#8E5D6E] hover:text-[#8E5D6E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t.prevLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('fms')}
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
