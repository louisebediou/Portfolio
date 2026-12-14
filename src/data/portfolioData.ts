import { Language, PageId } from '../types';

export const IMAGES = {
  portrait: '/assets/aistudio/PortraitLouise_d43eab14.JPG',
  laCroixLanding: '/assets/aistudio/Landing_page_la_croix_bbd343e2.png',
  laCroixBriefs: '/assets/aistudio/_60_briefs_graphistes_La_Croix_c008e288.png',
  laCroixKpis: '/assets/aistudio/KPIs_emails_La_Croix_c4e8a0cb.png',
  laCroixBundle: '/assets/aistudio/Offre_bundle_-_La_Croix_L_Hebdo_727edfe5.png',
  laCroixPrimo: '/assets/aistudio/Offre_primo_La_Croix_b038850c.png',
  laCroixEssentiel: '/assets/aistudio/Offre_essentiel_La_Croix_756d2776.jpg',
  laCroixProg: '/assets/aistudio/IMG_6470_836c956f.jpg',
  wsNl1: '/assets/aistudio/Newsletter_Wind_Support_1_eb750720.png',
  wsNl2: '/assets/aistudio/Newsletter_Wind_Support_2_0b14d049.png',
  wsPoster: '/assets/aistudio/Poster-Planning-SKIPPER-LOUNGE_d2bc00bc.png',
  wsRoadbook: '/assets/aistudio/roadbook_Wind_Support_ade671bd.png',
  wsPressRelease: '/assets/aistudio/Commendation_Eric_Adams_page1.png',
  wsProclamation: '/assets/aistudio/Proclamation_eec6c7ea.jpg',
  wsProclamationPdf:
    '/assets/aistudio/Commendation_from_the_Mayor_Eric_Adams_of_New_York_City-2_17f68a52.pdf',
  fmsFront: '/assets/aistudio/fms_front_cover.png',
  fmsBack: '/assets/aistudio/fms_back_cover.png',
  chanceCollective: '/assets/aistudio/Chance_d520b28f.jpg',
  fdnuLogo: '/assets/aistudio/FDNU_fd46f5d6.jpg',
};

export const PAGE_TITLES: Record<PageId, Record<Language, string>> = {
  home: {
    fr: 'Louise Bediou — Accueil · Portfolio Marketing & Communication',
    en: 'Louise Bediou — Home · Marketing & Communications Portfolio',
  },
  lacroix: {
    fr: 'Louise Bediou — La Croix / Groupe Bayard (Paris, 2026)',
    en: 'Louise Bediou — La Croix / Bayard Group (Paris, 2026)',
  },
  windsupport: {
    fr: 'Louise Bediou — Wind Support NYC (New York, 2024)',
    en: 'Louise Bediou — Wind Support NYC (New York, 2024)',
  },
  fms: {
    fr: 'Louise Bediou — Fondation pour la Mémoire de la Shoah (Paris, 2023)',
    en: 'Louise Bediou — Foundation for the Memory of the Shoah (Paris, 2023)',
  },
  formation: {
    fr: 'Louise Bediou — Formation & Certificats',
    en: 'Louise Bediou — Education & Certificates',
  },
  engagements: {
    fr: 'Louise Bediou — Engagements & Leadership',
    en: 'Louise Bediou — Engagement & Leadership',
  },
  recommandations: {
    fr: 'Louise Bediou — Recommandations',
    en: 'Louise Bediou — Recommendations',
  },
  contact: {
    fr: 'Louise Bediou — Contact & Curriculum Vitae',
    en: 'Louise Bediou — Contact & Resume',
  },
};

export const NAV_LABELS = {
  fr: {
    home: 'Accueil',
    experiences: 'Expériences professionnelles',
    lacroix: 'La Croix · 2026',
    windsupport: 'Wind Support · 2024',
    fms: 'Fondation Shoah · 2023',
    engagements: 'Engagements associatifs',
    formation: 'Formation',
    recommandations: 'Recommandations',
    contact: 'Me contacter',
    contactNav: 'Contact & CV',
    backToHome: "Retour à l'accueil",
  },
  en: {
    home: 'Home',
    experiences: 'Professional Experiences',
    lacroix: 'La Croix · 2026',
    windsupport: 'Wind Support · 2024',
    fms: 'FMS · 2023',
    engagements: 'Community Engagements',
    formation: 'Education',
    recommandations: 'Recommendations',
    contact: 'Contact me',
    contactNav: 'Contact & Resume',
    backToHome: 'Back to overview',
  },
};

export const FOOTER_COPY = {
  fr: {
    title: 'Contact & Curriculum Vitae',
    sub: 'Disponible à partir d’avril 2027 en marketing produit, marketing stratégique ou communication internationale.',
    cv: 'Consulter le CV (PDF)',
  },
  en: {
    title: 'Contact & Resume',
    sub: 'Available from April 2027 in product marketing, strategic marketing, or international communications.',
    cv: 'View Resume (PDF)',
  },
};

export const HOME_COPY = {
  fr: {
    heroSub:
      'Étudiante en 5ème année à l’EFAP Paris (parcours 100 % en anglais), Louise allie pilotage de campagnes 360°, stratégie de marque et expérience internationale entre Paris, New York, Milan et Elche. Disponible à partir d’avril 2027.',
    heroCtaExp: 'Découvrir les stages',
    heroCtaContact: 'Contact & CV',
    strip: [
      'Marketing 360°',
      'Stratégie de marque & CRM',
      'Data & A/B Testing',
      'Événementiel International',
      'Communication',
    ],
    manifBody:
      'Ayant grandi en Suisse alémanique et vécu dans quatre pays, j’ai pris conscience qu’un marketing pertinent repose sur une compréhension fine de son public et de ses habitudes culturelles. Forte d’expériences à Paris et à New York au sein de médias, de fondations et d’équipes internationales, j’aspire à piloter des campagnes produits porteuses de sens et d’impact.',
    kpis: [
      {
        value: '3',
        label: "Stages réalisés, + d'1 an d'expérience cumulée",
        detail:
          'À Paris et New York · La Croix, Wind Support & La Fondation pour la Mémoire de la Shoah',
      },
      {
        value: '5',
        label: 'Engagements associatifs',
        detail:
          'Chance, Escal, ASAP, FDNU & Association des Descendants des Médaillés de la Résistance',
      },
      {
        value: '4',
        label: 'Pays de résidence',
        detail: 'France, États-Unis, Suisse, Espagne',
      },
      {
        value: '4',
        label: 'Langues pratiquées',
        detail: 'Français & Anglais courant · Allemand et Espagnol intermédiaire.',
      },
    ],
    browseTitle: 'Parcourir le portfolio',
    browseSub:
      'Accédez directement à chaque stage et chapitre du parcours de Louise.',
    seePage: 'Voir la page →',
    chapters: [
      {
        id: 'lacroix' as PageId,
        eyebrow: '01 / Stage · Paris, Jan – Juin 2026',
        title: 'La Croix · Groupe Bayard',
        body: 'Campagnes 360°, CRM (170K+ destinataires), A/B tests, paywalls Poool, boutique Sylius et animation commerciale.',
      },
      {
        id: 'windsupport' as PageId,
        eyebrow: '02 / Stage · New York, Jan – Avr 2024',
        title: 'Wind Support NYC',
        body: 'Transat CIC & New York Vendée, Skipper Lounge au South Street Seaport, NY Boat Show (FinS) et Proclamation Eric Adams.',
      },
      {
        id: 'fms' as PageId,
        eyebrow: '03 / Stage · Paris, Avr – Juin 2023',
        title: 'Fondation pour la Mémoire de la Shoah',
        body: 'Choix et déploiement du CRM Ohme avec formation des équipes, réseaux sociaux, Brevo, site web et rapport d’activité.',
      },
      {
        id: 'formation' as PageId,
        eyebrow: '04 / Formation',
        title: 'Formation & Certificats',
        body: 'EFAP Paris (100 % en anglais), échanges à Elche (UMH) et Milan (IULM), Columbia University et Inside LVMH.',
      },
      {
        id: 'engagements' as PageId,
        eyebrow: '05 / Engagements',
        title: 'Engagements associatifs',
        body: 'Chance Collective (Google.org), Vice-présidente ASAP (BDE EDH), Escal Maroc, FDNU et devoir de mémoire.',
      },
      {
        id: 'recommandations' as PageId,
        eyebrow: '06 / Recommandations',
        title: 'Recommandations',
        body: 'Témoignages de Solenn Bersauter (Bayard), Allicette Torres (Wind Support NYC) et Isabelle Dubois (FMS).',
      },
    ],
  },
  en: {
    heroSub:
      '5th-year student at EFAP Paris (100% English track), I combine 360° campaign management, brand strategy, and international experience across Paris, New York, Milan, and Elche. Available from April 2027.',
    heroCtaExp: 'Explore internships',
    heroCtaContact: 'Contact & Resume',
    strip: [
      '360° Marketing',
      'Brand Strategy & CRM',
      'Data & A/B Testing',
      'International Events',
      'Communication',
    ],
    manifBody:
      'Having grown up in German-speaking Switzerland and lived in four countries, I realized that relevant marketing relies on a deep understanding of its audience and cultural habits. With experience in Paris and New York across media, foundations, and international teams, I aim to lead meaningful, high-impact product campaigns.',
    kpis: [
      {
        value: '3',
        label: 'Internships completed, 1+ year of combined experience',
        detail:
          'In Paris & New York · La Croix, Wind Support & Foundation for the Memory of the Shoah',
      },
      {
        value: '5',
        label: 'Community & leadership engagements',
        detail:
          'Chance, Escal, ASAP, FDNU & Association of Descendants of Resistance Medalists',
      },
      {
        value: '4',
        label: 'Countries lived in',
        detail: 'France, United States, Switzerland, Spain',
      },
      {
        value: '4',
        label: 'Languages spoken',
        detail: 'French & English fluent · German & Spanish intermediate.',
      },
    ],
    browseTitle: 'Explore the portfolio',
    browseSub:
      "Jump directly to each internship case study and chapter of Louise's background.",
    seePage: 'View page →',
    chapters: [
      {
        id: 'lacroix' as PageId,
        eyebrow: '01 / Internship · Paris, Jan – Jun 2026',
        title: 'La Croix · Bayard Group',
        body: '360° campaigns, CRM (170K+ recipients), A/B testing, Poool paywalls, Sylius e-commerce, and sales coordination.',
      },
      {
        id: 'windsupport' as PageId,
        eyebrow: '02 / Internship · New York, Jan – Apr 2024',
        title: 'Wind Support NYC',
        body: 'Transat CIC & New York Vendée, Skipper Lounge at South Street Seaport, NY Boat Show (FinS), and Mayor Eric Adams Proclamation.',
      },
      {
        id: 'fms' as PageId,
        eyebrow: '03 / Internship · Paris, Apr – Jun 2023',
        title: 'Foundation for the Memory of the Shoah',
        body: 'CRM selection & deployment (Ohme) with team training, social media, Brevo newsletter, website overhaul, and 374-project report.',
      },
      {
        id: 'formation' as PageId,
        eyebrow: '04 / Education',
        title: 'Education & Certificates',
        body: 'EFAP Paris (100% English track), exchanges in Elche (UMH) and Milan (IULM), Columbia University, and Inside LVMH.',
      },
      {
        id: 'engagements' as PageId,
        eyebrow: '05 / Engagements',
        title: 'Community Engagements',
        body: 'Chance Collective (Google.org), Vice-President ASAP (Student Union), Escal Morocco, FDNU, and remembrance.',
      },
      {
        id: 'recommandations' as PageId,
        eyebrow: '06 / Recommendations',
        title: 'Recommendations',
        body: 'Endorsements from Solenn Bersauter (Bayard), Allicette Torres (Wind Support NYC), and Isabelle Dubois (FMS).',
      },
    ],
  },
};
