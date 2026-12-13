import { useEffect, useState } from 'react';
import { Language, LightboxMedia, PageId } from './types';
import { PAGE_TITLES } from './data/portfolioData';
import { Layout } from './components/Layout';
import { LightboxModal } from './components/LightboxModal';
import { ActiveDocumentModal, DocumentModal } from './components/DocumentModal';
import { HomePage } from './pages/HomePage';
import { LaCroixPage } from './pages/LaCroixPage';
import { WindSupportPage } from './pages/WindSupportPage';
import { FmsPage } from './pages/FmsPage';
import { FormationPage } from './pages/FormationPage';
import { EngagementsPage } from './pages/EngagementsPage';
import { RecommandationsPage } from './pages/RecommandationsPage';
import { ContactPage } from './pages/ContactPage';

const VALID_PAGES: PageId[] = [
  'home',
  'lacroix',
  'windsupport',
  'fms',
  'formation',
  'engagements',
  'recommandations',
  'contact',
];

function getInitialPage(): PageId {
  const raw = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (raw === 'recommendations' || raw === 'recommandations') return 'recommandations';
  if (raw === 'la-croix' || raw === 'lacroix') return 'lacroix';
  if (raw === 'wind-support' || raw === 'windsupport') return 'windsupport';
  if (raw === 'fms') return 'fms';
  if (raw === 'education' || raw === 'formation') return 'formation';
  if (raw === 'engagements') return 'engagements';
  if (raw === 'contact') return 'contact';
  return VALID_PAGES.includes(raw as PageId) ? (raw as PageId) : 'home';
}

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('portfolio_lang_v2');
    return saved === 'fr' ? 'fr' : 'en';
  } catch {
    return 'en';
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [lang, setLang] = useState<Language>(getInitialLanguage);
  const [lightboxMedia, setLightboxMedia] = useState<LightboxMedia | null>(null);
  const [docModal, setDocModal] = useState<ActiveDocumentModal>(null);

  useEffect(() => {
    const onHashChange = () => {
      setActivePage(getInitialPage());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PAGE_TITLES[activePage][lang];
    try {
      localStorage.setItem('portfolio_lang_v2', lang);
    } catch {
      // ignore storage errors
    }
  }, [activePage, lang]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Layout
        activePage={activePage}
        lang={lang}
        onNavigate={handleNavigate}
        onToggleLang={setLang}
        onOpenCv={() => setDocModal('cv')}
      >
        {activePage === 'home' && (
          <HomePage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenLightbox={setLightboxMedia}
          />
        )}
        {activePage === 'lacroix' && (
          <LaCroixPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenLightbox={setLightboxMedia}
          />
        )}
        {activePage === 'windsupport' && (
          <WindSupportPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenLightbox={setLightboxMedia}
            onOpenProclamation={() => setDocModal('proclamation')}
          />
        )}
        {activePage === 'fms' && (
          <FmsPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenLightbox={setLightboxMedia}
          />
        )}
        {activePage === 'formation' && (
          <FormationPage lang={lang} onNavigate={handleNavigate} />
        )}
        {activePage === 'engagements' && (
          <EngagementsPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenLightbox={setLightboxMedia}
          />
        )}
        {activePage === 'recommandations' && (
          <RecommandationsPage lang={lang} onNavigate={handleNavigate} />
        )}
        {activePage === 'contact' && (
          <ContactPage
            lang={lang}
            onNavigate={handleNavigate}
            onOpenCv={() => setDocModal('cv')}
          />
        )}
      </Layout>

      <LightboxModal
        media={lightboxMedia}
        lang={lang}
        onClose={() => setLightboxMedia(null)}
      />

      <DocumentModal
        modal={docModal}
        lang={lang}
        onClose={() => setDocModal(null)}
      />
    </>
  );
}
