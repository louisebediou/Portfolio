import { Language, PageId } from '../types';

export const IMAGES = {
  portrait:
    'https://lh3.googleusercontent.com/aida/ALJJyrBqAeaCwWcqHTAn6wtKU63ou_9Dq9comnqT2jyqb02QRiumxGWtO506n5UsT30rYq1FfgC_bt-HbwbjxlF4SFnjNvZf9a8pa0e8kl6u7mKLvfqmC3xHi6cjtH6Ts4oqlyV3ugMlPqv0IcdPjAHHCpgsLmofVACW8jHFWuMf9zSjYFZnj3vCnFNjsQkCev7wYUz8JSkz7W7STqR3lNEjsu3dnd8u3N-SA834li9WfgeVyi09k_f38TZM',
  laCroixLanding:
    'https://lh3.googleusercontent.com/aida/ALJJyrCy_xw_jDr0dqqT4LHTmdrbA-Pigrkx80jwMFHMqAjAtaJagtG843xf6cbvFRaEFdoodlu8H-j3CM6YA_yrO2azllZIaaxwQwqWvOnR7oztMhribhnud1aKPFgMtGqMzanSu72F-J4IZcQr5zaBF8dLPuSyB_2WrtI9mSst3kIsO---Ukx76ijhuMxSr56tVCorNrjlS52ypxweYsh7TqLj6QwQMm7EqEckT63DZqVz0ziAJcD1CjSP8w',
  laCroixBriefs:
    'https://lh3.googleusercontent.com/aida/ALJJyrA9K_gHuRsfTr62PtsZb-iqmtkJu46Q4AUlob2-dUyTQuLRv-BxvfDmon6y8jOg1B0qsil01_hj-6fzduYxvWeuOPFIe6aog0rsEX90We9_mvCUqBimbjt89RgLNOePiYR82qxKtXngMTIdm5fm9Hnx7TSPAw1ZGWd1hlhfEllBwvhqBwnPPKZ__ecXBtByOF8sA9j2VdPI1sGY3HqfaWkn-4SzBUTC34LjcXNhewBqSqBfiqawbBT-LQ',
  laCroixKpis:
    'https://lh3.googleusercontent.com/aida/ALJJyrBFmiPN9iIqGKTNAlGPUUv0P9o3jlmy8VxkLoKs5upRlrDW8F2dDD1dBL9f1SKW29_kQ5BwX2z4jUR1ARgxNL60dNvXXygSYtz2UwaS2876vTS2pr_lrLbse1Qh5NeussbyygkvHJunzHmv4HWDdAndKrN-PIawlWf-CSz8Ez_uZvxxJtiWA79WBJFqLgZQPNS9iXA1zh_YqQLHW-X2CfGvN7t9QcXbZ6YaPfWQfCQ0R61TyuFLZADqew',
  laCroixBundle:
    'https://lh3.googleusercontent.com/aida/ALJJyrBR5pFw9TMz_69vYSwXpWeMNKh08YbbkE4aXf8mcBOxiaBSEhcto7Z232t5UpFuvcQExbGwj9A4PsPC95OfUZg9IobKNs9EZyy9ewNHounbxSf9gtfGt95yUQKv1EG4mEBGqzVqNOvwfeRXs3IjTYaxsUzscu8dRSE2kkOTjGo5-jm7kDfTFrK5jRbAFfsEm4cNF2z_cByaMNUqfegykgE_Ci590ZOeHJD9s9XrGpt5uVlAkUyfj8HflA',
  laCroixPrimo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDkmUTANnwx0qMRvWMwgy9BCfxSNFzxiOO0Yhx3CDhHxEfX78k6ficH8hoTeohfpYZSwfTVuyCVKpTS6LOmOk9siZdI_sK1SGmYUCVUXY87YeefHzax9213CIPgglI4ntdTX9_yqAo0vmfRyXMyYXuFVb6YrWDn9Yc6I61o57j8MhVqXVoJ3S5wM-jSvniSqC_G75FT3rbDWfP00O4xfwC0OzF0ZEt-lpbDpmMEL4cdmOepaT6X-LWpbg',
  laCroixEssentiel:
    'https://lh3.googleusercontent.com/aida/ALJJyrAyWGq11oE8LpzOfLwU0m7HGtgMtfBWkT1iwvdUGByTW3V61MxdQBb3AGUKwvJKqzep8hW2dxv-18uFqcNhQw29PN015A-pOFXTPffvHMooBxEKmDXIAV6mH8g_CWk_yOaGDWMvxZ5Hq33eN_19FsmIqpTGqgNwi_T2LJB1AXJbfCBYYIrlt9y6Cq1nn3lFSxNGsubzfLZVQiMbu3mSLOHNTib3pLLlQ8NsGkQ3dM7eVpozBTN5Pvyb',
  wsNl1:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9El62DhHU8Zx0HYy8yZq1ibaTeMFZeCyjQiDFN3jFlarNgX7fpvEZu1fZjqknrfcOp8VeGlFOvnslJQ8sd93LiBoduLs8N-89OIfXNVGIFtESfunaKYlxfP4WDgvaKo_jsZy1TVOTIHguXKOKDbgHJBVNgUPVY5dAGKd5HDks1qTJGIRgaCjsxDfDmnDb19FzrXMj72buZ_QJWQTAFjA0XXHzOVXKaLRZwgFxWzPN4lxfz1-YqhlxzA',
  wsNl2:
    'https://lh3.googleusercontent.com/aida/ALJJyrD_avPUOt9ziK_5zoMezworUcFCoMeCywRrW8pByf8w5JLzA4KFoj-uRA2xFrM0jGzhCDxZ2QeSt6PEQhAMPYBMQKy6S8hS-ISK2wYHGnLGEPzzualzvbUMaKVAKJEtUmJSm1oEDszW78_uDcwUBRxPD17BeqKwyU_jjT8upC2GEfJJ71jKYVWfARkx6RSkus_b9L5mThJvfdvyS9aWifX9kwnHWhNG-MSwtZtMCxEjMMMRrIu2IYnP',
  wsPoster:
    'https://lh3.googleusercontent.com/aida/ALJJyrBrK5RDAYq16lEBqZUiQXDSUF83NIz9u9f3H9mI_x6nrI1y7277pVup6fGMxSoRcQY6AANI-sb78UnQUt1PfDQ_GAVLPlqfPm3v0qHXlmQ97D_4VrT7gwSVQeinVingiSuxwO6KYDrts9xOdVZS-DPwaFAnGpEmBXkDf5Ow8R1hAKCimYhm7Z6Ww7gxItLUMkeNWGGxJWa3VkKWdoeXLiEeBDhQKNx5w8xYjBnrMF2ymDB2X-6FV2xtEg',
  wsRoadbook:
    'https://lh3.googleusercontent.com/aida/ALJJyrA9hYm9rjIWHGTNXQdpbHWGK6cPBES-ZOtWgM0csmCbmkHLSHVXFJiYOxIx4tS9LZJv6MdP1q4MPu41Djhcx37jtPKtwEL7fqciLTrmq_nhDkDMvkHz2kfvNLeA2IKiCKiI33cRdn4brKXsQPcf9M1K37_QqUpNSrqIGqpZxu3mjHPKxWBwEDpzhu3zgeIJOg_U3_L0XzOI-7-YztLU1k7pbiJ7JpW09xjSHYGSsMTocVVXXzhpFXrpEw',
  wsProclamation:
    'https://lh3.googleusercontent.com/aida/ALJJyrB_bnhQEdVnwq0ETSkf362HSi7fGV4lMSsk2S3p14l29mNdsBKXxej5Ohnn_EP6oYX1IC38VJdjBV_4xur2InKPqLW8VV1BwUajZQ9dJ03hq-fi0dtKszWcAgdaGuaz4RUgyVrh8-6vgFD0j3TVKkxhkV9HhIaT6q_hl1T-Ko2exzDeuQugf1iNPl8UCaWQ1kPgyGrEsENpR-zV3rtF8PV34XgPeTH4uN36wnzX0MqDhi4OfL1JlmIToA',
  fmsFront:
    'https://lh3.googleusercontent.com/aida/ALJJyrDhtYpS6NSILLwvVXOlkbHecnzLNjtaphBtCVDTJozGwa0lNNvUHciC8o-Vv73naKjkfvcd5TJukHpoXmnmQoPkTjhKBffTsyTCF0oAcciceufQb_rtzeVInd7JR4aAxoWk03JfPjfTyHIiyHOMNlwdPYBRFLGszeDyU2HjWJVWivSHq7CydYiMGv3U4cVAtpbGbMjXm7WASrl_yeFJh7gAFT9LKktMU03h0Zdz2QaRc7R0oX6sMl_kTw',
  fmsBack:
    'https://lh3.googleusercontent.com/aida/ALJJyrBqLt4AhbsIQPTaIrt2RGC0wzopmwORtu9HfUtiZeC9Em9Q53VgtMVL9PDzj8MX8_ggCP_W6I9qQuJ_Pnr6kp4emoZWe9hDg0DfSTT5lewF4VIwgrY013xSpZkQ4EIAp_-TWwSb_lcfqCArLLr1ddwonydj-BIMj7Ezo7I_nRGQ89uJQjd6os95ln--TElKafO63Tteu53Rs8EFsdvBAZqlJkoaqedifjrzUgPVlcxdrlS6GdxZ10Dz',
  chanceCollective:
    'https://lh3.googleusercontent.com/aida/ALJJyrC0ZBYC-xjBIKAMUezc4wP1Kyt7F-gEKh6o_eY4HlEjzxrnpv2AzQ3WAgAR7R9zff5Ng614Vbe_z8FguDGg18GSqePJhgwHqml7HDDSTeMjcRITWfAC1d7beM0G_9TSwn0TO8WSimb2jQBiOVvlDCsGy8ZJV-QwnQbnPvIJAd67szQ9fHUTU5g68OHiu6-wSgSItxJD43k0o0B5PYJsRsWahsicKOflnLfCmWcbDvEedLHD097kAsfMVg',
  fdnuLogo:
    'https://lh3.googleusercontent.com/aida/ALJJyrDa8_hEdnn1pvl0Ih53F_SrmbDswke7Xtg5i3e4JtQDN-fk_6HPCetpmS8_fLkvXoF5dWOvqIILs-hsLBgjUSk-dRRzU-IJBWI_lcnZTjX3Qsly5-oXzRSgYwVVcVAQPR9ZqOvqFRcIVQoX7StGpMfH8iTLTm8YwJ5BfM-goEIrbEZEwb0wWvX8-DB-qko7zAjFQWPH-_Yu-a0wqwtsZv-Z38nhY71VerLoNJ86NAhddTQIVe-2gZ6XIA',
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
    experiences: 'Expériences',
    lacroix: 'La Croix · 2026',
    windsupport: 'Wind Support · 2024',
    fms: 'Fondation Shoah · 2023',
    formation: 'Formation',
    engagements: 'Engagements',
    recommandations: 'Recommandations',
    contact: 'Me contacter',
    contactNav: 'Contact & CV',
    backToHome: "Retour à l'accueil",
  },
  en: {
    home: 'Home',
    experiences: 'Experiences',
    lacroix: 'La Croix · 2026',
    windsupport: 'Wind Support · 2024',
    fms: 'FMS · 2023',
    formation: 'Education',
    engagements: 'Leadership',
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
    heroTitle: '« Le marketing, avec un regard international. »',
    heroSub:
      'Étudiante en 5ème année à l’EFAP Paris (parcours 100 % en anglais), Louise allie pilotage de campagnes 360°, stratégie de marque et expérience internationale entre Paris, New York, Milan et Elche. Disponible à partir d’avril 2027.',
    heroCtaExp: 'Découvrir les stages',
    heroCtaContact: 'Contact & CV',
    strip: [
      'Marketing 360°',
      'Stratégie de marque & CRM',
      'Data & A/B Testing',
      'Événementiel International',
      'Paris · New York · Milan · Elche',
    ],
    manifTitle: 'Un marketing pensé pour les marchés internationaux.',
    manifSub: 'pour transformer chaque nuance culturelle en levier de croissance',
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
    heroTitle: '« Marketing, through an international lens. »',
    heroSub:
      '5th-year student at EFAP Paris (100% English track), Louise combines 360° campaign management, brand strategy, and international experience across Paris, New York, Milan, and Elche. Available from April 2027.',
    heroCtaExp: 'Explore internships',
    heroCtaContact: 'Contact & Resume',
    strip: [
      '360° Marketing',
      'Brand Strategy & CRM',
      'Data & A/B Testing',
      'International Events',
      'Paris · New York · Milan · Elche',
    ],
    manifTitle: 'Marketing designed for international markets.',
    manifSub: 'turning every cultural nuance into a lever for growth',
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
