import { FormEvent, useState } from 'react';
import { ArrowLeft, FileText, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Language, PageId } from '../types';
import { NAV_LABELS } from '../data/portfolioData';

interface ContactPageProps {
  lang: Language;
  onNavigate: (page: PageId) => void;
  onOpenCv: () => void;
}

export function ContactPage({ lang, onNavigate, onOpenCv }: ContactPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const t =
    lang === 'en'
      ? {
          ch: 'Contact',
          title: 'Contact & Resume',
          sub: 'Available from April 2027 in product marketing, strategic marketing, or international communications.',
          btnCv: 'View Resume (PDF)',
          formTitle: 'Send a message',
          formSub:
            'Looking for a full-time role, graduation internship, or international collaboration?',
          lblName: 'Name & Company',
          phName: 'Your name',
          phEmail: 'name@company.com',
          phMsg: 'Your message...',
          btnSend: 'Send message',
          statusReady:
            'Message prepared — you can also email louise.bediou@efap.com directly.',
          openMail: 'Open in email app',
        }
      : {
          ch: 'Contact',
          title: 'Contact & CV',
          sub: 'Disponible à partir d’avril 2027 en marketing produit, marketing stratégique ou communication internationale.',
          btnCv: 'Consulter le CV (PDF)',
          formTitle: 'Envoyer un message',
          formSub:
            "Une opportunité de poste, de stage de fin d'études ou de collaboration internationale ?",
          lblName: 'Nom & Entreprise',
          phName: 'Votre nom',
          phEmail: 'nom@entreprise.com',
          phMsg: 'Votre message...',
          btnSend: 'Envoyer le message',
          statusReady:
            'Message préparé — vous pouvez aussi écrire directement à louise.bediou@efap.com.',
          openMail: 'Ouvrir dans votre messagerie',
        };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio] Contact — ${name.trim() || 'Nouveau message'}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim()} (${email.trim()})`
    );
    setSubmittedMailto(`mailto:louise.bediou@efap.com?subject=${subject}&body=${body}`);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="flex-1 bg-[#FAF9F6] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6 md:px-8 flex flex-col gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E5D6E] hover:text-[#744757] transition-colors self-start cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{NAV_LABELS[lang].backToHome}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="font-mono text-xs text-[#8E5D6E]">{t.ch}</span>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#141517] mt-1 text-balance">
                {t.title}
              </h1>
              <p className="text-sm sm:text-base text-[#5B5955] mt-2 leading-relaxed">
                {t.sub}
              </p>
            </div>

            <div className="bg-white border border-[#E5E2DC] rounded-2xl p-6 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#8E5D6E] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:louise.bediou@efap.com"
                  className="text-sm text-[#141517] hover:text-[#8E5D6E]"
                >
                  louise.bediou@efap.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#8E5D6E] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+33771784845"
                  className="font-mono text-sm text-[#141517] tabular-nums hover:text-[#8E5D6E]"
                >
                  +33 7 71 78 48 45
                </a>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[#8E5D6E] shrink-0" aria-hidden="true" />
                <span className="text-sm text-[#141517]">75015 Paris, France</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center gap-2 bg-[#8E5D6E] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#744757] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>{t.btnCv}</span>
              </button>
              <a
                href="https://www.linkedin.com/in/louise-bediou"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#E5E2DC] bg-white text-[#141517] px-5 py-2.5 rounded-lg text-sm font-medium hover:border-[#8E5D6E] hover:text-[#8E5D6E] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5E2DC] rounded-2xl p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium tracking-tight text-[#141517] mb-2">
              {t.formTitle}
            </h2>
            <p className="text-sm text-[#5B5955] mb-6">{t.formSub}</p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-medium text-[#141517]"
                  >
                    {t.lblName}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.phName}
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-2.5 text-[#141517] text-sm focus:border-[#8E5D6E] focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-medium text-[#141517]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t.phEmail}
                    className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-2.5 text-[#141517] text-sm focus:border-[#8E5D6E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="text-xs font-medium text-[#141517]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.phMsg}
                  className="rounded-lg border border-[#E5E2DC] bg-[#FAF9F6] px-3 py-2.5 text-[#141517] text-sm focus:border-[#8E5D6E] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <div className="flex flex-col gap-1">
                  {submittedMailto && (
                    <>
                      <span className="text-sm text-[#5B5955]">
                        {t.statusReady}
                      </span>
                      <a
                        href={submittedMailto}
                        className="text-xs font-medium text-[#8E5D6E] underline underline-offset-4 hover:text-[#744757]"
                      >
                        {t.openMail} →
                      </a>
                    </>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 bg-[#8E5D6E] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#744757] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.btnSend}</span>
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
