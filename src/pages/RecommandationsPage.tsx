import { ArrowLeft } from 'lucide-react';
import { Language, PageId } from '../types';
import { NAV_LABELS } from '../data/portfolioData';

interface RecommandationsPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
}

export function RecommandationsPage({
  lang,
  onNavigate,
}: RecommandationsPageProps) {
  const t =
    lang === 'en'
      ? {
          title: 'Recommendations',
          sub: 'Testimonials from my former internship supervisors.',
          rec1RolePrefix: 'E-commerce / Marketing & Communication Manager · ',
          rec1OrgSuffix: '(Bayard Group)',
          rec2RolePrefix: 'Communications Officer · ',
          rec2Org: 'Foundation for the Memory of the Shoah',
          rec3RolePrefix:
            'Marketing Director | Founder & Director | UN Representative · ',
        }
      : {
          title: 'Recommandations',
          sub: 'Témoignages de mes anciens maîtres de stages',
          rec1RolePrefix: 'E-commerce / Marketing & Communication Manager · ',
          rec1OrgSuffix: '(Groupe Bayard)',
          rec2RolePrefix: 'Chargée de communication · ',
          rec2Org: 'Fondation pour la Mémoire de la Shoah',
          rec3RolePrefix:
            "Directrice marketing | Fondatrice & Directrice | Représentante auprès de l'ONU · ",
        };

  const linkClass =
    'underline decoration-[#E5E2DC] underline-offset-4 hover:text-[#8E5D6E] hover:decoration-[#8E5D6E] transition-colors';
  const boldClass = 'font-bold text-[#141517]';
  const handClass = 'text-sm leading-relaxed text-[#2C2B28]';

  return (
    <div className="flex-1 bg-[#FAF9F6] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-8">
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
            <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141517] text-balance">
              {t.title}
            </h1>
            <p className="mt-2 text-sm text-[#5B5955]">{t.sub}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 md:p-7 transition-shadow hover:border-[#8E5D6E]/50">
            {lang === 'en' ? (
              <blockquote className={handClass}>
                “From the very first days of her 6-month internship, Louise grasped and took ownership of her responsibilities with great autonomy, in a sector that was brand new to her—namely press publishing and customer marketing. She very quickly became a full-fledged member of our marketing team, someone we could truly rely on. Sharpness, professionalism, proactivity, team spirit, adaptability, and analytical skills...{' '}
                <strong className={boldClass}>
                  we would gladly have kept her alongside us as a product manager—I wholeheartedly recommend this standout talent!”
                </strong>
              </blockquote>
            ) : (
              <blockquote className={handClass}>
                “Dès les premiers jours de son stage de 6 mois, Louise a cerné et pris en main ses missions avec beaucoup d’autonomie, dans un secteur nouveau pour elle, à savoir la presse et le marketing client. Elle est devenue très rapidement une membre à part entière de notre équipe marketing, sur qui nous pouvions compter. Vivacité, professionnalisme, proactivité, esprit d’équipe, capacités d’adaptation et d’analyse...{' '}
                <strong className={boldClass}>
                  nous l’aurions bien gardée à nos côtés comme cheffe de produit, je vous recommande vivement ce profil pépite !”
                </strong>
              </blockquote>
            )}
            <div className="mt-6 border-t border-[#E5E2DC] pt-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                  Solenn Bersauter
                </div>
                <div className="text-xs text-[#5B5955] mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  <span>{t.rec1RolePrefix}</span>
                  <a
                    href="https://www.la-croix.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    La Croix
                  </a>
                  <span>{t.rec1OrgSuffix}</span>
                  <span className="inline-flex items-center gap-1.5 ml-1">
                    <span className="h-6 w-14 rounded border border-[#E5E2DC] bg-white px-1.5 py-0.5 inline-flex items-center justify-center">
                      <img
                        src="/assets/logos/lacroix.svg"
                        alt="Logo La Croix"
                        className="max-h-full max-w-full object-contain"
                      />
                    </span>
                    <span className="h-6 w-14 rounded border border-[#E5E2DC] bg-white px-1.5 py-0.5 inline-flex items-center justify-center">
                      <img
                        src="/assets/logos/bayard.svg"
                        alt="Logo Groupe Bayard"
                        className="max-h-full max-w-full object-contain"
                      />
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 md:p-7 transition-shadow hover:border-[#8E5D6E]/50">
            {lang === 'en' ? (
              <blockquote className={handClass}>
                “Louise completed her first-year internship at the Foundation for the Memory of the Shoah. She demonstrated strong autonomy, initiative, work ethic, and adaptability, while integrating seamlessly into the team with discretion and kindness.{' '}
                <strong className={boldClass}>
                  I have followed her remarkable journey and can only recommend her as she steps into her professional career.
                </strong>
                ”
              </blockquote>
            ) : (
              <blockquote className={handClass}>
                “Louise a fait son stage de première année à la Fondation pour la Mémoire de la Shoah. Elle a fait preuve d’une grande autonomie, d’esprit d’initiative, de capacités de travail et d’adaptation, tout en sachant s’intégrer à l’équipe dans la discrétion et la gentillesse.{' '}
                <strong className={boldClass}>
                  J’ai suivi son parcours remarquable et ne peux que la recommander dans le cadre de son insertion professionnelle.
                </strong>
                ”
              </blockquote>
            )}
            <div className="mt-6 border-t border-[#E5E2DC] pt-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                  Isabelle Dubois
                </div>
                <div className="text-xs text-[#5B5955] mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  <span>{t.rec2RolePrefix}</span>
                  <a
                    href="https://www.fondationshoah.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    {t.rec2Org}
                  </a>
                  <span className="h-6 w-6 rounded border border-[#E5E2DC] bg-white p-0.5 inline-flex items-center justify-center ml-1">
                    <img
                      src="/assets/logos/fms.png"
                      alt="Logo Fondation pour la Mémoire de la Shoah"
                      className="max-h-full max-w-full object-contain"
                    />
                  </span>
                </div>
              </div>
            </div>
          </article>

          <article className="md:col-span-2 flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 md:p-7 transition-shadow hover:border-[#8E5D6E]/50">
            {lang === 'en' ? (
              <blockquote className={`space-y-4 ${handClass}`}>
                <p>
                  “During four months in 2024, I worked closely with Louise Bediou on Wind Support’s New York programming around the New York Vendée, the final qualifying race for the Vendée Globe.{' '}
                  <strong className={boldClass}>
                    I have worked with many interns over the years, and Louise is the best I have ever had.
                  </strong>
                </p>
                <p>
                  That assessment is about the breadth and quality of her contribution. Louise worked across marketing and publicity, but she also engaged with the business behind the project. She contributed ideas about business development, relationships, and how to position our work for different audiences. She understood that a strong program needs more than good promotion: its events, partnerships, communications, and guest experience have to work together. She did more than follow a plan. She spotted opportunities, contributed to conversations about the business’s direction, and understood why decisions that looked small on paper could matter to a partner, a guest, or the project as a whole. She was willing to think through those larger questions and then help carry out the details.
                </p>
                <p>
                  Our work moved among sailing, art, public programming, and high-profile events. We organized art openings, installations, lectures, and talks alongside a major international sporting event. Louise could help with the physical installation of artwork, then turn her attention to communications or the demands of an event. She was equally at ease with the behind-the-scenes work of an installation and the demands of a room full of discerning guests. She approached each task with the same seriousness. Her responsibilities were varied, often simultaneous, and rarely predictable; she met them with composure, initiative, and an exceptional work ethic. She arrived early, stayed late when the work required it, and took ownership of what needed to happen.
                </p>
                <p>
                  I was particularly impressed by her ability to understand an audience before trying to speak to it. When I explained that materials for New York City called for one approach, while communications intended for a luxury-brand audience called for another, she grasped the distinction immediately. She could set aside assumptions, absorb the requirements of a new setting, and produce work appropriate to its tone and purpose. Her written English was exceptionally strong, clear, nuanced, and precise. She brought that judgment to social media, too. She understood it as a way to communicate deliberately with particular people, not simply as a place to publish content.
                </p>
                <p>
                  Louise joined a demanding project and made herself useful from the moment she arrived. She brought original ideas, sound judgment, and the willingness to do the practical work behind them. I trusted her with real responsibility, and she repeatedly earned that trust. Any organization would be fortunate to have her.{' '}
                  <strong className={boldClass}>I recommend her without hesitation.</strong>”
                </p>
              </blockquote>
            ) : (
              <blockquote className={`space-y-4 ${handClass}`}>
                <p>
                  « Pendant quatre mois en 2024, j’ai travaillé en étroite collaboration avec Louise Bediou sur la programmation new-yorkaise de Wind Support autour de la New York Vendée, la dernière course qualificative pour le Vendée Globe.{' '}
                  <strong className={boldClass}>
                    J’ai travaillé avec de nombreux stagiaires au fil des années, et Louise est la meilleure que j’aie jamais eue.
                  </strong>
                </p>
                <p>
                  Ce constat tient à l’ampleur et à la qualité de sa contribution. Louise a travaillé sur le marketing et la communication, mais elle s’est aussi impliquée dans les enjeux stratégiques du projet. Elle a apporté des idées sur le développement commercial, les relations partenaires et la manière de positionner notre action auprès de différents publics. Elle a compris qu’un programme réussi exige bien plus qu’une bonne promotion : événements, partenariats, communication et expérience des invités doivent fonctionner de concert. Elle ne s’est pas contentée d’exécuter un plan. Elle a su repérer des opportunités, enrichir les réflexions sur l’orientation du projet et saisir pourquoi des décisions en apparence mineures pouvaient compter pour un partenaire, un invité ou l’ensemble de l’initiative. Elle était prête à réfléchir à ces questions de fond, puis à en assurer concrètement la mise en œuvre jusque dans les moindres détails.
                </p>
                <p>
                  Notre activité naviguait entre voile, art, programmation culturelle et événements de premier plan. Nous organisions des vernissages, des installations, des conférences et des prises de parole en parallèle d’une grande compétition sportive internationale. Louise pouvait participer à l’installation physique d’œuvres d’art, puis se consacrer immédiatement à la communication ou aux exigences d’un événement. Elle était tout aussi à l’aise dans les coulisses d’un montage que face à une salle remplie d’invités exigeants. Elle abordait chaque tâche avec le même sérieux. Ses responsabilités étaient variées, souvent simultanées et rarement prévisibles ; elle y a fait face avec sang-froid, esprit d’initiative et une éthique de travail exceptionnelle. Elle arrivait tôt, restait tard lorsque la situation l’exigeait et assumait pleinement ce qui devait être fait.
                </p>
                <p>
                  J’ai été particulièrement impressionnée par sa capacité à comprendre un public avant de chercher à s’adresser à lui. Lorsque je lui ai expliqué que les supports destinés à la Ville de New York appelaient une approche, tandis que la communication à l’intention d’une maison de luxe en demandait une autre, elle a saisi la nuance immédiatement. Elle savait mettre de côté ses a priori, assimiler les codes d’un nouvel environnement et produire un travail parfaitement adapté à son ton et à son objectif. Son anglais écrit était d’une qualité remarquable : clair, nuancé et précis. Elle a également appliqué ce discernement aux réseaux sociaux, les envisageant comme un moyen de dialoguer de façon réfléchie avec des publics ciblés plutôt que comme un simple espace de publication.
                </p>
                <p>
                  Louise a rejoint un projet exigeant et s’est rendue utile dès son arrivée. Elle a apporté des idées originales, un jugement sûr et la volonté d’accomplir le travail concret nécessaire à leur réalisation. Je lui ai confié de véritables responsabilités, et elle s’est montrée à la hauteur à chaque étape. Toute organisation aurait beaucoup de chance de pouvoir compter sur elle.{' '}
                  <strong className={boldClass}>Je la recommande sans hésitation.</strong> »
                </p>
              </blockquote>
            )}
            <div className="mt-6 border-t border-[#E5E2DC] pt-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                  Allicette Torres
                </div>
                <div className="text-xs text-[#5B5955] mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-1">
                  <span>{t.rec3RolePrefix}</span>
                  <a
                    href="https://windsupport.nyc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Wind Support NYC
                  </a>
                  <span className="h-6 w-16 rounded border border-[#E5E2DC] bg-white px-1.5 py-0.5 inline-flex items-center justify-center ml-1">
                    <img
                      src="/assets/logos/windsupport.png"
                      alt="Logo Wind Support NYC"
                      className="max-h-full max-w-full object-contain"
                    />
                  </span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
