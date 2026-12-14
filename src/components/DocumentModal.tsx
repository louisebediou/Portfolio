import { useEffect } from 'react';
import { Printer, X, Mail, Phone, MapPin, Award, Briefcase, GraduationCap } from 'lucide-react';
import { Language } from '../types';
import { IMAGES } from '../data/portfolioData';
import { PortfolioImage } from './PortfolioImage';

export type ActiveDocumentModal = 'cv' | 'proclamation' | null;

interface DocumentModalProps {
  modal: ActiveDocumentModal;
  lang: Language;
  onClose: () => void;
}

export function DocumentModal({ modal, lang, onClose }: DocumentModalProps) {
  useEffect(() => {
    if (!modal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modal, onClose]);

  if (!modal) return null;

  if (modal === 'proclamation') {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/80 backdrop-blur-xs p-4 md:p-8"
        role="dialog"
        aria-modal="true"
        aria-label="Wind Support Day Proclamation"
        onClick={onClose}
      >
        <div
          className="relative max-w-4xl w-full bg-[#FAF9F6] border border-[#E5E2DC] rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5E2DC] bg-white">
            <div>
              <p className="font-mono text-xs text-[#8E5D6E]">
                {lang === 'en' ? 'April 4, 2024 · New York City' : '4 avril 2024 · New York City'}
              </p>
              <h3 className="font-serif text-lg font-medium tracking-tight text-[#141517]">
                {lang === 'en'
                  ? 'Press Release · Mayor Eric Adams Proclamation'
                  : 'Communiqué · Proclamation Maire Eric Adams'}
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close' : 'Fermer'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E2DC] text-[#141517] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6 bg-white">
            <div className="md:col-span-6">
              <PortfolioImage
                src={IMAGES.wsPressRelease}
                alt="Press Release — Wind Support NYC Receives Commendation from Mayor Eric Adams"
                fallbackTitle="Press Release · Mayor Eric Adams Proclamation"
                className="w-full rounded-xl border border-[#E5E2DC] object-contain"
              />
            </div>
            <div className="md:col-span-6 flex flex-col gap-4">
              <span className="font-mono text-xs uppercase tracking-wider text-[#8E5D6E]">
                {lang === 'en' ? 'Institutional & Press Relations' : 'Relations Presse & Institutionnelles'}
              </span>
              <h4 className="font-serif text-2xl font-medium tracking-tight text-[#141517]">
                {lang === 'en'
                  ? 'City of New York proclaims « Wind Support Day »'
                  : 'La Ville de New York proclame le « Wind Support Day »'}
              </h4>
              <p className="text-sm leading-relaxed text-[#2C2B28]">
                {lang === 'en'
                  ? 'Drafted the official press release and institutional outreach materials accompanying NYC Mayor Eric Adams’ Commendation celebrating Wind Support’s cultural and maritime programming at South Street Seaport ahead of The Transat CIC and the New York Vendée.'
                  : 'Rédaction du communiqué de presse officiel et des supports institutionnels accompagnant la Commendation du Maire de New York Eric Adams, saluant la programmation maritime et culturelle de Wind Support à South Street Seaport en amont de The Transat CIC et de la New York Vendée.'}
              </p>
              <div className="border-t border-[#E5E2DC] pt-4 text-sm text-[#5B5955] space-y-1.5">
                <p>
                  <strong className="font-semibold text-[#141517]">
                    {lang === 'en' ? 'Organization:' : 'Organisation :'}
                  </strong>{' '}
                  Wind Support NYC · Skipper Lounge
                </p>
                <p>
                  <strong className="font-semibold text-[#141517]">
                    {lang === 'en' ? 'Role:' : 'Rôle :'}
                  </strong>{' '}
                  {lang === 'en'
                    ? 'Marketing & Events Assistant Intern'
                    : 'Stagiaire assistante marketing & événementiel'}
                </p>
                <p>
                  <strong className="font-semibold text-[#141517]">
                    {lang === 'en' ? 'Location:' : 'Lieu :'}
                  </strong>{' '}
                  South Street Seaport, Manhattan, NY
                </p>
              </div>
              <div className="pt-2">
                <a
                  href={IMAGES.wsProclamationPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#8E5D6E] text-white px-4 py-2.5 text-xs font-medium hover:bg-[#744757] transition-colors"
                >
                  {lang === 'en' ? 'Open original PDF' : 'Ouvrir le PDF original'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141517]/80 backdrop-blur-xs p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae — Louise Bediou"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl w-full bg-[#FAF9F6] border border-[#E5E2DC] rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="no-print flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E5E2DC] bg-white">
          <div>
            <p className="font-mono text-xs text-[#8E5D6E]">
              Curriculum Vitae · EFAP Paris
            </p>
            <h3 className="font-serif text-lg font-medium tracking-tight text-[#141517]">
              Louise Bediou — {lang === 'en' ? 'Resume' : 'CV Officiel'}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 bg-[#8E5D6E] text-white px-4 py-2 rounded-lg text-xs font-medium hover:bg-[#744757] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{lang === 'en' ? 'Print / Save PDF' : 'Imprimer / PDF'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'en' ? 'Close' : 'Fermer'}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#E5E2DC] text-[#141517] hover:bg-[#F2F0EC] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 md:p-10 bg-white text-[#141517] space-y-8">
          <div className="border-b border-[#E5E2DC] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="font-serif text-3xl font-medium tracking-tight text-[#141517]">
                Louise Bediou
              </h2>
              <p className="font-serif italic text-xl text-[#8E5D6E] mt-0.5">
                {lang === 'en'
                  ? 'Product Marketing, Strategic Marketing & International Communications'
                  : 'Marketing Produit, Marketing Stratégique & Communication Internationale'}
              </p>
              <p className="text-sm text-[#5B5955] mt-2">
                {lang === 'en'
                  ? '5th-year student at EFAP Paris (100% English track) · Available from April 2027'
                  : 'Étudiante en 5ème année à l’EFAP Paris (parcours 100 % en anglais) · Disponible à partir d’avril 2027'}
              </p>
            </div>
            <div className="flex flex-col gap-1.5 text-sm text-[#5B5955]">
              <span className="inline-flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#8E5D6E]" aria-hidden="true" />
                louise.bediou@efap.com
              </span>
              <span className="inline-flex items-center gap-2 font-mono tabular-nums">
                <Phone className="w-3.5 h-3.5 text-[#8E5D6E]" aria-hidden="true" />
                +33 7 71 78 48 45
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#8E5D6E]" aria-hidden="true" />
                75015 Paris, France
              </span>
            </div>
          </div>

          <section className="space-y-4">
            <h3 className="flex items-center gap-2 font-serif text-lg font-medium text-[#141517] border-b border-[#E5E2DC] pb-2">
              <Briefcase className="w-4 h-4 text-[#8E5D6E]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Professional Experience' : 'Expériences Professionnelles'}</span>
            </h3>
            <div className="space-y-4">
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <h4 className="font-semibold text-sm text-[#141517]">
                    {lang === 'en'
                      ? 'Marketing Assistant Intern — La Croix · Bayard Group'
                      : 'Stagiaire assistante marketing — La Croix · Groupe Bayard'}
                  </h4>
                  <span className="font-mono text-xs text-[#8E5D6E]">
                    {lang === 'en' ? 'Jan – Jun 2026 · Paris' : 'Jan – Juin 2026 · Paris'}
                  </span>
                </div>
                <p className="text-sm text-[#5B5955] mt-1 leading-relaxed">
                  {lang === 'en'
                    ? '360° acquisition & retention campaigns (170K+ email recipients on Adobe Campaign, 60+ design briefs), A/B testing, Tableau dashboards, Poool paywalls & landing pages, Sylius e-commerce, and monthly sales team meetings.'
                    : 'Campagnes 360° d’acquisition & fidélisation (170K+ destinataires sur Adobe Campaign, 60+ briefs créatifs), A/B tests, Tableau, paywalls Poool & landing pages, boutique Sylius et animation des réunions mensuelles commerciales.'}
                </p>
              </div>
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <h4 className="font-semibold text-sm text-[#141517]">
                    {lang === 'en'
                      ? 'Marketing & Events Assistant Intern — Wind Support'
                      : 'Stagiaire assistante marketing et événementiel — Wind Support'}
                  </h4>
                  <span className="font-mono text-xs text-[#8E5D6E]">
                    {lang === 'en' ? 'Jan – Apr 2024 · New York' : 'Jan – Avr 2024 · New York'}
                  </span>
                </div>
                <p className="text-sm text-[#5B5955] mt-1 leading-relaxed">
                  {lang === 'en'
                    ? 'Transat CIC & New York Vendée coordination, Skipper Lounge at South Street Seaport, NY Boat Show (FinS electric motor launch), Mayor Eric Adams Wind Support Day press release, social media & Brevo newsletter.'
                    : 'Accueil de la Transat CIC & New York Vendée, Skipper Lounge au South Street Seaport, New York Boat Show (lancement du moteur électrique FinS), communiqué Proclamation Eric Adams, réseaux sociaux & newsletter.'}
                </p>
              </div>
              <div>
                <div className="flex flex-wrap justify-between gap-2">
                  <h4 className="font-semibold text-sm text-[#141517]">
                    {lang === 'en'
                      ? 'Communications Assistant Intern — Foundation for the Memory of the Shoah'
                      : 'Stagiaire assistante communication — Fondation pour la Mémoire de la Shoah'}
                  </h4>
                  <span className="font-mono text-xs text-[#8E5D6E]">
                    {lang === 'en' ? 'Apr – Jun 2023 · Paris' : 'Avr – Juin 2023 · Paris'}
                  </span>
                </div>
                <p className="text-sm text-[#5B5955] mt-1 leading-relaxed">
                  {lang === 'en'
                    ? 'Ohme CRM selection, deployment & team training, unified contact database, Twitter & Instagram, Sendinblue/Brevo newsletter, website overhaul, and annual report documenting 374 supported projects.'
                    : 'Choix, déploiement du CRM Ohme et formation des équipes, base de contacts unique, animation Twitter & Instagram, newsletter Sendinblue/Brevo, refonte du site et rapport d’activité (374 projets).'}
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="flex items-center gap-2 font-serif text-lg font-medium text-[#141517] border-b border-[#E5E2DC] pb-2">
              <GraduationCap className="w-4 h-4 text-[#8E5D6E]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Education & Certificates' : 'Formation & Certificats'}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-[#5B5955]">
              <div>
                <p className="font-semibold text-[#141517]">
                  EFAP Paris (2022 – 2027)
                </p>
                <p>
                  {lang === 'en'
                    ? '100% English track · 5th year Strategic Communication & Marketing · Erasmus UMH (Elche) & IULM PAROLO Winner (Milan).'
                    : 'Parcours 100 % anglais · 5ème année Communication & Marketing Stratégique · Erasmus UMH (Elche) & Lauréate IULM PAROLO (Milan).'}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[#141517]">
                  {lang === 'en' ? 'Certificates & Honors' : 'Certificats & Distinctions'}
                </p>
                <p>
                  Columbia University — AI for Business (2026) · Inside LVMH Certificate (2025) · Baccalauréat Mention Très Bien (2022).
                </p>
              </div>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="flex items-center gap-2 font-serif text-lg font-medium text-[#141517] border-b border-[#E5E2DC] pb-2">
              <Award className="w-4 h-4 text-[#8E5D6E]" aria-hidden="true" />
              <span>{lang === 'en' ? 'Tools, Languages & Leadership' : 'Outils, Langues & Engagements'}</span>
            </h3>
            <p className="text-sm text-[#5B5955]">
              <strong className="font-semibold text-[#141517]">CRM & Data:</strong> Adobe Campaign, Mailrose, Tableau, Poool, Sylius, Qualifio, Marfeel, CUE, Bitly, GitLab, Ohme, Brevo.
            </p>
            <p className="text-sm text-[#5B5955]">
              <strong className="font-semibold text-[#141517]">
                {lang === 'en' ? 'Languages:' : 'Langues :'}
              </strong>{' '}
              {lang === 'en'
                ? 'French & English (fluent) · German & Spanish (intermediate).'
                : 'Français & Anglais (courant) · Allemand & Espagnol (intermédiaire).'}
            </p>
            <p className="text-sm text-[#5B5955]">
              <strong className="font-semibold text-[#141517]">
                {lang === 'en' ? 'Leadership:' : 'Engagements :'}
              </strong>{' '}
              Chance Collective EMEA Ambassador (Google.org), FDNU, Vice-President ASAP (BDE EDH), ESCAL Morocco.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
