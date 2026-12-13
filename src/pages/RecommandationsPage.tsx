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
          rec2RolePrefix: 'Communications Officer · ',
          rec2Org: 'Foundation for the Memory of the Shoah',
        }
      : {
          title: 'Recommandations',
          sub: 'Témoignages de mes anciens maîtres de stages',
          rec2RolePrefix: 'Chargée de communication · ',
          rec2Org: 'Fondation pour la Mémoire de la Shoah',
        };

  const linkClass =
    'underline decoration-[#E5E2DC] underline-offset-4 hover:text-[#8E5D6E] hover:decoration-[#8E5D6E] transition-colors';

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
          <article className="flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 transition-shadow hover:border-[#8E5D6E]/50">
            <blockquote className="text-sm leading-relaxed text-[#2C2B28]">
              “Dès les premiers jours de son stage de 6 mois, Louise a cerné et pris en main ses missions avec beaucoup d'autonomie, dans un secteur nouveau pour elle, à savoir la presse et le marketing client. Elle est devenue très rapidement une membre à part entière de notre équipe marketing, sur qui nous pouvions compter. Vivacité, professionnalisme, proactivité, esprit d'équipe, capacités d'adaptation et d'analyse... nous l'aurions bien gardée à nos côtés comme cheffe de produit, je vous recommande vivement ce profil pépite !”
            </blockquote>
            <div className="mt-6 border-t border-[#E5E2DC] pt-4">
              <div className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                Solenn Bersauter
              </div>
              <div className="text-xs text-[#5B5955] mt-0.5">
                E-commerce / Marketing &amp; Communication Manager ·{' '}
                <a
                  href="https://www.la-croix.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  La Croix
                </a>{' '}
                (Bayard)
              </div>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 transition-shadow hover:border-[#8E5D6E]/50">
            <blockquote className="text-sm leading-relaxed text-[#2C2B28]">
              “Louise a fait son stage de première année à la Fondation pour la Mémoire de la Shoah. Elle a fait preuve d'une grande autonomie, d'esprit d'initiative, de capacités de travail et d'adaptation, tout en sachant s'intégrer à l'équipe dans la discrétion et la gentillesse. J'ai suivi son parcours remarquable et ne peux que la recommander dans le cadre de son insertion professionnelle.”
            </blockquote>
            <div className="mt-6 border-t border-[#E5E2DC] pt-4">
              <div className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                Isabelle Dubois
              </div>
              <div className="text-xs text-[#5B5955] mt-0.5">
                {t.rec2RolePrefix}
                <a
                  href="https://www.fondationshoah.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {t.rec2Org}
                </a>
              </div>
            </div>
          </article>

          <article className="md:col-span-2 flex flex-col justify-between rounded-2xl border border-[#E5E2DC] bg-white p-6 transition-shadow hover:border-[#8E5D6E]/50">
            <blockquote className="space-y-4 text-sm leading-relaxed text-[#2C2B28]">
              <p>
                “During four months in 2024, I worked closely with Louise Bediou on Wind Support’s New York programming around the New York Vendée, the final qualifying race for the Vendée Globe. I have worked with many interns over the years, and Louise is the best I have ever had.
              </p>
              <p>
                That assessment is about the breadth and quality of her contribution. Louise worked across marketing and publicity, but she also engaged with the business behind the project. She contributed ideas about business development, relationships, and how to position our work for different audiences. She understood that a strong program needs more than good promotion: its events, partnerships, communications, and guest experience have to work together. She did more than follow a plan. She spotted opportunities, contributed to conversations about the business's direction, and understood why decisions that looked small on paper could matter to a partner, a guest, or the project as a whole. She was willing to think through those larger questions and then help carry out the details.
              </p>
              <p>
                Our work moved among sailing, art, public programming, and high-profile events. We organized art openings, installations, lectures, and talks alongside a major international sporting event. Louise could help with the physical installation of artwork, then turn her attention to communications or the demands of an event. She was equally at ease with the behind-the-scenes work of an installation and the demands of a room full of discerning guests. She approached each task with the same seriousness. Her responsibilities were varied, often simultaneous, and rarely predictable; she met them with composure, initiative, and an exceptional work ethic. She arrived early, stayed late when the work required it, and took ownership of what needed to happen.
              </p>
              <p>
                I was particularly impressed by her ability to understand an audience before trying to speak to it. When I explained that materials for New York City called for one approach, while communications intended for a luxury-brand audience called for another, she grasped the distinction immediately. She could set aside assumptions, absorb the requirements of a new setting, and produce work appropriate to its tone and purpose. Her written English was exceptionally strong, clear, nuanced, and precise. She brought that judgment to social media, too. She understood it as a way to communicate deliberately with particular people, not simply as a place to publish content.
              </p>
              <p>
                Louise joined a demanding project and made herself useful from the moment she arrived. She brought original ideas, sound judgment, and the willingness to do the practical work behind them. I trusted her with real responsibility, and she repeatedly earned that trust. Any organization would be fortunate to have her. I recommend her without reservation.”
              </p>
            </blockquote>
            <div className="mt-6 border-t border-[#E5E2DC] pt-4">
              <div className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                Allicette Torres
              </div>
              <div className="text-xs text-[#5B5955] mt-0.5">
                Marketing Director | Founder &amp; Director | UN Representative ·{' '}
                <a
                  href="https://windsupport.nyc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Wind Support NYC
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
