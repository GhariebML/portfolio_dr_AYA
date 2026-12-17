import type { AuthorshipRole, RoutePath, VenueType } from './portfolioData';

export type Language = 'en' | 'ar';

export interface BilingualUI {
  metaDescription: string;
  nav: {
    brand: string;
    overview: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    links: Record<Exclude<RoutePath, '/'>, string>;
    downloadCv: string;
    downloadCvFull: string;
    openMenu: string;
    closeMenu: string;
    skipToMain: string;
  };
  editionBar: {
    facultyLine: string;
    editionLabel: string;
    langSwitchLabel: string;
    enBtn: string;
    arBtn: string;
    printLabel: string;
  };
  routeTitles: Record<RoutePath, string>;
  notFound: {
    code: string;
    title: string;
    body: string;
    homeBtn: string;
    researchBtn: string;
  };
  footer: {
    departmentLine: string;
    monographIndex: string;
    verifiedIds: string;
    chapters: { path: Exclude<RoutePath, '/'>; label: string }[];
    idPrefix: string;
    editionPrefix: string;
    academicCv: string;
    printDossier: string;
    switchLangBtn: string;
    lightTheme: string;
    darkTheme: string;
  };
  lightbox: {
    plateLabel: string;
    singlePlate: string;
    close: string;
    prev: string;
    next: string;
  };
  chatbot: {
    launcherLabel: string;
    launcherTooltip: string;
    title: string;
    subtitle: string;
    welcomeTitle: string;
    welcomeBody: string;
    suggestedHeading: string;
    suggestedPrompts: string[];
    placeholder: string;
    sendLabel: string;
    thinkingLabel: string;
    resetLabel: string;
    closeLabel: string;
    copyLabel: string;
    copiedLabel: string;
    retryLabel: string;
    relatedSectionsLabel: string;
    errorFallback: string;
    disclaimer: string;
  };
  home: {
    kickerItems: string[];
    headline: string;
    subheadline: string;
    fullName: string;
    since: string;
    secondaryRoles: string[];
    primaryCta: string;
    secondaryCta: string;
    plateLabel: string;
    location: string;
    idPrefix: string;
    metrics: { value: string; label: string; detail: string; route?: RoutePath; href?: string }[];
    datasetLine: string;
    bioKicker: string;
    bioTitle: string;
    bioSubtitle: string;
    shortBio: string;
    longBio: string[];
    expandBio: string;
    collapseBio: string;
    downloadFullCv: string;
    credentialCard: {
      eyebrow: string;
      name: string;
      rank: string;
      institution: string;
      roles: string[];
      copyBtn: string;
      copiedBtn: string;
      copyHint: string;
      copyText: string;
    };
    executiveBand: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctaLabel: string;
      pillars: { num: string; title: string; detail: string }[];
    };
    chaptersHeading: string;
    chaptersEnter: string;
    chaptersRange: string;
    chapters: { num: string; path: RoutePath; title: string; summary: string }[];
    newsHeading: string;
    updatedLabel: string;
    linkedinAction: string;
    news: {
      date: string;
      category: string;
      title: string;
      summary: string;
      link?: string;
      image?: string;
      imageAlt?: string;
    }[];
  };
  research: {
    kicker: string;
    headline: string;
    lead: string;
    analytics: {
      eyebrow: string;
      title: string;
      tabPubs: string;
      tabCites: string;
      tabLeadership: string;
      scholarLabel: string;
      hIndexPrefix: string;
      openAlexLabel: string;
      openAlexSub: string;
      meanCitednessLabel: string;
      meanCitednessSub: string;
      authorshipLabel: string;
      authorshipSub: string;
      annualPubsTitle: string;
      peakHint: string;
      yearsFoot: string;
      clearYearFilter: string;
      annualCitesTitle: string;
      citesSurge: string;
      openAlexSource: string;
      verifyOpenAlex: string;
      eraTitle: string;
      eraHint: string;
      publishersTitle: string;
      publishersCountSuffix: string;
      firstAuthorLabel: string;
      seniorAuthorLabel: string;
      coAuthorLabel: string;
      domainShareTitle: string;
      domainsCount: string;
      workSingular: string;
      workPlural: string;
      citationsWord: string;
      partialYear: string;
    };
    peerReview: {
      eyebrow: string;
      title: string;
      verifyOrcid: string;
      issnPrefix: string;
      description: string;
      verifiedReviewsLabel: string;
      yearPrefix: string;
    };
    pillarsHeading: string;
    pillarsHint: string;
    domainPrefix: string;
    worksWord: string;
    activeFilterClear: string;
    filterAction: string;
    themes: { id: number; title: string; shortTitle: string; description: string }[];
    topCitedHeading: string;
    scholarLink: string;
    citationsUnit: string;
    doiBtn: string;
    ipHeading: string;
    inventorsLabel: string;
    serviceHeading: string;
    serviceItems: { role: string; event: string; period: string; detail: string }[];
    archiveHeading: string;
    archiveLead: string;
    datasetLine: string;
    showingPrefix: string;
    ofWord: string;
    yearFilterPrefix: string;
    allDomains: string;
    allYears: string;
    allTypes: string;
    allRoles: string;
    firstRole: string;
    seniorRole: string;
    sortLabel: string;
    sortNewest: string;
    sortOldest: string;
    sortCited: string;
    searchPlaceholder: string;
    clearSearch: string;
    chartFilteredPrefix: string;
    resetFilters: string;
    emptyArchive: string;
    bibtexBtn: string;
    bibtexCopied: string;
    venueLabels: Record<VenueType, string>;
    roleLabels: Record<AuthorshipRole, string>;
    galleryHeading: string;
    galleryHint: string;
    galleryCaptions: string[];
  };
  innovation: {
    kicker: string;
    headline: string;
    lead: string;
    metrics: { value: string; label: string }[];
    metricsSource: string;
    podiumsHeading: string;
    podiums: { rank: string; project: string; detail: string }[];
    galleryHeading: string;
    galleryHint: string;
    galleryCaptions: string[];
    eventsHeading: string;
    events: { name: string; date: string; detail: string }[];
    filmsHeading: string;
    watchFullFilm: string;
    videoDemoLabel: string;
    openDrive: string;
    films: { title: string; duration: string; description: string; href: string }[];
  };
  teaching: {
    kicker: string;
    headline: string;
    lead: string;
    digiliansHeading: string;
    digiliansMeta: string;
    rolePrefix: string;
    digiliansRoles: { index: string; title: string; detail: string }[];
    pullQuote: string;
    galleryCaptions: string[];
    degreesKicker: string;
    degreesHeading: string;
    degreesInstitution: string;
    degrees: {
      year: string;
      degree: string;
      institution: string;
      distinction?: string;
      thesisLabel?: string;
      thesisTitle?: string;
      notes?: string;
    }[];
    stackKicker: string;
    stackHeading: string;
    stackLead: string;
    pillarPrefix: string;
    competencies: { index: string; category: string; subtitle: string; items: string[] }[];
    appointmentsHeading: string;
    appointmentsLead: string;
    careerTimeline: { period: string; role: string; institution: string; detail: string }[];
  };
  recognition: {
    kicker: string;
    headline: string;
    lead: string;
    milestonesHeading: string;
    milestones: { year: string; title: string; detail: string }[];
    honorsHeading: string;
    honors: { period: string; title: string; detail: string }[];
    galleryHeading: string;
    galleryHint: string;
    galleryCaptions: string[];
  };
  collaborate: {
    kicker: string;
    headline: string;
    lead: string;
    pathwaysHeading: string;
    composeEmail: string;
    pathways: { title: string; subject: string; description: string; promptHint: string }[];
    kitKicker: string;
    kitHeading: string;
    kitLead: string;
    headshotBtn: string;
    cvBtn: string;
    shortBioTitle: string;
    shortBioCount: string;
    copyShort: string;
    copiedShort: string;
    fullBioTitle: string;
    fullBioCount: string;
    copyFull: string;
    copiedFull: string;
    officialBioTitle: string;
    officialBioHint: string;
    copyOfficial: string;
    copiedOfficial: string;
    keynotesHeading: string;
    keynoteTopics: { title: string; abstract: string }[];
    contactKicker: string;
    contactTitle: string;
    department: string;
    institution: string;
    location: string;
    writeEmail: string;
    copyEmail: string;
    copied: string;
  };
  enhancements: {
    searchTrigger: string;
    backToTop: string;
    heroStatus: string;
    portraitBadgeTitle: string;
    portraitBadgeSub: string;
    visualShowcaseKicker: string;
    visualShowcaseHeading: string;
    commandPalette: {
      placeholder: string;
      empty: string;
      sectionsGroup: string;
      actionsGroup: string;
      publicationsGroup: string;
      actionDownloadCv: string;
      actionCopyBio: string;
      actionToggleTheme: string;
      actionSwitchLang: string;
      actionPrint: string;
      closeLabel: string;
      hintNavigate: string;
      hintSelect: string;
      hintClose: string;
    };
    citationModal: {
      title: string;
      subtitle: string;
      tabApa: string;
      tabIeee: string;
      tabBibtex: string;
      copyBtn: string;
      copiedBtn: string;
      downloadBibBtn: string;
      closeLabel: string;
      openCiteBtn: string;
    };
    inquiryComposer: {
      heading: string;
      subtitle: string;
      trackLabel: string;
      nameLabel: string;
      namePlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      notesLabel: string;
      notesPlaceholder: string;
      previewLabel: string;
      openMailBtn: string;
      copyDraftBtn: string;
      copiedDraftToast: string;
      greeting: string;
      senderPrefix: string;
      fromPrefix: string;
      regardingPrefix: string;
      closing: string;
    };
    toasts: {
      bioCopied: string;
      citationCopied: string;
      bibDownloaded: string;
      emailCopied: string;
    };
  };
}

export const TRANSLATIONS: Record<Language, BilingualUI> = {
  en: {
    metaDescription:
      'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed, Associate Professor of Electrical Engineering at Shoubra Faculty of Engineering, Benha University. Clinical AI for early medical diagnosis, 32 peer-reviewed publications + 1 preprint (33 total), 1 research dataset on Zenodo, 2 registered copyrights, Director of CISU Shoubra, and Track Head of Applied AI & Data Analytics (MCIT Digilians).',
    nav: {
      brand: 'Assoc. Prof. Aya Hossam',
      overview: 'Overview',
      primaryNavLabel: 'Primary navigation',
      mobileNavLabel: 'Mobile navigation',
      links: {
        '/research': 'Research',
        '/innovation': 'Innovation',
        '/teaching': 'Teaching',
        '/recognition': 'Recognition',
        '/collaborate': 'Collaborate',
      },
      downloadCv: 'Download CV',
      downloadCvFull: 'Download Academic CV (PDF)',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skipToMain: 'Skip to main content',
    },
    editionBar: {
      facultyLine: 'Shoubra Faculty of Engineering · Benha University · Cairo, Egypt',
      editionLabel: 'Academic Dossier · Dec 2026',
      langSwitchLabel: 'Switch language',
      enBtn: 'English',
      arBtn: 'Arabic',
      printLabel: 'Print',
    },
    routeTitles: {
      '/': 'Assoc. Prof. Aya Hossam · Clinical AI, Research & Academic Leadership',
      '/research': 'Research & 32 Peer-Reviewed Publications + 1 Preprint · Assoc. Prof. Aya Hossam',
      '/innovation': 'Innovation & CISU Shoubra · Assoc. Prof. Aya Hossam',
      '/teaching': 'Teaching, Degrees & Engineering Stack · Assoc. Prof. Aya Hossam',
      '/recognition': 'Honors & Recognition (2012–2026) · Assoc. Prof. Aya Hossam',
      '/collaborate': 'Collaborate & Conference Speaker Kit · Assoc. Prof. Aya Hossam',
    },
    notFound: {
      code: '404 · Route Not Found',
      title: 'This chapter could not be located.',
      body: 'Return to the portfolio overview or browse the complete peer-reviewed publication archive.',
      homeBtn: 'Return to Overview',
      researchBtn: 'View Publications',
    },
    footer: {
      departmentLine: 'Department of Electrical Engineering · Clinical AI & Innovation',
      monographIndex: 'Monograph Index',
      verifiedIds: 'Verified Academic Identifiers',
      chapters: [
        { path: '/research', label: '01 · Research & Peer Review' },
        { path: '/innovation', label: '02 · Innovation & CISU Shoubra' },
        { path: '/teaching', label: '03 · Teaching, Degrees & Stack' },
        { path: '/recognition', label: '04 · Honors & Recognition' },
        { path: '/collaborate', label: '05 · Collaborate & Speaker Kit' },
      ],
      idPrefix: 'ORCID',
      editionPrefix: 'Edition December 2026',
      academicCv: 'Academic CV (PDF)',
      printDossier: 'Print Dossier',
      switchLangBtn: 'Arabic Edition',
      lightTheme: 'Oxford Ivory',
      darkTheme: 'Dark Edition',
    },
    lightbox: {
      plateLabel: 'Plate',
      singlePlate: 'Archival Plate',
      close: 'Close image viewer',
      prev: 'Previous photograph',
      next: 'Next photograph',
    },
    chatbot: {
      launcherLabel: 'Ask Portfolio Assistant',
      launcherTooltip: 'Ask about research, publications, or collaboration',
      title: 'Academic Portfolio Assistant',
      subtitle: 'Grounded in CV, ORCID & 32 peer-reviewed publications + 1 preprint (33 total)',
      welcomeTitle: 'How may I assist your review?',
      welcomeBody:
        'Ask about Assoc. Prof. Aya Hossam’s clinical AI research, 32 peer-reviewed publications + 1 preprint (33 total), 1 Zenodo research dataset, 2 registered copyrights, CISU Shoubra leadership, MCIT Digilians track, or collaboration pathways.',
      suggestedHeading: 'Suggested inquiries',
      suggestedPrompts: [
        'Summarize her clinical AI and breast cancer research impact',
        'What are her top-cited papers and registered copyrights?',
        'Tell me about her CISU Shoubra and MCIT Digilians leadership',
        'How can international partners collaborate on grants or supervision?',
      ],
      placeholder: 'Ask about publications, metrics, degrees, or grants...',
      sendLabel: 'Send message',
      thinkingLabel: 'Consulting academic dossier...',
      resetLabel: 'New conversation',
      closeLabel: 'Close assistant',
      copyLabel: 'Copy answer',
      copiedLabel: 'Copied',
      retryLabel: 'Retry request',
      relatedSectionsLabel: 'Explore related chapter',
      errorFallback: 'Unable to reach the assistant right now. Please try again shortly.',
      disclaimer: 'Responses are grounded exclusively in verified portfolio and CV records.',
    },
    home: {
      kickerItems: ['Faculty Monograph', 'Benha University', 'Clinical AI'],
      headline:
        'Clinical Artificial Intelligence for Early Diagnosis — and Scalable Engineering Leadership.',
      subheadline:
        'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed leads applied machine learning research for early breast cancer and thoracic disease detection, and directs both faculty innovation at Benha University and Egypt’s national Applied AI & Data Analytics track.',
      fullName: 'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed',
      since: 'Associate Professor since 2024',
      secondaryRoles: [
        'Director, Creativity and Innovation Support Unit (CISU Shoubra)',
        'Track Head, Applied AI & Data Analytics — Digilians Diploma (MCIT)',
      ],
      primaryCta: 'Explore Publications & Metrics',
      secondaryCta: 'Collaborate & Speaker Kit',
      plateLabel: 'Plate I',
      location: 'Cairo, Egypt',
      idPrefix: 'ORCID',
      metrics: [
        {
          value: '32 + 1',
          label: '32 peer-reviewed publications + 1 preprint (33 total)',
          detail: '2015–2026 · 10 first-author & 21 senior-author works',
          route: '/research',
        },
        {
          value: '264',
          label: 'Google Scholar: 264 citations · h-index 8',
          detail: 'OpenAlex: 201 citations · h-index 7 · i10 5',
          href: 'https://scholar.google.com/citations?user=puCflo4AAAAJ&hl=en',
        },
        {
          value: '2',
          label: '2 Registered Copyrights',
          detail: 'Issue Nos. 003595 & 003596 (Sept 2020) · + 1 Zenodo dataset',
          route: '/research',
        },
        {
          value: '210',
          label: 'National AI Fellows Led',
          detail: 'MCIT Digilians Track Head · 2× Int’l 1st Place CISU Teams',
          route: '/teaching',
        },
      ],
      datasetLine: '1 research dataset — Zenodo, 10 December 2026, DOI 10.5281/zenodo.25053041',
      bioKicker: 'Biographical Note · Ranked 1st in Faculty (2012)',
      bioTitle: 'Academic Biography',
      bioSubtitle:
        'Department of Electrical Engineering · Shoubra Faculty of Engineering, Benha University · Cairo, Egypt',
      shortBio:
        'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed is an Associate Professor of Electrical Engineering at Shoubra Faculty of Engineering, Benha University, Egypt. Her research develops explainable artificial intelligence and medical image-analysis systems for early clinical diagnosis—anchored by 32 peer-reviewed publications + 1 preprint (33 total), 1 research dataset on Zenodo, 2 registered copyrights, and Google Scholar: 264 citations · h-index 8.',
      longBio: [
        'Born in Cairo, Egypt, she graduated first in her faculty in 2012 in Communications and Electronics Engineering (Excellent with Honors; Graduation Project: Smart White Board — Excellent), earning the Best Student Award from both the President of Benha University and the Minister of Higher Education alongside the Best Engineer Award from the Egyptian Engineers Syndicate. She earned her M.Sc. in 2015 (“Energy Efficiency of Wireless Sensor Networks”) and her Ph.D. in 2019 (“An Intelligent Detection System for Breast Cancer Diagnosis”).',
        'Promoted to Associate Professor in 2024, she bridges rigorous laboratory research with national scale. Across her 32 peer-reviewed publications + 1 preprint (33 total), her authorship trajectory reflects clear scholarly progression—from first author on 10 foundational studies (2015–2021) to senior supervisory author on 21+ interdisciplinary papers (2021–2026). She directs the Creativity and Innovation Support Unit (CISU Shoubra), contributes to the Office of the Advisor to the Minister of Communications and IT for Technological Skills Development, and leads the Applied AI & Data Analytics track in Egypt’s MCIT Digilians Diploma for 210 fellows.',
      ],
      expandBio: 'Read full academic biography',
      collapseBio: 'Show concise summary',
      downloadFullCv: 'Download Full CV (8-Page PDF)',
      credentialCard: {
        eyebrow: 'Official Academic Credential Card',
        name: 'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed',
        rank: 'Associate Professor of Electrical Engineering (Electronics & Communications)',
        institution: 'Shoubra Faculty of Engineering, Benha University · Cairo, Egypt',
        roles: [
          'Director, Creativity & Innovation Support Unit (CISU Shoubra), Benha University',
          'Track Head, Applied AI & Data Analytics — MCIT Digilians Specialized Diploma',
          '32 peer-reviewed publications + 1 preprint (33 total) · 2 registered copyrights',
        ],
        copyBtn: 'Copy Official Bio',
        copiedBtn: 'Copied Official Bio',
        copyHint: 'Conference & Grant Ready',
        copyText:
          'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed is an Associate Professor of Electrical Engineering at Shoubra Faculty of Engineering, Benha University, Egypt. Ranked 1st in her faculty (2012, Excellent with Honors), she holds an M.Sc. (2015) and Ph.D. (2019) in intelligent breast cancer detection, with 32 peer-reviewed publications + 1 preprint (33 total), 1 research dataset on Zenodo (DOI 10.5281/zenodo.25053041), Google Scholar: 264 citations · h-index 8, OpenAlex: 201 citations · h-index 7 · i10 5, and 2 registered copyrights. She directs CISU Shoubra and leads the Applied AI & Data Analytics track in Egypt’s MCIT Digilians Diploma.',
      },
      executiveBand: {
        eyebrow: 'Three-Pillar Institutional Impact',
        title: 'From Clinical AI Discovery to National Engineering Scale.',
        subtitle:
          'Combining peer-reviewed medical imaging scholarship, registered copyrights and open research datasets, and operational leadership across university innovation and Egypt’s national AI workforce programs.',
        ctaLabel: 'Inspect Full Research & Publications Dossier',
        pillars: [
          {
            num: 'I',
            title: 'Clinical AI & Applied Research',
            detail:
              '32 peer-reviewed publications + 1 preprint (33 total) across IEEE, Springer, Elsevier & MDPI, 1 Zenodo research dataset, and 2 registered copyrights.',
          },
          {
            num: 'II',
            title: 'CISU Shoubra Innovation Engine',
            detail:
              'Directing 60 faculty ambassadors and 37 Tech-Expo prototypes, mentoring student teams to 2× international 1st place (France grant) and 3rd worldwide (Siemens).',
          },
          {
            num: 'III',
            title: 'MCIT National AI Talent Scale',
            detail:
              'Leading curriculum governance, quality assurance, and capstone delivery for 210 Applied AI & Data Analytics fellows in Egypt’s MCIT Digilians Diploma.',
          },
        ],
      },
      chaptersHeading: 'Monograph Chapters',
      chaptersEnter: 'Enter chapter',
      chaptersRange: '01 — 05',
      chapters: [
        {
          num: '01',
          path: '/research',
          title: 'Research & Publications',
          summary: '32 peer-reviewed publications + 1 preprint (33 total), Zenodo dataset, citations & BibTeX.',
        },
        {
          num: '02',
          path: '/innovation',
          title: 'Innovation & CISU Shoubra',
          summary: '60 ambassadors, 37 Tech-Expo prototypes & international podium teams.',
        },
        {
          num: '03',
          path: '/teaching',
          title: 'Teaching, Degrees & Stack',
          summary: 'Ph.D./M.Sc. dissertations, technical matrix & MCIT Digilians (210 fellows).',
        },
        {
          num: '04',
          path: '/recognition',
          title: 'Honors & Recognition',
          summary: '2012–2026 career timeline, 1st in faculty, presidential shields & awards.',
        },
        {
          num: '05',
          path: '/collaborate',
          title: 'Collaborate & Speaker Kit',
          summary: 'Grant partnerships, 7 verified IDs & copy-ready keynote biographies.',
        },
      ],
      newsHeading: 'Recent Academic & Institutional Record',
      updatedLabel: 'Updated December 2026',
      linkedinAction: 'View official LinkedIn record',
      news: [
        {
          date: '26 Nov 2026',
          category: 'Thesis Examination',
          title: 'External Examiner — M.Sc. Thesis Defense, Suez Canal University',
          summary:
            'Served on the master’s thesis examination committee at the Faculty of Engineering, Suez Canal University.',
          link: 'https://www.linkedin.com/feed/update/urn:li:activity:7531871461653835777/',
          image: '/media/thesis-defense.jpg',
          imageAlt: 'Assoc. Prof. Aya Hossam with the M.Sc. examination committee at Suez Canal University',
        },
        {
          date: '21 Nov 2026',
          category: 'National AI Program',
          title: 'Digilians Employment Forum (MCIT)',
          summary:
            'Applied AI & Data Analytics track fellows (210 students) interviewed with leading technology employers in the presence of H.E. the Minister of Communications and Information Technology.',
          link: 'https://www.linkedin.com/feed/update/urn:li:activity:7531592341745188864/',
          image: '/media/digilians-forum.jpg',
          imageAlt: 'Digilians leadership team and partners at the Digital Pioneers Employment Forum 2026',
        },
        {
          date: '17–19 Nov 2026',
          category: 'Conference Committee',
          title: 'Arab Conference on Energy and AI — League of Arab States, Cairo',
          summary:
            'Served on the organizing committee and delivered remarks from the Arab League podium in Cairo.',
          image: '/media/podium-arab-league.jpg',
          imageAlt: 'Assoc. Prof. Aya Hossam speaking at the Arab League podium in Cairo',
        },
        {
          date: '11 Nov 2026',
          category: 'National AI Program',
          title: 'ICT Festival — Digilians Specialized Diploma Showcase',
          summary:
            'Presented the four-track, nine-month Digilians Specialized Diploma alongside the MCIT team at Cairo ICT Festival.',
          link: 'https://www.linkedin.com/feed/update/urn:li:activity:7531719551118471168/',
          image: '/media/digilians-ict.jpg',
          imageAlt: 'Assoc. Prof. Aya Hossam with the MCIT team at the Digilians booth during the ICT Festival',
        },
      ],
    },
    research: {
      kicker: 'Chapter 01 · Research, Peer Review & Scholarly Record',
      headline: 'Artificial Intelligence Where Early Diagnosis Matters Most.',
      lead: 'A decade-long scholarly program spanning 32 peer-reviewed publications + 1 preprint (33 total), 1 research dataset on Zenodo, Google Scholar: 264 citations · h-index 8, OpenAlex: 201 citations · h-index 7 · i10 5, and 2 registered copyrights—progressing from first-author clinical AI studies to senior supervisory leadership across six engineering domains.',
      analytics: {
        eyebrow: 'Scholarly Bibliometrics · Google Scholar & OpenAlex (Separated by Source)',
        title: 'Publication Output, Citation Momentum & Authorship Leadership',
        tabPubs: 'Annual Output (2015–26)',
        tabCites: 'Citation Growth (OpenAlex)',
        tabLeadership: 'Leadership & Publishers',
        scholarLabel: 'Google Scholar Citations',
        hIndexPrefix: 'h-index',
        openAlexLabel: 'OpenAlex Citations',
        openAlexSub: 'h-index 7 · i10 5',
        meanCitednessLabel: 'OpenAlex 2-Yr Mean',
        meanCitednessSub: '39 (2024) → 63 (2025)',
        authorshipLabel: 'First / Senior Author',
        authorshipSub: 'co-authored',
        annualPubsTitle: 'Annual Publications',
        peakHint: 'Click any bar to filter archive · Peak: 2022 (8) & 2026 (5)',
        yearsFoot: 'Years shown as 2015–2026',
        clearYearFilter: 'Clear year filter',
        annualCitesTitle: 'Annual Citations Trajectory (OpenAlex Graph)',
        citesSurge: '+61.5% YoY surge (39 in 2024 → 63 in 2025)',
        openAlexSource: 'Source: OpenAlex (26 indexed works · 2018–2026)',
        verifyOpenAlex: 'Verify on OpenAlex',
        eraTitle: 'Authorship Leadership Progression (2015–2026)',
        eraHint: 'Clear transition from foundational first-author studies to senior supervisory leadership',
        publishersTitle: 'Publication Distribution by Publisher & Venue',
        publishersCountSuffix: 'works',
        firstAuthorLabel: 'First Author',
        seniorAuthorLabel: 'Senior Author',
        coAuthorLabel: 'Co-Author',
        domainShareTitle: 'Share by Research Domain',
        domainsCount: '6 Domains',
        workSingular: 'work',
        workPlural: 'works',
        citationsWord: 'citations',
        partialYear: '(partial year)',
      },
      peerReview: {
        eyebrow: 'Peer Review Record · ORCID Registry',
        title: 'Verified Peer Review Service',
        verifyOrcid: 'Verify on ORCID',
        issnPrefix: 'ISSN',
        description:
          '3 peer reviews for Alexandria Engineering Journal (Elsevier), 2025–2026, verified on ORCID',
        verifiedReviewsLabel: 'Verified Reviews',
        yearPrefix: 'Year',
      },
      pillarsHeading: 'Research Pillars',
      pillarsHint: 'Select a domain to filter publications below',
      domainPrefix: 'Domain',
      worksWord: 'works',
      activeFilterClear: 'Active filter · Clear',
      filterAction: 'Filter publications ↓',
      themes: [
        {
          id: 0,
          title: 'AI for Early Breast Cancer Detection',
          shortTitle: 'Breast Cancer AI',
          description:
            'Doctoral research foundation: thermography segmentation, particle-swarm feature selection, and ensemble classifiers engineered to flag malignancy earlier at the point of screening.',
        },
        {
          id: 1,
          title: 'AI for Thoracic & COVID-19 Imaging',
          shortTitle: 'Thoracic & CT/X-Ray',
          description:
            'Deep-learning, ANFIS, and ensemble pipelines for rapid automated triage of thoracic diseases, pneumonia, and COVID-19 across chest CT and X-ray modalities.',
        },
        {
          id: 2,
          title: 'Energy-Efficient Wireless Sensor Networks',
          shortTitle: 'WSN & Li-Fi',
          description:
            'Cooperative MAC protocols (TEC-MAC, MCA-MAC), grouping algorithms (GAET), and WSN/Li-Fi/NOMA integrations designed to extend network lifetime without sacrificing throughput.',
        },
        {
          id: 3,
          title: 'AI & IoT for Solar Photovoltaic Systems',
          shortTitle: 'Solar AI & IoT',
          description:
            'Self-monitoring photovoltaic architectures combining NodeMCU ESP8266 telemetry with AI-driven MPPT optimization to raise renewable energy output.',
        },
        {
          id: 4,
          title: 'MEMS Devices, RF Harvesting & Nanomaterials',
          shortTitle: 'Devices & Materials',
          description:
            'Interdisciplinary engineering spanning piezoelectric MEMS microphone optimization, SIW RF energy harvesting antennas, and 2D graphene-silver nanocomposites.',
        },
        {
          id: 5,
          title: 'Early-Warning Sensing, Fusion & Security',
          shortTitle: 'Sensing & Security',
          description:
            'Distributed low-cost MEMS earthquake early-warning networks (Aswan High Dam), multi-sensor AI fusion for mineral exploration, and bio-inspired image steganography.',
        },
      ],
      topCitedHeading: 'Most Cited Selected Papers',
      scholarLink: 'Google Scholar ↗',
      citationsUnit: 'citations',
      doiBtn: 'DOI',
      ipHeading: '2 Registered Copyrights',
      inventorsLabel: 'Inventors:',
      serviceHeading: 'Academic Service & Committees',
      serviceItems: [
        {
          role: 'Peer Reviewer',
          event: 'Alexandria Engineering Journal (Elsevier, ISSN 1110-0168)',
          period: '2025 – 2026',
          detail: '3 peer reviews for Alexandria Engineering Journal (Elsevier), 2025–2026, verified on ORCID (2 in 2025, 1 in 2026).',
        },
        {
          role: 'Organizing Committee & Speaker',
          event: 'Arab Conference on Energy and AI — League of Arab States, Cairo',
          period: '17–19 Nov 2026',
          detail: 'Served on the organizing committee and addressed delegates at the Arab League podium.',
        },
        {
          role: 'External Thesis Examiner',
          event: 'M.Sc. Thesis Defense — Faculty of Engineering, Suez Canal University',
          period: '26 Nov 2026',
          detail: 'Served on the postgraduate examination committee evaluating applied engineering research.',
        },
        {
          role: 'Organizing Committee Member',
          event: '25th International Middle East Power Systems Conference (MEPCON 2024, IEEE)',
          period: '2024',
          detail: 'Recognized with a commemorative shield from conference chair Prof. Dr. Mahmoud Soliman Hilal.',
        },
        {
          role: 'Postgraduate & Undergraduate Supervision',
          event: 'Shoubra Faculty of Engineering, Benha University',
          period: '2019 – Present',
          detail: 'Supervising M.Sc./Ph.D. theses and senior graduation projects in medical AI, IoT, and embedded systems.',
        },
      ],
      archiveHeading: 'Complete Publication Archive',
      archiveLead:
        '32 peer-reviewed publications + 1 preprint (33 total, 2015–2026) with complete co-author credits, authorship leadership markers, sorting controls, and one-click BibTeX export.',
      datasetLine: '1 research dataset — Zenodo, 10 December 2026, DOI 10.5281/zenodo.25053041',
      showingPrefix: 'Showing',
      ofWord: 'of',
      yearFilterPrefix: 'Year',
      allDomains: 'All Domains',
      allYears: 'All Years',
      allTypes: 'All Types',
      allRoles: 'All Roles',
      firstRole: 'First',
      seniorRole: 'Senior',
      sortLabel: 'Sort order',
      sortNewest: 'Newest',
      sortOldest: 'Oldest',
      sortCited: 'Most Cited',
      searchPlaceholder: 'Search title, co-author, DOI...',
      clearSearch: 'Clear publication search',
      chartFilteredPrefix: 'Filtered via chart to',
      resetFilters: 'Reset all filters',
      emptyArchive: 'No publications match your active filters.',
      bibtexBtn: 'Copy BibTeX',
      bibtexCopied: 'BibTeX Copied',
      venueLabels: {
        journal: 'Journal',
        conference: 'Conference',
        book_chapter: 'Book Chapter',
        preprint: 'Preprint',
      },
      roleLabels: {
        first: 'First Author',
        senior: 'Senior Author',
        coauthor: 'Co-Author',
      },
      galleryHeading: 'On Stage & In the Academy',
      galleryHint: 'Archival Plates · Click to inspect',
      galleryCaptions: [
        'Speaking at the League of Arab States podium — Arab Conference on Energy and AI, Cairo, Nov 2026.',
        'Ph.D. defense day with the examination committee — Shoubra Faculty of Engineering, 2019.',
      ],
    },
    innovation: {
      kicker: 'Chapter 02 · Innovation & Institutional Leadership',
      headline: 'Building Student Innovators from First Sketch to Global Podiums.',
      lead: 'As Director of the Creativity and Innovation Support Unit (CISU Shoubra) at Shoubra Faculty of Engineering, Benha University, Assoc. Prof. Aya Hossam oversees department-wide ambassador networks, flagship engineering expos, and international competition mentoring.',
      metrics: [
        { value: '60', label: 'Innovation ambassadors mobilized across faculty departments (2025/26)' },
        { value: '6', label: 'Major institutional innovation events delivered in the 2025/26 cycle' },
        { value: '12', label: 'University-supported graduation projects mentored through CISU' },
        { value: '37', label: 'Engineering student prototypes exhibited at Shoubra Tech-Expo 2026' },
      ],
      metricsSource:
        'Source: Creativity and Innovation Support Unit (CISU Shoubra) Annual Report of Achievements and Activities, 2025/2026.',
      podiumsHeading: 'International Competition Podiums (2025–2026)',
      podiums: [
        {
          rank: '1st Place ×2 & France Grant',
          project: 'Rehelper',
          detail:
            'Won first place internationally at both Arab Bio-Innovation 2025 and the AI MENA Hackathon, earning a dedicated travel and participation grant for an international hackathon in France.',
        },
        {
          rank: '3rd Place Worldwide',
          project: 'PowerMind',
          detail: 'Achieved third place globally in the Siemens SIMARIS international engineering competition.',
        },
        {
          rank: '2 Global Finalist Teams',
          project: 'Huawei Cloud Developer Competition',
          detail: 'Two mentored Shoubra Faculty of Engineering teams advanced to the competition finals.',
        },
      ],
      galleryHeading: 'Exhibition Floor, Competitions & IEEE Service',
      galleryHint: '3 Archival Plates · Click to step through gallery',
      galleryCaptions: [
        'Awarding winning student teams at Shoubra Tech-Expo 2026 (7 July 2026).',
        'With the Innovative Bridge Competition organizing committee — 18 teams from 11 universities.',
        'Organizing Committee, MEPCON 2024 (25th International Middle East Power Systems Conference, IEEE).',
      ],
      eventsHeading: 'Flagship Events Directed by CISU Shoubra',
      events: [
        {
          name: 'Shoubra Tech-Expo 2026',
          date: '7 Jul 2026',
          detail: '37 student graduation and innovation projects exhibited before university leadership and industry jurors.',
        },
        {
          name: 'Innovative Bridge Competition (IBC)',
          date: '4 Aug 2026',
          detail: 'Inaugural edition hosting 18 competing engineering teams from 11 Egyptian universities.',
        },
        {
          name: 'Shoubra AI Innovators Challenge 2026',
          date: '2026 Cycle',
          detail: 'Flagship faculty AI competition featuring 20 finalist teams across 7 applied AI tracks.',
        },
      ],
      filmsHeading: 'Student Prototype Films — Tech-Expo 2026',
      watchFullFilm: 'Watch full Tech-Expo 2026 showcase film',
      videoDemoLabel: 'Video Demo',
      openDrive: 'Open Video',
      films: [
        {
          title: 'TAYF — AI Copilot for Solar Plants',
          duration: '1:39',
          description: 'Student-built solar inspection copilot: anomaly isolation, visual panel inspection, and soiling analytics.',
          href: 'https://drive.google.com/file/d/1eujpqi26Sg0Oa4Wsj4eb41EnbBCHhTY6/view',
        },
        {
          title: 'Autonomous Service Robot on the Tech-Expo Floor',
          duration: '0:14',
          description: 'Student-engineered service robot navigating live exhibition crowds at Shoubra Tech-Expo 2026.',
          href: 'https://drive.google.com/file/d/1h6Vtk_GtRx8Tod2E0wpD7mF_mb95eO2G/view',
        },
        {
          title: 'HORUS-BOT Graduation Project Showcase',
          duration: '0:05',
          description: 'The HORUS-BOT team demonstrating their robotics system to visitors and jurors.',
          href: 'https://drive.google.com/file/d/1XkZ1ubqU3c6cdWy2JRA-neouLz3-Uiy-/view',
        },
      ],
    },
    teaching: {
      kicker: 'Chapter 03 · Teaching, Academic Degrees & Engineering Stack',
      headline: 'Scaling Applied AI Education from University Classrooms to National Programs.',
      lead: 'Across fourteen years of faculty service at Shoubra Faculty of Engineering, Benha University, Assoc. Prof. Aya Hossam combines undergraduate and postgraduate electronics and AI instruction with national leadership as Track Head for Applied AI & Data Analytics in Egypt’s MCIT Digilians Diploma (210 fellows).',
      digiliansHeading: 'MCIT Digilians Diploma · Applied AI & Data Analytics Track',
      digiliansMeta: '210 Fellows · 9-Month National Program',
      rolePrefix: 'Role',
      digiliansRoles: [
        {
          index: '01',
          title: 'Track Head, Digilians Diploma (MCIT)',
          detail:
            'Directing curriculum standards, instructor coordination, capstone quality, and learning outcomes for 210 students in the 9-month Applied AI & Data Analytics specialized diploma.',
        },
        {
          index: '02',
          title: 'Office of the Minister’s Advisor (MCIT)',
          detail:
            'Collaborating with the Office of the Advisor to the Minister for Technological Skills Development on national AI capacity-building, academic governance, KPI reporting, and quality assurance.',
        },
        {
          index: '03',
          title: 'Practice-First Applied AI Standards',
          detail:
            'Structuring hands-on training around real datasets, deployable ML architectures, and employer-validated data analytics workflows aligned with national workforce goals.',
        },
      ],
      pullQuote: '“The lab produces knowledge. The classroom multiplies it.”',
      galleryCaptions: [
        'Digilians Employment Forum 2026 — in the presence of H.E. the Minister of Communications and IT.',
        'Presenting the Digilians Specialized Diploma with the MCIT team — ICT Festival, Nov 2026.',
        'Applied AI & Data Analytics Track Leader — Graduation Projects Evaluation, Heliopolis, Aug 2026.',
      ],
      degreesKicker: 'Verified Academic Qualifications · 2012–2024',
      degreesHeading: 'Degrees, Dissertations & First-in-Faculty Distinction',
      degreesInstitution: 'Benha University',
      degrees: [
        {
          year: '2024',
          degree: 'Associate Professor in Electronics Engineering',
          institution: 'Shoubra Faculty of Engineering, Benha University',
          distinction: 'Academic Promotion · Supreme Council of Universities (Egypt)',
          notes: 'Promoted on the strength of peer-reviewed clinical AI, WSN, IoT, and MEMS scholarship.',
        },
        {
          year: '2019',
          degree: 'Ph.D. in Electronics Engineering',
          institution: 'Shoubra Faculty of Engineering, Benha University',
          thesisLabel: 'Doctoral Dissertation',
          thesisTitle: 'An Intelligent Detection System for Breast Cancer Diagnosis',
          notes: 'Established her clinical AI research line across thermography segmentation, PSO feature selection, and ensemble diagnostics.',
        },
        {
          year: '2015',
          degree: 'M.Sc. in Electronics Engineering',
          institution: 'Shoubra Faculty of Engineering, Benha University',
          thesisLabel: 'Master’s Thesis',
          thesisTitle: 'Energy Efficiency of Wireless Sensor Networks',
          notes: 'Developed throughput- and energy-aware cooperative MAC protocols (TEC-MAC) for distributed wireless sensing.',
        },
        {
          year: '2012',
          degree: 'B.Sc. in Communications and Electronics Engineering',
          institution: 'Shoubra Faculty of Engineering, Benha University',
          distinction: 'Ranked 1st in Faculty · Overall Grade: Excellent with Honors',
          thesisLabel: 'Graduation Project',
          thesisTitle: 'Smart White Board (Grade: Excellent)',
          notes: 'Honored with Best Student Awards (President of Benha University & Minister of Higher Education) and Best Engineer Award (Egyptian Engineers Syndicate).',
        },
      ],
      stackKicker: 'Technical & Institutional Capabilities',
      stackHeading: 'Engineering Stack, Simulation & Academic Governance',
      stackLead:
        'Verified software, hardware, optical/network simulation, and institutional quality assurance competencies documented across research and national program delivery.',
      pillarPrefix: 'Pillar',
      competencies: [
        {
          index: '01',
          category: 'Artificial Intelligence, Data & Software',
          subtitle: 'Clinical modeling, analytics & scientific computing',
          items: [
            'Python',
            'MATLAB',
            'Java',
            'SQL',
            'WEKA',
            'Machine Learning & Deep Learning',
            'Computer Vision & Medical Image Processing',
            'Data Analytics, Visualization & Business Intelligence',
            'Data Mining',
          ],
        },
        {
          index: '02',
          category: 'Embedded Systems, Photonics & Simulation',
          subtitle: 'Hardware instrumentation, sensing & RF/optical modeling',
          items: [
            'Arduino & Microcontrollers',
            'LabVIEW',
            'Control Systems',
            'Optical MEMS',
            'Network Simulation & OptiSystem',
            'Internet of Things (IoT) & NodeMCU ESP8266',
            'Wireless Sensor Networks (WSN) & Li-Fi',
          ],
        },
        {
          index: '03',
          category: 'Academic Governance & Program Leadership',
          subtitle: 'Institutional quality, digital learning & national capacity building',
          items: [
            'Academic Governance & Quality Assurance',
            'Curriculum Development & Learning Outcomes Design',
            'Academic Program & Innovation Management',
            'Learning Management Systems (LMS) & E-Learning',
            'Assessment, Evaluation & KPI Reporting',
            'Strategic Planning & Stakeholder Coordination',
          ],
        },
      ],
      appointmentsHeading: 'Academic Appointments — Benha University',
      appointmentsLead:
        'Fourteen years of progressive faculty appointments in the Department of Electrical Engineering at Shoubra Faculty of Engineering, teaching AI, data analytics, and electronics engineering.',
      careerTimeline: [
        {
          period: '2024 – Present',
          role: 'Associate Professor of Electrical Engineering',
          institution: 'Shoubra Faculty of Engineering, Benha University',
          detail:
            'Teaching undergraduate and postgraduate courses in artificial intelligence, data analytics, and electronics engineering; supervising postgraduate research and graduation projects; directing CISU Shoubra.',
        },
        {
          period: '2019 – 2024',
          role: 'Assistant Professor',
          institution: 'Shoubra Faculty of Engineering, Benha University',
          detail:
            'Led undergraduate instruction and thesis supervision while expanding peer-reviewed research across medical imaging AI, IoT solar analytics, and MEMS optimization. Served as Director of E-Learning Affairs.',
        },
        {
          period: '2015 – 2019',
          role: 'Assistant Lecturer',
          institution: 'Shoubra Faculty of Engineering, Benha University',
          detail:
            'Delivered engineering coursework and laboratory instruction while completing her Ph.D. in intelligent breast cancer detection (awarded 2019).',
        },
        {
          period: '2012 – 2015',
          role: 'Demonstrator',
          institution: 'Shoubra Faculty of Engineering, Benha University',
          detail:
            'Appointed top of graduating class (1st in faculty, 2012); supported undergraduate labs while completing her M.Sc. in energy-efficient wireless sensor networks (awarded 2015).',
        },
      ],
    },
    recognition: {
      kicker: 'Chapter 04 · Recognition & Academic Trajectory',
      headline: 'Fourteen Years of Academic Distinction, 2012–2026.',
      lead: 'Graduating first in her faculty as an undergraduate (Excellent with Honors), Assoc. Prof. Aya Hossam has been repeatedly recognized for scientific publishing excellence, teaching distinction, e-learning leadership, and institutional innovation.',
      milestonesHeading: 'Career & Academic Milestones',
      milestones: [
        {
          year: '2026',
          title: 'National AI Track Leadership, Peer Review & International Conference Service',
          detail:
            'Track Head for 210 fellows at MCIT Digilians; Director of CISU Shoubra; Organizing Committee member and speaker at the Arab Conference on Energy and AI (Arab League, Cairo).',
        },
        {
          year: '2025',
          title: 'Faculty Leadership Honor & Global Student Podiums',
          detail:
            'Honored by Dean Prof. Dr. Gamal Abdel Aziz for leadership as Director of E-Learning Affairs (July 2025); mentored Rehelper to two international 1st-place finishes.',
        },
        {
          year: '2024',
          title: 'Promoted to Associate Professor',
          detail:
            'Appointed Associate Professor of Electrical Engineering at Shoubra Faculty of Engineering, Benha University; served on MEPCON 2024 IEEE Organizing Committee.',
        },
        {
          year: '2022–2023',
          title: 'Excellence in Scientific Research & International Publishing',
          detail:
            'Awarded Benha University’s Excellence Award in Scientific Research and International Publishing for two consecutive years; named Best Assistant Professor / Teacher in the Department (2023 & 2024).',
        },
        {
          year: '2019',
          title: 'Ph.D. in Electronics Engineering (Medical AI)',
          detail:
            'Defended doctoral dissertation “An Intelligent Detection System for Breast Cancer Diagnosis”, establishing a sustained line of 32 peer-reviewed publications + 1 preprint (33 total) and 2 registered copyrights.',
        },
        {
          year: '2015',
          title: 'M.Sc. in Electronics Engineering',
          detail:
            'Completed master’s thesis “Energy Efficiency of Wireless Sensor Networks” at Shoubra Faculty of Engineering, Benha University.',
        },
        {
          year: '2012',
          title: 'First in Faculty · Best Student & Best Engineer',
          detail:
            'Graduated 1st overall at Shoubra Faculty of Engineering (Excellent with Honors; Graduation Project: Smart White Board — Excellent); honored by the President of Benha University, the Minister of Higher Education, and the Egyptian Engineers Syndicate.',
        },
      ],
      honorsHeading: 'Institutional Honors & Awards',
      honors: [
        {
          period: '2026',
          title: 'Recognition Shield — President of Benha University (Shoubra Tech-Expo)',
          detail: 'Awarded for leadership in organizing the Shoubra Tech-Expo Graduation Projects Marathon.',
        },
        {
          period: '2026',
          title: 'Recognition Shield — President of Benha University (Innovative Bridge Competition)',
          detail: 'Awarded for organizing the inaugural inter-university Innovative Bridge Competition (IBC).',
        },
        {
          period: '2025',
          title: 'Certificate of Appreciation — Dean of Shoubra Faculty of Engineering',
          detail: 'Presented by Prof. Dr. Gamal Abdel Aziz recognizing tenure as Director of E-Learning Affairs.',
        },
        {
          period: '2023 · 2024',
          title: 'Best Assistant Professor / Teacher Award (Two Consecutive Years)',
          detail: 'Selected by student evaluation in the Department of Communications and Electronics Engineering.',
        },
        {
          period: '2022 · 2023',
          title: 'Excellence Award in Scientific Research and International Publishing',
          detail: 'Benha University institutional research excellence recognition, two consecutive years.',
        },
        {
          period: '2012',
          title: 'Best Student Award & Best Engineer Award (Ranked 1st in Faculty)',
          detail:
            'Conferred by the President of Benha University, the Minister of Higher Education, and the Egyptian Engineers Syndicate.',
        },
      ],
      galleryHeading: 'Honoring Ceremonies & Faculty Recognition',
      galleryHint: '3 Archival Plates · Click to step through gallery',
      galleryCaptions: [
        'Receiving the Certificate of Appreciation from Prof. Dr. Gamal Abdel Aziz, Dean — July 2025.',
        'Honored with a commemorative recognition plaque at Shoubra Tech-Expo 2026.',
        'Best Teacher in the Department award, presented with Prof. Dr. Hala Abdel Kader.',
      ],
    },
    collaborate: {
      kicker: 'Chapter 05 · Collaborate & Conference Speaker Kit',
      headline: 'Open to Research Grants, Peer Review & International Invitations.',
      lead: 'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed welcomes international research collaborations in medical AI and applied machine learning, postgraduate examination and supervision inquiries, international journal review invitations, and keynote speaking engagements.',
      pathwaysHeading: 'Direct Collaboration Pathways',
      composeEmail: 'Compose email',
      pathways: [
        {
          title: 'International Research & Grant Partnerships',
          subject: 'Research & Grant Collaboration — Medical AI / Applied ML',
          description:
            'Joint grant proposals (Horizon Europe, DAAD, international clinical consortia), co-authored peer-reviewed journal publications, and medical imaging dataset collaborations.',
          promptHint: 'Include your institution, target call or dataset, and proposed research scope.',
        },
        {
          title: 'Postgraduate Supervision & Thesis Examination',
          subject: 'Supervision or External Examination Inquiry',
          description:
            'External M.Sc./Ph.D. thesis examination, international co-supervision, and prospective graduate researchers in medical AI, IoT, and embedded intelligence.',
          promptHint: 'Include degree level, university, research topic, and expected defense timeline.',
        },
        {
          title: 'Keynotes, Peer Review & Technical Committees',
          subject: 'Invitation: Keynote, Journal Review, TPC, or Advisory',
          description:
            'Keynote addresses, international journal peer review, IEEE/Springer technical program committees, academic innovation-unit design, and national AI curriculum advisory.',
          promptHint: 'Include event or journal details, audience profile, and timeline.',
        },
      ],
      kitKicker: 'Organizer & Press Resource · Ready for Publication',
      kitHeading: 'Conference Speaker & Press Kit',
      kitLead:
        'Verified academic biographies, print-resolution portrait, and suggested keynote topics for conference chairs, international summits, and grant consortia.',
      headshotBtn: 'Portrait Photo',
      cvBtn: 'Academic CV (PDF)',
      shortBioTitle: 'Concise Program Biography',
      shortBioCount: '~55 words',
      copyShort: 'Copy short biography',
      copiedShort: 'Copied short biography',
      fullBioTitle: 'Keynote & Grant Introduction',
      fullBioCount: '~125 words',
      copyFull: 'Copy full introduction',
      copiedFull: 'Copied full introduction',
      officialBioTitle: 'Official Academic Summary — Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed',
      officialBioHint: 'Ready for programs, press & committees',
      copyOfficial: 'Copy official summary',
      copiedOfficial: 'Copied official summary',
      keynotesHeading: 'Signature Keynote & Invited Talk Topics',
      keynoteTopics: [
        {
          title: 'Clinical AI for Early Detection in Resource-Constrained Healthcare',
          abstract:
            'Lessons from developing interpretable breast cancer and thoracic imaging pipelines—bridging feature selection, deep learning ensembles, and real clinical deployment constraints.',
        },
        {
          title: 'From University Lab to National Scale: Designing Applied AI Talent Pipelines',
          abstract:
            'How Egypt’s MCIT Digilians Applied AI & Data Analytics track structures practice-first standards to move 210+ fellows from theoretical coursework to production readiness.',
        },
        {
          title: 'Engineering Innovation Units as Global Launchpads for Student Research',
          abstract:
            'Operational blueprints from CISU Shoubra for mobilizing department ambassadors, running flagship tech expos, and coaching undergraduate teams to international podiums.',
        },
      ],
      contactKicker: 'Official Institutional Contact',
      contactTitle: 'Benha University',
      department: 'Department of Electrical Engineering',
      institution: 'Shoubra Faculty of Engineering, Benha University',
      location: 'Cairo, Egypt',
      writeEmail: 'Write an email',
      copyEmail: 'Copy email',
      copied: 'Copied',
    },
    enhancements: {
      searchTrigger: 'Quick Search',
      backToTop: 'Back to top',
      heroStatus: 'Open for Keynotes & International Research Collaborations',
      portraitBadgeTitle: 'Clinical AI & Medical ML',
      portraitBadgeSub: 'Assoc. Prof. · Benha Univ.',
      visualShowcaseKicker: 'Documented Visual Archive · Click Any Plate to Enlarge',
      visualShowcaseHeading: 'Signature Academic, National & International Moments',
      commandPalette: {
        placeholder: 'Search 33 publications, monograph chapters, or quick actions...',
        empty: 'No matching publications, sections, or actions found.',
        sectionsGroup: 'Monograph Chapters',
        actionsGroup: 'Quick Actions',
        publicationsGroup: 'Peer-Reviewed Publications',
        actionDownloadCv: 'Download Academic CV (PDF)',
        actionCopyBio: 'Copy Official Credential Bio',
        actionToggleTheme: 'Toggle Light / Dark Theme',
        actionSwitchLang: 'Switch to Arabic Edition',
        actionPrint: 'Print Academic Dossier',
        closeLabel: 'Close command palette',
        hintNavigate: 'Navigate',
        hintSelect: 'Select',
        hintClose: 'Close',
      },
      citationModal: {
        title: 'Export Academic Citation',
        subtitle: 'Switch formats for instant copy or BibTeX file download',
        tabApa: 'APA',
        tabIeee: 'IEEE',
        tabBibtex: 'BibTeX',
        copyBtn: 'Copy Citation',
        copiedBtn: 'Copied Citation',
        downloadBibBtn: 'Download .bib',
        closeLabel: 'Close citation dialog',
        openCiteBtn: 'Cite',
      },
      inquiryComposer: {
        heading: 'Interactive Collaboration Composer',
        subtitle:
          'Select a pathway and enter brief details to generate a structured academic inquiry ready to copy or launch in your mail client.',
        trackLabel: 'Inquiry Pathway',
        nameLabel: 'Your Name & Title',
        namePlaceholder: 'e.g., Prof. Sarah Miller',
        orgLabel: 'Institution or Conference',
        orgPlaceholder: 'e.g., IEEE Biomedical AI Symposium',
        notesLabel: 'Brief Proposal or Invitation Details',
        notesPlaceholder: 'Share scope, target dates, or research alignment...',
        previewLabel: 'Structured Message Preview',
        openMailBtn: 'Open in Mail Client',
        copyDraftBtn: 'Copy Message Draft',
        copiedDraftToast: 'Inquiry draft copied to clipboard',
        greeting: 'Dear Assoc. Prof. Aya Hossam,',
        senderPrefix: 'I am reaching out as',
        fromPrefix: 'from',
        regardingPrefix: 'Regarding:',
        closing: 'With warm regards,',
      },
      toasts: {
        bioCopied: 'Official academic biography copied to clipboard',
        citationCopied: 'Formatted citation copied to clipboard',
        bibDownloaded: 'BibTeX citation file downloaded',
        emailCopied: 'Institutional email address copied',
      },
    },
  },

  ar: {
    metaDescription:
      'أ.م.د. آية حسام الدين محمود أحمد، أستاذ مساعد بقسم الهندسة الكهربائية بكلية الهندسة بشبرا جامعة بنها. أبحاث الذكاء الاصطناعي الطبي للتشخيص المبكر، ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا)، ١ dataset منشورة على Zenodo، وحقّا ملكية فكرية مسجّلان (2 copyrights)، مدير وحدة دعم الإبداع والابتكار، ورئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات بوزارة الاتصالات.',
    nav: {
      brand: 'أ.م.د. آية حسام',
      overview: 'الرئيسية',
      primaryNavLabel: 'التنقل الرئيسي',
      mobileNavLabel: 'قائمة التنقل للجوال',
      links: {
        '/research': 'الأبحاث',
        '/innovation': 'الابتكار',
        '/teaching': 'التدريس',
        '/recognition': 'التكريم',
        '/collaborate': 'التعاون',
      },
      downloadCv: 'السيرة الذاتية',
      downloadCvFull: 'تحميل السيرة الذاتية الأكاديمية',
      openMenu: 'فتح قائمة التنقل',
      closeMenu: 'إغلاق قائمة التنقل',
      skipToMain: 'انتقل إلى المحتوى الرئيسي',
    },
    editionBar: {
      facultyLine: 'كلية الهندسة بشبرا · جامعة بنها · القاهرة، مصر',
      editionLabel: 'السجل الأكاديمي الرسمي · ديسمبر 2026',
      langSwitchLabel: 'تبديل لغة الموقع',
      enBtn: 'الإنجليزية',
      arBtn: 'العربية',
      printLabel: 'طباعة',
    },
    routeTitles: {
      '/': 'أ.م.د. آية حسام الدين محمود أحمد · الذكاء الاصطناعي الطبي والريادة الأكاديمية',
      '/research': 'الإنتاج العلمي · ٣٢ بحثًا محكّمًا + ١ preprint · أ.م.د. آية حسام',
      '/innovation': 'قيادة الابتكار ووحدة دعم الإبداع بهندسة شبرا · أ.م.د. آية حسام',
      '/teaching': 'التدريس الأكاديمي والمؤهلات العلمية والخبرات الهندسية · أ.م.د. آية حسام',
      '/recognition': 'الأوسمة والجوائز والمسيرة الأكاديمية (2012–2026) · أ.م.د. آية حسام',
      '/collaborate': 'التعاون البحثي والملف التعريفي للمؤتمرات · أ.م.د. آية حسام',
    },
    notFound: {
      code: '404 · الصفحة غير متوفرة',
      title: 'الصفحة المطلوبة غير متوفرة.',
      body: 'يمكنك العودة إلى الصفحة الرئيسية أو استعراض السجل الكامل للأبحاث المحكّمة.',
      homeBtn: 'العودة للرئيسية',
      researchBtn: 'استعراض الأبحاث',
    },
    footer: {
      departmentLine: 'قسم الهندسة الكهربائية · الذكاء الاصطناعي الطبي والابتكار الهندسي',
      monographIndex: 'أقسام البورتفوليو الأكاديمي',
      verifiedIds: 'المعرّفات والمنصات العلمية الموثّقة',
      chapters: [
        { path: '/research', label: '01 · الأبحاث والتحكيم الدولي' },
        { path: '/innovation', label: '02 · الابتكار وريادة الطلاب' },
        { path: '/teaching', label: '03 · التدريس والمؤهلات والمهارات' },
        { path: '/recognition', label: '04 · الأوسمة والجوائز الأكاديمية' },
        { path: '/collaborate', label: '05 · التعاون والملف الإعلامي' },
      ],
      idPrefix: 'معرّف أوركيد',
      editionPrefix: 'إصدار ديسمبر 2026',
      academicCv: 'السيرة الذاتية الأكاديمية',
      printDossier: 'طباعة الملف',
      switchLangBtn: 'النسخة الإنجليزية',
      lightTheme: 'المظهر النهاري',
      darkTheme: 'المظهر الداكن',
    },
    lightbox: {
      plateLabel: 'صورة',
      singlePlate: 'صورة توثيقية',
      close: 'إغلاق عارض الصور',
      prev: 'الصورة السابقة',
      next: 'الصورة التالية',
    },
    chatbot: {
      launcherLabel: 'المساعد الأكاديمي الذكي',
      launcherTooltip: 'اسأل عن الأبحاث أو الخبرات أو فرص التعاون',
      title: 'المساعد الأكاديمي الذكي',
      subtitle: 'مرتكز على السيرة الموثّقة و٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا)',
      welcomeTitle: 'مرحباً بك، كيف أساعدك؟',
      welcomeBody:
        'يمكنك الاستفسار عن أبحاث أ.م.د. آية حسام في الذكاء الاصطناعي الطبي، وسجلها العلمي البالغ ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا) و١ dataset منشورة على Zenodo، وحقّي الملكية الفكرية (2 copyrights)، أو قيادتها لوحدة دعم الإبداع ومسار مبادرة الرواد الرقميون، أو سبل التعاون والمنح.',
      suggestedHeading: 'أسئلة مقترحة للبدء',
      suggestedPrompts: [
        'لخّص أبرز إنجازاتها في الذكاء الاصطناعي وتشخيص سرطان الثدي',
        'ما هي أعلى أبحاثها استشهاداً وحقوق الملكية الفكرية المسجّلة؟',
        'حدّثني عن دورها في وحدة دعم الإبداع ومبادرة الرواد الرقميون',
        'كيف يمكن التعاون معها في المنح البحثية أو الإشراف والمؤتمرات؟',
      ],
      placeholder: 'اكتب سؤالك حول الأبحاث أو الدرجات أو التعاون...',
      sendLabel: 'إرسال السؤال',
      thinkingLabel: 'جارٍ مراجعة الملف الأكاديمي الموثّق...',
      resetLabel: 'محادثة جديدة',
      closeLabel: 'إغلاق المساعد',
      copyLabel: 'نسخ الإجابة',
      copiedLabel: 'تم النسخ',
      retryLabel: 'إعادة المحاولة',
      relatedSectionsLabel: 'انتقل إلى القسم المرتبط',
      errorFallback: 'تعذّر الاتصال بالمساعد الذكي حالياً، يُرجى إعادة المحاولة بعد قليل.',
      disclaimer: 'تستند جميع الإجابات حصراً إلى السجل الأكاديمي والسيرة الذاتية الموثّقة.',
    },
    home: {
      kickerItems: ['الهندسة الكهربائية', 'الذكاء الاصطناعي الطبي', 'جامعة بنها'],
      headline: 'ذكاء اصطناعي طبي يرتقي بالتشخيص المبكر، وريادة أكاديمية وهندسية راسخة الأثر.',
      subheadline:
        'تقود أ.م.د. آية حسام الدين محمود أحمد أبحاث التعلم الآلي التطبيقي للكشف المبكر عن سرطان الثدي وأمراض الصدر، إلى جانب إدارتها لوحدة دعم الإبداع والابتكار بهندسة شبرا ورئاستها لمسار الذكاء الاصطناعي التطبيقي وتحليل البيانات بوزارة الاتصالات.',
      fullName: 'أ.م.د. آية حسام الدين محمود أحمد',
      since: 'أستاذ مساعد منذ عام 2024',
      secondaryRoles: [
        'مدير وحدة دعم الإبداع والابتكار — كلية الهندسة بشبرا، جامعة بنها',
        'رئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات — دبلومة الرواد الرقميون، وزارة الاتصالات',
      ],
      primaryCta: 'استعراض الأبحاث والمؤشرات العلمية',
      secondaryCta: 'التعاون البحثي والملف الإعلامي',
      plateLabel: 'الصورة الرسمية',
      location: 'القاهرة، مصر',
      idPrefix: 'معرّف أوركيد',
      metrics: [
        {
          value: '32 + 1',
          label: '٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا)',
          detail: 'بين 2015 و2026 · 10 كباحث أول و21 كباحث رئيسي ومشرف',
          route: '/research',
        },
        {
          value: '264',
          label: 'Google Scholar: 264 citations · h-index 8',
          detail: 'OpenAlex: 201 citations · h-index 7 · i10 5',
          href: 'https://scholar.google.com/citations?user=puCflo4AAAAJ&hl=en',
        },
        {
          value: '2',
          label: 'حقّا ملكية فكرية مسجّلان (2 copyrights)',
          detail: 'إيداعا 003595 و003596 (سبتمبر 2020) · + ١ dataset على Zenodo',
          route: '/research',
        },
        {
          value: '210',
          label: 'متدربين في مسار الذكاء الاصطناعي',
          detail: 'قيادة المسار التطبيقي بمبادرة الرواد الرقميون · وفرق طلابية متوّجة دولياً',
          route: '/teaching',
        },
      ],
      datasetLine: '١ dataset منشورة على Zenodo، ١٠ ديسمبر ٢٠٢٦، DOI 10.5281/zenodo.25053041',
      bioKicker: 'نبذة أكاديمية · الأولى على الكلية عام 2012',
      bioTitle: 'السيرة الأكاديمية والمهنية',
      bioSubtitle:
        'قسم الهندسة الكهربائية · كلية الهندسة بشبرا، جامعة بنها · القاهرة، مصر',
      shortBio:
        'أ.م.د. آية حسام الدين محمود أحمد أستاذ مساعد بقسم الهندسة الكهربائية بكلية الهندسة بشبرا — جامعة بنها. تركز أبحاثها على تطوير أنظمة الذكاء الاصطناعي القابل للتفسير ومعالجة الصور الطبية للتشخيص السريري المبكر، بسجل علمي يضم ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا)، و١ dataset منشورة على Zenodo، وحقَّي ملكية فكرية مسجّلَين (2 copyrights)، و264 استشهاداً (h-index 8) على Google Scholar.',
      longBio: [
        'وُلدت في القاهرة وتخرجت الأولى على كلية الهندسة بشبرا عام 2012 في تخصص هندسة الاتصالات والإلكترونيات بتقدير امتياز مع مرتبة الشرف (مشروع التخرج: السبورة البيضاء الذكية بتقدير امتياز)، وحصلت على جائزة أفضل طالبة من رئيس جامعة بنها ومن وزير التعليم العالي وجائزة أفضل مهندسة من نقابة المهندسين المصرية. نالت درجة الماجستير عام 2015 في «كفاءة الطاقة لشبكات الاستشعار اللاسلكية» والدكتوراه عام 2019 في «نظام كشف ذكي لتشخيص سرطان الثدي».',
        'بعد ترقيتها إلى درجة أستاذ مساعد عام 2024، جمعت بين التميز البحثي المعملي والقيادة المؤسسية واسعة النطاق؛ إذ يعكس سجلها المكوّن من ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا) تدرجاً بحثياً قيادياً واضحاً من باحثة أولى في 10 دراسات تأسيسية (2015–2021) إلى باحثة رئيسية ومشرفة في أكثر من 21 ورقة بحثية متعددة التخصصات (2021–2026). وتتولى حالياً إدارة وحدة دعم الإبداع والابتكار بهندسة شبرا، كما تشارك في مكتب مستشار وزير الاتصالات لتنمية المهارات التكنولوجية وتقود مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في دبلومة الرواد الرقميون لـ 210 متدربين.',
      ],
      expandBio: 'قراءة السيرة الأكاديمية الكاملة',
      collapseBio: 'عرض الملخص الموجز',
      downloadFullCv: 'تحميل السيرة الذاتية الكاملة (8 صفحات)',
      credentialCard: {
        eyebrow: 'بطاقة التعريف الأكاديمية الرسمية',
        name: 'أ.م.د. آية حسام الدين محمود أحمد',
        rank: 'أستاذ مساعد بقسم الهندسة الكهربائية (الإلكترونيات والاتصالات)',
        institution: 'كلية الهندسة بشبرا — جامعة بنها، القاهرة، مصر',
        roles: [
          'مدير وحدة دعم الإبداع والابتكار — كلية الهندسة بشبرا، جامعة بنها',
          'رئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات — دبلومة الرواد الرقميون، وزارة الاتصالات',
          '٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا) · حقّا ملكية فكرية مسجّلان (2 copyrights)',
        ],
        copyBtn: 'نسخ البطاقة التعريفية الرسمية',
        copiedBtn: 'تم نسخ البطاقة الرسمية',
        copyHint: 'جاهزة للمؤتمرات واللجان',
        copyText:
          'أ.م.د. آية حسام الدين محمود أحمد، أستاذ مساعد بقسم الهندسة الكهربائية بكلية الهندسة بشبرا — جامعة بنها، تخرجت الأولى على الكلية عام 2012 بتقدير امتياز مع مرتبة الشرف، وحصلت على الماجستير عام 2015 والدكتوراه عام 2019 في أنظمة الذكاء الاصطناعي للتشخيص المبكر لسرطان الثدي. لها ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا) و١ dataset منشورة على Zenodo وحقّا ملكية فكرية مسجّلان (2 copyrights)، كما تشغل منصب مدير وحدة دعم الإبداع والابتكار بهندسة شبرا، ورئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في دبلومة الرواد الرقميون بوزارة الاتصالات وتكنولوجيا المعلومات.',
      },
      executiveBand: {
        eyebrow: 'مرتكزات الأثر العلمي والمؤسسي',
        title: 'من الريادة البحثية في الذكاء الاصطناعي الطبي إلى بناء الكفاءات الهندسية وطنياً.',
        subtitle:
          'منظومة متكاملة تجمع بين النشر العلمي الرصين وقواعد البيانات البحثية المفتوحة وحقوق الملكية الفكرية، ورعاية الابتكار الهندسي الطلابي، وتأهيل الكوادر المتخصصة في الذكاء الاصطناعي التطبيقي.',
        ctaLabel: 'استعراض ملف الأبحاث والإنتاج العلمي كاملاً',
        pillars: [
          {
            num: '١',
            title: 'الذكاء الاصطناعي الطبي والإنتاج العلمي',
            detail:
              '٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا) لدى كبريات دور النشر العالمية، و١ dataset منشورة على Zenodo، وحقّا ملكية فكرية مسجّلان (2 copyrights).',
          },
          {
            num: '٢',
            title: 'وحدة دعم الإبداع والابتكار بهندسة شبرا',
            detail:
              'تأهيل وتمكين 60 سفيراً للابتكار وعرض 37 نموذجاً هندسياً في ملتقى شبرا التقني 2026، وتوجيه الفرق الطلابية لحصد المركز الأول دولياً مرتين (منحة فرنسا) والثالث عالمياً في مسابقة سيمنز.',
          },
          {
            num: '٣',
            title: 'بناء الكفاءات المتخصصة — وزارة الاتصالات',
            detail:
              'قيادة الحوكمة الأكاديمية وضمان الجودة ومشاريع التخرج لـ 210 متدربين في مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات بمبادرة الرواد الرقميون.',
          },
        ],
      },
      chaptersHeading: 'أقسام البورتفوليو الأكاديمي',
      chaptersEnter: 'استعراض القسم',
      chaptersRange: '01 — 05',
      chapters: [
        {
          num: '01',
          path: '/research',
          title: 'الأبحاث والإنتاج العلمي',
          summary: '٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا)، ١ dataset على Zenodo، والمراجعات العلمية.',
        },
        {
          num: '02',
          path: '/innovation',
          title: 'الابتكار وريادة الطلاب',
          summary: '60 سفيراً للابتكار، 37 نموذجاً هندسياً في ملتقى 2026 وتتويج طلابي عالمي.',
        },
        {
          num: '03',
          path: '/teaching',
          title: 'التدريس والمؤهلات والمهارات',
          summary: 'رسائل الدكتوراه والماجستير، مصفوفة الخبرات التقنية ومسار الرواد الرقميون.',
        },
        {
          num: '04',
          path: '/recognition',
          title: 'الأوسمة والجوائز',
          summary: 'مسيرة 14 عاماً من التفوق (2012–2026)، الأولى على الكلية، ودروع التميز البحثي.',
        },
        {
          num: '05',
          path: '/collaborate',
          title: 'التعاون والملف الإعلامي',
          summary: 'الشراكات البحثية والمنح، 7 منصات علمية موثّقة وسير تعريفية معتمدة للمؤتمرات.',
        },
      ],
      newsHeading: 'أحدث الأنشطة الأكاديمية والمؤسسية',
      updatedLabel: 'آخر تحديث: ديسمبر 2026',
      linkedinAction: 'عرض المنشور الرسمي على لينكدإن',
      news: [
        {
          date: '26 نوفمبر 2026',
          category: 'مناقشة رسائل علمية',
          title: 'مُناقِش خارجي — مناقشة رسالة ماجستير بكلية الهندسة، جامعة قناة السويس',
          summary:
            'المشاركة في لجنة الحكم والمناقشة لرسالة الماجستير بكلية الهندسة في جامعة قناة السويس لتقييم الأبحاث الهندسية التطبيقية.',
          link: 'https://www.linkedin.com/feed/update/urn:li:activity:7531871461653835777/',
          image: '/media/thesis-defense.jpg',
          imageAlt: 'أ.م.د. آية حسام مع لجنة مناقشة رسالة الماجستير بجامعة قناة السويس',
        },
        {
          date: '21 نوفمبر 2026',
          category: 'مبادرة وطنية للذكاء الاصطناعي',
          title: 'ملتقى التوظيف لمبادرة الرواد الرقميون — وزارة الاتصالات وتكنولوجيا المعلومات',
          summary:
            'مشاركة 210 متدربين من مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في مقابلات مع كبرى شركات التكنولوجيا بحضور معالي وزير الاتصالات وتكنولوجيا المعلومات.',
          link: 'https://www.linkedin.com/feed/update/urn:li:activity:7531592341745188864/',
          image: '/media/digilians-forum.jpg',
          imageAlt: 'فريق قيادة مبادرة الرواد الرقميون في ملتقى التوظيف 2026',
        },
        {
          date: '17–19 نوفمبر 2026',
          category: 'لجان ومؤتمرات دولية',
          title: 'المؤتمر العربي للطاقة والذكاء الاصطناعي — جامعة الدول العربية، القاهرة',
          summary:
            'عضوية اللجنة التنظيمية وإلقاء كلمة علمية من منصة جامعة الدول العربية بالقاهرة.',
          image: '/media/podium-arab-league.jpg',
          imageAlt: 'أ.م.د. آية حسام تتحدث من منصة جامعة الدول العربية بالقاهرة',
        },
        {
          date: '11 نوفمبر 2026',
          category: 'مبادرة وطنية للذكاء الاصطناعي',
          title: 'مهرجان ومعرض تكنولوجيا المعلومات بالقاهرة — عرض دبلومة الرواد الرقميون',
          summary:
            'عرض تفاصيل الدبلومة المتخصصة الممتدة لتسعة أشهر عبر أربعة مسارات بمشاركة فريق وزارة الاتصالات وتكنولوجيا المعلومات في المعرض الدولي للتكنولوجيا.',
          link: 'https://www.linkedin.com/feed/update/urn:li:activity:7531719551118471168/',
          image: '/media/digilians-ict.jpg',
          imageAlt: 'أ.م.د. آية حسام مع فريق وزارة الاتصالات في جناح الرواد الرقميون بمهرجان التكنولوجيا',
        },
      ],
    },
    research: {
      kicker: 'المحور الأول · الإنتاج العلمي والمراجعات وسجل النشر',
      headline: 'ذكاء اصطناعي تطبيقي يصنع الفارق في دقة التشخيص الطبي المبكر.',
      lead: 'مسيرة بحثية ممتدة لأكثر من عقد أثمرت ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا)، و١ dataset منشورة على Zenodo، واستشهادات Google Scholar: 264 citations · h-index 8، وOpenAlex: 201 citations · h-index 7 · i10 5، وحقَّي ملكية فكرية مسجّلَين (2 copyrights) — بتدرج علمي واضح من باحثة أولى إلى باحثة رئيسية ومشرفة عبر ستة محاور هندسية.',
      analytics: {
        eyebrow: 'المؤشرات الببليومترية الموثّقة · Google Scholar و OpenAlex (مفصولة حسب المصدر)',
        title: 'الإنتاج العلمي وزخم الاستشهادات والريادة البحثية',
        tabPubs: 'الأبحاث السنوية (2015–2026)',
        tabCites: 'نمو الاستشهادات (OpenAlex)',
        tabLeadership: 'الريادة البحثية والناشرون',
        scholarLabel: 'Google Scholar · استشهادات',
        hIndexPrefix: 'h-index',
        openAlexLabel: 'OpenAlex · استشهادات',
        openAlexSub: 'h-index 7 · i10 5',
        meanCitednessLabel: 'متوسط OpenAlex (سنتان)',
        meanCitednessSub: 'قفزة من 39 (2024) إلى 63 (2025)',
        authorshipLabel: 'باحث أول / باحث رئيسي',
        authorshipSub: 'باحث مشارك',
        annualPubsTitle: 'الإنتاج البحثي السنوي',
        peakHint: 'اضغط على أي عمود لتصفية السجل · الذروة: 2022 (8 أبحاث) و2026 (5 أبحاث)',
        yearsFoot: 'السنوات المعروضة من 2015 حتى 2026',
        clearYearFilter: 'إلغاء تصفية السنة',
        annualCitesTitle: 'مسار نمو الاستشهادات السنوية (قاعدة أوبن أليكس)',
        citesSurge: 'نمو سنوي +61.5% (39 في 2024 ← 63 في 2025)',
        openAlexSource: 'المصدر: منصة أوبن أليكس العلمية (26 عملاً مفهرساً · 2018–2026)',
        verifyOpenAlex: 'التحقق عبر أوبن أليكس',
        eraTitle: 'تطور الدور البحثي عبر المراحل الزمنية (2015–2026)',
        eraHint: 'تدرج منهجي من التأليف الأول في الأبحاث التأسيسية إلى الإشراف وقيادة الفرق البحثية',
        publishersTitle: 'توزيع الأبحاث حسب دور النشر والهيئات العلمية',
        publishersCountSuffix: 'أبحاث',
        firstAuthorLabel: 'باحث أول',
        seniorAuthorLabel: 'باحث رئيسي ومشرف',
        coAuthorLabel: 'باحث مشارك',
        domainShareTitle: 'التوزيع حسب المحور البحثي',
        domainsCount: '6 محاور بحثية',
        workSingular: 'عمل بحثي',
        workPlural: 'أعمال بحثية',
        citationsWord: 'استشهاداً',
        partialYear: '(سنة جارية)',
      },
      peerReview: {
        eyebrow: 'سجل المراجعات العلمية · ORCID',
        title: 'المراجعات العلمية الموثّقة',
        verifyOrcid: 'التحقق عبر ORCID',
        issnPrefix: 'ISSN',
        description:
          '٣ مراجعات لصالح Alexandria Engineering Journal (Elsevier)، ٢٠٢٥–٢٠٢٦، موثّقة على ORCID',
        verifiedReviewsLabel: 'مراجعات موثّقة',
        yearPrefix: 'عام',
      },
      pillarsHeading: 'المحاور البحثية الرئيسية',
      pillarsHint: 'اختر أي محور لتصفية أرشيف الأبحاث أدناه',
      domainPrefix: 'محور',
      worksWord: 'أعمال',
      activeFilterClear: 'تصفية نشطة · إلغاء',
      filterAction: 'تصفية الأبحاث ↓',
      themes: [
        {
          id: 0,
          title: 'الذكاء الاصطناعي للكشف المبكر عن سرطان الثدي',
          shortTitle: 'تشخيص سرطان الثدي',
          description:
            'الأساس البحثي لرسالة الدكتوراه: تجزئة الصور الحرارية، واختيار الخصائص بخوارزميات سرب الجسيمات، والمصنفات التجميعية لرصد الأورام مبكراً.',
        },
        {
          id: 1,
          title: 'الذكاء الاصطناعي لتصوير أمراض الصدر وكوفيد-19',
          shortTitle: 'تصوير الصدر والرئة',
          description:
            'أنظمة التعلم العميق والشبكات العصبية الضبابية التكيفية والدمج التجميعي للفرز السريع لأمراض الصدر والالتهاب الرئوي وكوفيد-19 من الأشعة المقطعية والسينية.',
        },
        {
          id: 2,
          title: 'كفاءة الطاقة في شبكات الاستشعار اللاسلكية والاتصال الضوئي',
          shortTitle: 'شبكات الاستشعار والاتصال الضوئي',
          description:
            'بروتوكولات الوصول التعاوني، وخوارزميات التجميع، ودمج شبكات الاستشعار مع تقنيات الاتصال الضوئي اللاسلكي والنفاذ المتعدد غير المتعامد لإطالة عمر الشبكة.',
        },
        {
          id: 3,
          title: 'الذكاء الاصطناعي وإنترنت الأشياء لأنظمة الطاقة الشمسية',
          shortTitle: 'الطاقة الشمسية وإنترنت الأشياء',
          description:
            'أنظمة مراقبة ذاتية للألواح الشمسية باستخدام المتحكمات الدقيقة اللاسلكية مع خوارزميات ذكاء اصطناعي لتعظيم القدرة الخارجة.',
        },
        {
          id: 4,
          title: 'الأنظمة الكهروميكانيكية الدقيقة وحصاد الطاقة والمواد النانوية',
          shortTitle: 'الأجهزة الدقيقة والمواد النانوية',
          description:
            'أبحاث هندسية متعددة التخصصات تشمل تحسين الميكروفونات الكهروضغطية الدقيقة، وهوائيات حصاد طاقة الترددات الراديوية، والمركبات النانوية ثنائية الأبعاد.',
        },
        {
          id: 5,
          title: 'الإنذار المبكر ودمج المستشعرات وأمن الصور',
          shortTitle: 'الإنذار المبكر وأمن البيانات',
          description:
            'شبكات استشعار منخفضة التكلفة للإنذار المبكر بالزلازل في السد العالي بأسوان، ودمج بيانات المستشعرات بالذكاء الاصطناعي لاستكشاف المعادن، وإخفاء تسلسلات الحمض النووي.',
        },
      ],
      topCitedHeading: 'أبرز الأبحاث الأعلى استشهاداً',
      scholarLink: 'الباحث العلمي من جوجل ↗',
      citationsUnit: 'استشهاد',
      doiBtn: 'الرابط المرجعي',
      ipHeading: 'حقّا ملكية فكرية مسجّلان (2 copyrights)',
      inventorsLabel: 'المبتكرون:',
      serviceHeading: 'الخدمة الأكاديمية واللجان العلمية',
      serviceItems: [
        {
          role: 'مراجعة علمية',
          event: 'Alexandria Engineering Journal (Elsevier)',
          period: '2025 – 2026',
          detail: '٣ مراجعات لصالح Alexandria Engineering Journal (Elsevier)، ٢٠٢٥–٢٠٢٦، موثّقة على ORCID.',
        },
        {
          role: 'عضو اللجنة التنظيمية ومتحدثة',
          event: 'المؤتمر العربي للطاقة والذكاء الاصطناعي — جامعة الدول العربية، القاهرة',
          period: '17–19 نوفمبر 2026',
          detail: 'المشاركة في اللجنة التنظيمية وإلقاء كلمة علمية من منصة جامعة الدول العربية بالقاهرة.',
        },
        {
          role: 'مُناقِش خارجي للرسائل العلمية',
          event: 'مناقشة رسالة ماجستير — كلية الهندسة، جامعة قناة السويس',
          period: '26 نوفمبر 2026',
          detail: 'عضوية لجنة الحكم والمناقشة لتقييم أبحاث الدراسات العليا الهندسية.',
        },
        {
          role: 'عضو اللجنة التنظيمية',
          event: 'المؤتمر الدولي الخامس والعشرون لأنظمة القوى الكهربائية بالشرق الأوسط',
          period: '2024',
          detail: 'التكريم بدرع تذكاري من رئيس المؤتمر أ.د. محمود سليمان هلال.',
        },
        {
          role: 'الإشراف على الدراسات العليا ومشاريع التخرج',
          event: 'كلية الهندسة بشبرا، جامعة بنها',
          period: '2019 – الحاضر',
          detail: 'الإشراف على رسائل الماجستير والدكتوراه ومشاريع التخرج في الذكاء الاصطناعي الطبي وإنترنت الأشياء والأنظمة المدمجة.',
        },
      ],
      archiveHeading: 'السجل الكامل للأبحاث والمنشورات العلمية',
      archiveLead:
        '٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا، 2015–2026) مع قوائم الباحثين المشاركين، وتوضيح الدور البحثي، وخيارات الفرز، وتصدير الاستشهاد المرجعي بضغطة واحدة.',
      datasetLine: '١ dataset منشورة على Zenodo، ١٠ ديسمبر ٢٠٢٦، DOI 10.5281/zenodo.25053041',
      showingPrefix: 'عرض',
      ofWord: 'من إجمالي',
      yearFilterPrefix: 'عام',
      allDomains: 'جميع المحاور',
      allYears: 'كل السنوات',
      allTypes: 'كل التصنيفات',
      allRoles: 'كل الأدوار',
      firstRole: 'باحث أول',
      seniorRole: 'باحث رئيسي',
      sortLabel: 'ترتيب النتائج',
      sortNewest: 'الأحدث نشراً',
      sortOldest: 'الأقدم نشراً',
      sortCited: 'الأعلى استشهاداً',
      searchPlaceholder: 'ابحث بعنوان البحث أو اسم المؤلف أو الدورية...',
      clearSearch: 'مسح البحث',
      chartFilteredPrefix: 'تصفية النتائج حسب عام',
      resetFilters: 'إعادة ضبط خيارات التصفية',
      emptyArchive: 'لا توجد أبحاث مطابقة لمعايير البحث الحالية.',
      bibtexBtn: 'نسخ المرجع',
      bibtexCopied: 'تم نسخ المرجع',
      venueLabels: {
        journal: 'دورية علمية محكّمة',
        conference: 'مؤتمر دولي محكّم',
        book_chapter: 'فصل في كتاب علمي',
        preprint: 'نسخة بحثية أولية',
      },
      roleLabels: {
        first: 'باحث أول',
        senior: 'باحث رئيسي ومشرف',
        coauthor: 'باحث مشارك',
      },
      galleryHeading: 'منصات المؤتمرات والمحافل الأكاديمية',
      galleryHint: 'صور توثيقية · اضغط للعرض المكبّر',
      galleryCaptions: [
        'إلقاء كلمة علمية من منصة جامعة الدول العربية — المؤتمر العربي للطاقة والذكاء الاصطناعي، القاهرة، نوفمبر 2026.',
        'مناقشة رسالة الدكتوراه مع لجنة الحكم والمناقشة — كلية الهندسة بشبرا، جامعة بنها، 2019.',
      ],
    },
    innovation: {
      kicker: 'المحور الثاني · قيادة الابتكار وريادة الأعمال الهندسية',
      headline: 'تمكين طلاب الهندسة من بلورة الفكرة الابتكارية حتى التتويج في المحافل الدولية.',
      lead: 'من خلال إدارتها لوحدة دعم الإبداع والابتكار بكلية الهندسة بشبرا — جامعة بنها، تشرف أ.م.د. آية حسام على تأهيل سفراء الابتكار بالأقسام العلمية، وتنظيم الملتقيات الهندسية الكبرى، وإعداد الفرق الطلابية للمنافسة في البطولات الدولية.',
      metrics: [
        { value: '60', label: 'سفيراً للابتكار تم تأهيلهم وتفعيل دورهم بأقسام الكلية (2025/2026)' },
        { value: '6', label: 'ملتقيات ومسابقات ابتكار مؤسسية كبرى أُقيمت خلال دورة 2025/2026' },
        { value: '12', label: 'مشروع تخرج مموّلاً من الجامعة بإشراف وحدة دعم الإبداع والابتكار' },
        { value: '37', label: 'نموذجاً هندسياً تطبيقياً عُرض في ملتقى شبرا للتكنولوجيا 2026' },
      ],
      metricsSource:
        'المصدر: التقرير السنوي المعتمد لإنجازات وحدة دعم الإبداع والابتكار بكلية الهندسة بشبرا للعام الجامعي 2025/2026.',
      podiumsHeading: 'تتويج الفرق الطلابية في المحافل الدولية (2025–2026)',
      podiums: [
        {
          rank: 'المركز الأول دولياً مرتين ومنحة فرنسا',
          project: 'فريق ري هيلبر للابتكار الطبي',
          detail:
            'حصد المركز الأول دولياً في مسابقة الابتكار الحيوي العربي 2025 وهاكاثون الذكاء الاصطناعي للشرق الأوسط وشمال أفريقيا، ونال منحة مشاركة دولية بفرنسا.',
        },
        {
          rank: 'المركز الثالث عالمياً',
          project: 'فريق باور مايند للأنظمة الذكية',
          detail: 'أحرز المركز الثالث عالمياً في مسابقة سيمنز الهندسية الدولية لتصميم الأنظمة الكهربائية المتقدمة.',
        },
        {
          rank: 'فريقان في التصفيات النهائية العالمية',
          project: 'مسابقة هواوي السحابية للمطورين',
          detail: 'تأهل فريقان من كلية الهندسة بشبرا إلى النهائيات الدولية لمسابقة هواوي السحابية للمطورين.',
        },
      ],
      galleryHeading: 'توثيق المعارض الهندسية والمسابقات واللجان الدولية',
      galleryHint: '3 صور توثيقية · اضغط للعرض الكامل',
      galleryCaptions: [
        'تكريم الفرق الطلابية الفائزة في ملتقى شبرا للتكنولوجيا 2026 (7 يوليو 2026).',
        'مع اللجنة التنظيمية لمسابقة الجسر الابتكاري بمشاركة 18 فريقاً من 11 جامعة مصرية.',
        'اللجنة التنظيمية للمؤتمر الدولي لأنظمة القوى الكهربائية 2024 مع متطوعي الفرع الطلابي لجامعة بنها.',
      ],
      eventsHeading: 'أبرز الفعاليات الكبرى بإشراف وحدة دعم الإبداع والابتكار',
      events: [
        {
          name: 'ملتقى شبرا للتكنولوجيا 2026',
          date: '7 يوليو 2026',
          detail: 'معرض ماراثون مشاريع التخرج والابتكار بمشاركة 37 نموذجاً هندسياً أمام قيادات الجامعة وممثلي الصناعة.',
        },
        {
          name: 'مسابقة الجسر الابتكاري بين الجامعات',
          date: '4 أغسطس 2026',
          detail: 'النسخة الافتتاحية بمشاركة 18 فريقاً هندسياً متنافساً من 11 جامعة مصرية.',
        },
        {
          name: 'تحدي مبتكري الذكاء الاصطناعي بهندسة شبرا 2026',
          date: 'دورة 2026',
          detail: 'المسابقة الرائدة بالكلية للذكاء الاصطناعي التطبيقي بمشاركة 20 فريقاً نهائياً عبر 7 مسارات.',
        },
      ],
      filmsHeading: 'عروض مرئية لنماذج الطلاب — ملتقى شبرا للتكنولوجيا 2026',
      watchFullFilm: 'مشاهدة الفيلم التوثيقي الكامل للملتقى',
      videoDemoLabel: 'عرض مرئي',
      openDrive: 'مشاهدة العرض',
      films: [
        {
          title: 'طيف — مساعد ذكاء اصطناعي لمحطات الطاقة الشمسية',
          duration: '1:39',
          description: 'نظام طلابي ذكي لفحص الألواح الشمسية، عزل الأعطال، وتحليل تراكم الأتربة بصرياً.',
          href: 'https://drive.google.com/file/d/1eujpqi26Sg0Oa4Wsj4eb41EnbBCHhTY6/view',
        },
        {
          title: 'روبوت خدمة ذاتي الحركة في ساحة المعرض',
          duration: '0:14',
          description: 'روبوت خدمة من تصميم الطلاب يتنقل بسلاسة وسط زوار ملتقى شبرا للتكنولوجيا 2026.',
          href: 'https://drive.google.com/file/d/1h6Vtk_GtRx8Tod2E0wpD7mF_mb95eO2G/view',
        },
        {
          title: 'عرض مشروع التخرج الروبوتي حورس بوت',
          duration: '0:05',
          description: 'فريق مشروع التخرج يستعرض قدرات منظومته الروبوتية أمام الزوار ولجنة التحكيم.',
          href: 'https://drive.google.com/file/d/1XkZ1ubqU3c6cdWy2JRA-neouLz3-Uiy-/view',
        },
      ],
    },
    teaching: {
      kicker: 'المحور الثالث · التدريس الأكاديمي والمؤهلات العلمية والخبرات التقنية',
      headline: 'تطوير تعليم الذكاء الاصطناعي التطبيقي من القاعات الجامعية إلى المبادرات الوطنية.',
      lead: 'على امتداد أربعة عشر عاماً من العمل الأكاديمي بكلية الهندسة بشبرا — جامعة بنها، تجمع أ.م.د. آية حسام بين تدريس مقررات البكالوريوس والدراسات العليا والإشراف البحثي، وبين رئاسة مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في دبلومة الرواد الرقميون بوزارة الاتصالات لتأهيل 210 متدربين.',
      digiliansHeading: 'دبلومة الرواد الرقميون بوزارة الاتصالات · مسار الذكاء الاصطناعي وتحليل البيانات',
      digiliansMeta: '210 متدربين · برنامج وطني متخصص (9 أشهر)',
      rolePrefix: 'الدور القيادي',
      digiliansRoles: [
        {
          index: '01',
          title: 'رئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات',
          detail:
            'الإشراف الأكاديمي على المناهج وتنسيق المحاضرين وضمان جودة مشروعات التخرج ومخرجات التعلم لـ 210 متدربين ضمن الدبلومة المتخصصة.',
        },
        {
          index: '02',
          title: 'مكتب مستشار وزير الاتصالات لتنمية المهارات التكنولوجية',
          detail:
            'الإسهام في تخطيط وتنفيذ المبادرات الوطنية لبناء القدرات الرقمية، والحوكمة الأكاديمية، وضمان الجودة، وإعداد مؤشرات الأداء الاستراتيجية.',
        },
        {
          index: '03',
          title: 'منهجية تدريب تطبيقية مرتبطة بمتطلبات الصناعة',
          detail:
            'تصميم مسارات تدريبية عملية تقوم على بيانات واقعية وبناء نماذج تعلم آلي قابلة للتشغيل الفعلي ومواءمة كفاءات الخريجين مع احتياجات سوق العمل التقني.',
        },
      ],
      pullQuote: '«البحث العلمي يصنع المعرفة، والتدريس الرصين يُضاعف أثرها في الأجيال.»',
      galleryCaptions: [
        'ملتقى التوظيف لمبادرة الرواد الرقميون 2026 بحضور معالي وزير الاتصالات وتكنولوجيا المعلومات.',
        'استعراض دبلومة الرواد الرقميون المتخصصة مع فريق وزارة الاتصالات خلال مهرجان تكنولوجيا المعلومات، نوفمبر 2026.',
        'بطاقة الاعتماد الرسمية كرئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في تقييم مشاريع التخرج، أغسطس 2026.',
      ],
      degreesKicker: 'المؤهلات والدرجات العلمية الموثّقة · 2012–2024',
      degreesHeading: 'الدرجات العلمية والرسائل والترتيب الأول على الكلية',
      degreesInstitution: 'جامعة بنها',
      degrees: [
        {
          year: '2024',
          degree: 'أستاذ مساعد في هندسة الإلكترونيات',
          institution: 'كلية الهندسة بشبرا، جامعة بنها',
          distinction: 'ترقية علمية · المجلس الأعلى للجامعات المصرية',
          notes: 'الترقية استناداً إلى الإنتاج العلمي المحكّم في الذكاء الاصطناعي الطبي، وشبكات الاستشعار، وإنترنت الأشياء، والأنظمة الكهروميكانيكية الدقيقة.',
        },
        {
          year: '2019',
          degree: 'دكتوراه الفلسفة في هندسة الإلكترونيات',
          institution: 'كلية الهندسة بشبرا، جامعة بنها',
          thesisLabel: 'عنوان رسالة الدكتوراه',
          thesisTitle: 'نظام كشف ذكي لتشخيص سرطان الثدي',
          notes: 'أسّست خطاً بحثياً ممتداً في الذكاء الاصطناعي الطبي لتجزئة الصور الحرارية واختيار الخصائص والمصنفات التجميعية للتشخيص المبكر.',
        },
        {
          year: '2015',
          degree: 'ماجستير العلوم في هندسة الإلكترونيات',
          institution: 'كلية الهندسة بشبرا، جامعة بنها',
          thesisLabel: 'عنوان رسالة الماجستير',
          thesisTitle: 'كفاءة الطاقة في شبكات الاستشعار اللاسلكية',
          notes: 'طوّرت بروتوكولات وصول تعاوني موفرة للطاقة وعالية الإنتاجية لشبكات الاستشعار اللاسلكية الموزعة.',
        },
        {
          year: '2012',
          degree: 'بكالوريوس هندسة الاتصالات والإلكترونيات',
          institution: 'كلية الهندسة بشبرا، جامعة بنها',
          distinction: 'الأولى على الكلية · التقدير العام: امتياز مع مرتبة الشرف',
          thesisLabel: 'مشروع التخرج',
          thesisTitle: 'السبورة البيضاء الذكية (التقدير: امتياز)',
          notes: 'حصلت على جائزتي أفضل طالبة من رئيس جامعة بنها ومن وزير التعليم العالي، وجائزة أفضل مهندسة من نقابة المهندسين المصرية.',
        },
      ],
      stackKicker: 'الكفاءات التقنية والقيادية الموثّقة',
      stackHeading: 'مصفوفة المهارات الهندسية والبرمجية والحوكمة الأكاديمية',
      stackLead:
        'الخبرات العملية في البرمجة والذكاء الاصطناعي والأنظمة المدمجة والمحاكاة الهندسية وإدارة الجودة الأكاديمية الموثّقة في السيرة الذاتية والأبحاث.',
      pillarPrefix: 'محور',
      competencies: [
        {
          index: '01',
          category: 'الذكاء الاصطناعي وتحليل البيانات والبرمجة',
          subtitle: 'النمذجة الطبية، التحليلات والحوسبة العلمية',
          items: [
            'لغة البرمجة بايثون',
            'بيئة الحوسبة الهندسية ماتلاب',
            'لغة البرمجة جافا',
            'إدارة واستعلام قواعد البيانات العلائقية',
            'منصة التنقيب والتعلم الآلي ويكا',
            'التعلم الآلي والتعلم العميق',
            'الرؤية الحاسوبية ومعالجة الصور الطبية',
            'تحليل البيانات وذكاء الأعمال وتصوير البيانات',
            'التنقيب عن البيانات واكتشاف الأنماط',
          ],
        },
        {
          index: '02',
          category: 'الأنظمة المدمجة والفوتونيات والمحاكاة الهندسية',
          subtitle: 'الأجهزة والعتاد، الاستشعار ومحاكاة الشبكات والبصريات',
          items: [
            'منصات أردوينو والمتحكمات الدقيقة',
            'بيئة القياس والتحكم المختبري لاب فيو',
            'هندسة وأنظمة التحكم الآلي',
            'الأنظمة الكهروميكانيكية البصرية الدقيقة',
            'محاكاة الشبكات والأنظمة البصرية',
            'إنترنت الأشياء والمتحكمات اللاسلكية',
            'شبكات الاستشعار اللاسلكية والاتصال الضوئي اللاسلكي',
          ],
        },
        {
          index: '03',
          category: 'الحوكمة الأكاديمية وقيادة البرامج الوطنية',
          subtitle: 'الجودة المؤسسية، التعليم الإلكتروني وبناء القدرات',
          items: [
            'الحوكمة الأكاديمية وضمان الجودة المؤسسية',
            'تطوير المناهج وتصميم مخرجات التعلم',
            'إدارة البرامج الأكاديمية وإدارة الابتكار',
            'أنظمة إدارة التعلم الإلكتروني والتحول الرقمي',
            'التقييم والقياس وإعداد مؤشرات الأداء الاستراتيجية',
            'التخطيط الاستراتيجي والتنسيق مع الشركاء',
          ],
        },
      ],
      appointmentsHeading: 'التدرج الأكاديمي — جامعة بنها',
      appointmentsLead:
        'أربعة عشر عاماً من التدرج الوظيفي الأكاديمي المتواصل في قسم الهندسة الكهربائية بكلية الهندسة بشبرا، جامعة بنها.',
      careerTimeline: [
        {
          period: '2024 – الحاضر',
          role: 'أستاذ مساعد بقسم الهندسة الكهربائية',
          institution: 'كلية الهندسة بشبرا، جامعة بنها',
          detail:
            'تدريس مقررات البكالوريوس والدراسات العليا في الذكاء الاصطناعي وتحليل البيانات وهندسة الإلكترونيات، والإشراف على الرسائل العلمية ومشاريع التخرج، وإدارة وحدة دعم الإبداع والابتكار.',
        },
        {
          period: '2019 – 2024',
          role: 'مدرّس بقسم الهندسة الكهربائية',
          institution: 'كلية الهندسة بشبرا، جامعة بنها',
          detail:
            'تدريس المقررات الهندسية والإشراف على مشاريع التخرج وتوسيع النشر الدولي في الذكاء الاصطناعي الطبي والطاقة الشمسية والأنظمة الدقيقة، مع تولي إدارة شؤون التعليم الإلكتروني بالكلية.',
        },
        {
          period: '2015 – 2019',
          role: 'مدرس مساعد',
          institution: 'كلية الهندسة بشبرا، جامعة بنها',
          detail:
            'تدريس المقررات المعملية والهندسية وإنجاز أبحاث رسالة الدكتوراه في أنظمة الكشف الذكي لسرطان الثدي التي نالتها عام 2019.',
        },
        {
          period: '2012 – 2015',
          role: 'معيدة',
          institution: 'كلية الهندسة بشبرا، جامعة بنها',
          detail:
            'تعيين الأولى على دفعتها والكلية عام 2012؛ دعم التدريس المعملي وإنجاز أبحاث رسالة الماجستير في كفاءة الطاقة لشبكات الاستشعار اللاسلكية عام 2015.',
        },
      ],
    },
    recognition: {
      kicker: 'المحور الرابع · الأوسمة والجوائز والمسيرة الأكاديمية',
      headline: 'أربعة عشر عاماً من التفوق الأكاديمي والتميّز البحثي (2012–2026).',
      lead: 'منذ تخرجها الأولى على كلية الهندسة بشبرا بتقدير امتياز مع مرتبة الشرف، نالت أ.م.د. آية حسام سلسلة متصلة من التكريمات المؤسسية في التميز البحثي والنشر الدولي، وجودة التدريس، وقيادة التعليم الإلكتروني والابتكار الجامعي.',
      milestonesHeading: 'أبرز المحطات الأكاديمية والقيادية',
      milestones: [
        {
          year: '2026',
          title: 'قيادة المسار الوطني للذكاء الاصطناعي والمؤتمرات العربية',
          detail:
            'رئيس مسار لـ 210 متدربين في مبادرة الرواد الرقميون بوزارة الاتصالات، مدير وحدة دعم الإبداع والابتكار بهندسة شبرا، وعضو اللجنة التنظيمية ومتحدثة في المؤتمر العربي للطاقة والذكاء الاصطناعي بجامعة الدول العربية.',
        },
        {
          year: '2025',
          title: 'تكريم عميد الكلية ومنصات التتويج العالمية',
          detail:
            'التكريم بشهادة تقدير من عميد الكلية أ.د. جمال عبد العزيز عن قيادة التعليم الإلكتروني في يوليو 2025، وفوز الفريق الطلابي بالمركز الأول دولياً مرتين.',
        },
        {
          year: '2024',
          title: 'الترقية إلى درجة أستاذ مساعد',
          detail:
            'الترقية إلى درجة أستاذ مساعد بقسم الهندسة الكهربائية بكلية الهندسة بشبرا — جامعة بنها، والمشاركة في اللجنة التنظيمية للمؤتمر الدولي لأنظمة القوى الكهربائية 2024.',
        },
        {
          year: '2022–2023',
          title: 'جائزة التميز في البحث العلمي والنشر الدولي وأفضل عضو هيئة تدريس',
          detail:
            'الفوز بجائزة جامعة بنها للتميز في البحث العلمي والنشر الدولي لعامين متتاليين (2022 و2023)، واختيارها كأفضل عضو هيئة تدريس بالقسم بتقييم الطلاب لعامين متتاليين (2023 و2024).',
        },
        {
          year: '2019',
          title: 'درجة الدكتوراه في هندسة الإلكترونيات (الذكاء الاصطناعي الطبي)',
          detail:
            'مناقشة رسالة الدكتوراه حول نظام الكشف الذكي لسرطان الثدي، مما أسّس لسجل بحثي يضم ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا) وحقَّي ملكية فكرية مسجّلَين (2 copyrights).',
        },
        {
          year: '2015',
          title: 'درجة الماجستير في هندسة الإلكترونيات',
          detail:
            'إتمام رسالة الماجستير حول كفاءة الطاقة في شبكات الاستشعار اللاسلكية بكلية الهندسة بشبرا، جامعة بنها.',
        },
        {
          year: '2012',
          title: 'الأولى على الكلية · أفضل طالبة وأفضل مهندسة',
          detail:
            'التخرج في المركز الأول على كلية الهندسة بشبرا بتقدير امتياز مع مرتبة الشرف ومشروع تخرج امتياز؛ التكريم من رئيس جامعة بنها ووزير التعليم العالي ونقابة المهندسين المصرية.',
        },
      ],
      honorsHeading: 'الأوسمة والدروع والجوائز المؤسسية',
      honors: [
        {
          period: '2026',
          title: 'درع التكريم من رئيس جامعة بنها (ملتقى شبرا للتكنولوجيا)',
          detail: 'تقديراً للقيادة والتنظيم المتميز لماراثون مشاريع التخرج بكلية الهندسة بشبرا.',
        },
        {
          period: '2026',
          title: 'درع التكريم من رئيس جامعة بنها (مسابقة الجسر الابتكاري)',
          detail: 'تقديراً لقيادة وتنظيم النسخة الافتتاحية من المسابقة الهندسية بين الجامعات المصرية.',
        },
        {
          period: '2025',
          title: 'شهادة تقدير من عميد كلية الهندسة بشبرا',
          detail: 'مُهداة من أ.د. جمال عبد العزيز تقديراً لجهودها خلال تولي إدارة شؤون التعليم الإلكتروني.',
        },
        {
          period: '2023 · 2024',
          title: 'جائزة أفضل عضو هيئة تدريس بالقسم (لعامين متتاليين)',
          detail: 'بناءً على تقييم الطلاب في قسم هندسة الاتصالات والإلكترونيات.',
        },
        {
          period: '2022 · 2023',
          title: 'جائزة جامعة بنها للتميز في البحث العلمي والنشر الدولي',
          detail: 'تكريم مؤسسي للتميز في النشر العلمي الدولي لعامين متتاليين.',
        },
        {
          period: '2012',
          title: 'جائزة أفضل طالبة وجائزة أفضل مهندسة (الأولى على الكلية)',
          detail: 'من رئيس جامعة بنها، ووزير التعليم العالي، ونقابة المهندسين المصرية.',
        },
      ],
      galleryHeading: 'توثيق مراسم التكريم والتقدير المؤسسي',
      galleryHint: '3 صور توثيقية · اضغط للعرض الكامل',
      galleryCaptions: [
        'تسلُّم شهادة التقدير من أ.د. جمال عبد العزيز عميد كلية الهندسة بشبرا — يوليو 2025.',
        'التكريم بدرع تذكاري خلال فعاليات ملتقى شبرا للتكنولوجيا 2026.',
        'جائزة أفضل عضو هيئة تدريس بالقسم، برفقة أ.د. هالة عبد القادر.',
      ],
    },
    collaborate: {
      kicker: 'المحور الخامس · الشراكات العلمية والملف التعريفي للمؤتمرات',
      headline: 'آفاق التعاون البحثي والشراكات الدولية والتحكيم الأكاديمي.',
      lead: 'تُرحّب أ.م.د. آية حسام الدين محمود أحمد بمقترحات التعاون البحثي والمشروعات المموّلة دولياً في الذكاء الاصطناعي الطبي والتعلم الآلي التطبيقي، وطلبات الإشراف والتحكيم الخارجي للرسائل العلمية، ودعوات التحكيم العلمي في الدوريات الدولية، والمشاركة متحدثاً رئيسياً في المؤتمرات واللجان العلمية.',
      pathwaysHeading: 'مسارات التواصل والتعاون الأكاديمي المباشر',
      composeEmail: 'مراسلة رسمية عبر البريد',
      pathways: [
        {
          title: 'الشراكات البحثية الدولية والمشروعات المموّلة',
          subject: 'تعاون بحثي ومنح دولية — الذكاء الاصطناعي الطبي',
          description:
            'إعداد مقترحات المنح البحثية المشتركة مع الجامعات والهيئات الدولية والمراكز السريرية، والنشر العلمي المشترك في الدوريات المحكّمة، والتعاون في دراسات الصور الطبية.',
          promptHint: 'يُرجى توضيح الجهة العلمية والمنحة المستهدفة أو نطاق البحث المقترح.',
        },
        {
          title: 'الإشراف الأكاديمي ومناقشة الرسائل العلمية',
          subject: 'استفسار حول الإشراف الأكاديمي أو مناقشة رسالة علمية',
          description:
            'التحكيم والمناقشة الخارجية لرسائل الماجستير والدكتوراه، والإشراف المشترك، واستقبال الباحثين في مجالات الذكاء الاصطناعي الطبي وإنترنت الأشياء والأنظمة الذكية.',
          promptHint: 'يُرجى ذكر الدرجة العلمية والجامعة وموضوع الرسالة والموعد المتوقع.',
        },
        {
          title: 'المتحدثون الرئيسيون والتحكيم الدولي واللجان العلمية',
          subject: 'دعوة متحدث رئيسي أو تحكيم علمي أو عضوية لجنة علمية',
          description:
            'إلقاء الكلمات الرئيسية في المؤتمرات، والتحكيم العلمي للدوريات الدولية المحكّمة، وعضوية اللجان الفنية للمؤتمرات الدولية، والاستشارات الأكاديمية لوحدات الابتكار وبرامج الذكاء الاصطناعي.',
          promptHint: 'يُرجى ذكر اسم المؤتمر أو الدورية وطبيعة المشاركة والتاريخ المقترح.',
        },
      ],
      kitKicker: 'ملف منظمي المؤتمرات والجهات الإعلامية · معتمد وجاهز للنشر',
      kitHeading: 'الملف التعريفي والإعلامي للمؤتمرات الدولية',
      kitLead:
        'نبذات تعريفية عربية رسمية وموثّقة جاهزة للنسخ المباشر، وصورة رسمية عالية الدقة، وعناوين مقترحة للمحاضرات الرئيسية في المؤتمرات الإقليمية والدولية.',
      headshotBtn: 'الصورة الرسمية عالية الدقة',
      cvBtn: 'السيرة الذاتية الأكاديمية',
      shortBioTitle: 'نبذة تعريفية موجزة لكتيّبات المؤتمرات',
      shortBioCount: 'نحو 55 كلمة',
      copyShort: 'نسخ النبذة الموجزة',
      copiedShort: 'تم نسخ النبذة الموجزة',
      fullBioTitle: 'سيرة تعريفية موسّعة لتقديم المحاضرات والمنح',
      fullBioCount: 'نحو 125 كلمة',
      copyFull: 'نسخ السيرة الموسّعة',
      copiedFull: 'تم نسخ السيرة الموسّعة',
      officialBioTitle: 'البطاقة التعريفية المعتمدة — أ.م.د. آية حسام الدين محمود أحمد',
      officialBioHint: 'معتمدة للمؤتمرات واللجان العلمية والبيانات الصحفية',
      copyOfficial: 'نسخ البطاقة المعتمدة',
      copiedOfficial: 'تم نسخ البطاقة المعتمدة',
      keynotesHeading: 'موضوعات مقترحة للمحاضرات والكلمات الرئيسية',
      keynoteTopics: [
        {
          title: 'الذكاء الاصطناعي الطبي للتشخيص المبكر في بيئات الرعاية الصحية ذات الموارد المحدودة',
          abstract:
            'خلاصة الخبرة البحثية في تطوير نماذج قابلة للتفسير لتشخيص سرطان الثدي وأمراض الصدر، وتحقيق التوازن بين دقة المصنفات التجميعية ومتطلبات التطبيق الإكلينيكي الواقعي.',
        },
        {
          title: 'من المختبر الجامعي إلى الأثر الوطني: هندسة برامج إعداد كوادر الذكاء الاصطناعي التطبيقي',
          abstract:
            'رؤية تطبيقية من قيادة مسار الذكاء الاصطناعي وتحليل البيانات بمبادرة الرواد الرقميون بوزارة الاتصالات في تأهيل أكثر من 210 متدربين لمتطلبات الصناعة.',
        },
        {
          title: 'وحدات الابتكار بكليات الهندسة بوصفها منصات انطلاق دولية لابتكارات الطلاب',
          abstract:
            'النموذج المؤسسي لوحدة دعم الإبداع والابتكار بهندسة شبرا في تأهيل سفراء الأقسام وتنظيم الملتقيات التقنية وتوجيه الفرق الطلابية للتتويج الدولي.',
        },
      ],
      contactKicker: 'التواصل المؤسسي الرسمي',
      contactTitle: 'جامعة بنها',
      department: 'قسم الهندسة الكهربائية',
      institution: 'كلية الهندسة بشبرا، جامعة بنها',
      location: 'القاهرة، جمهورية مصر العربية',
      writeEmail: 'مراسلة عبر البريد الرسمي',
      copyEmail: 'نسخ البريد الإلكتروني',
      copied: 'تم النسخ',
    },
    enhancements: {
      searchTrigger: 'بحث سريع',
      backToTop: 'العودة إلى الأعلى',
      heroStatus: 'نرحّب بدعوات المتحدثين الرئيسيين والشراكات البحثية الدولية',
      portraitBadgeTitle: 'الذكاء الاصطناعي الطبي',
      portraitBadgeSub: 'أستاذ مساعد · جامعة بنها',
      visualShowcaseKicker: 'التوثيق المصوّر · اضغط على أي صورة للعرض المكبّر',
      visualShowcaseHeading: 'محطات بارزة في المحافل العلمية والمبادرات الوطنية',
      commandPalette: {
        placeholder: 'ابحث في الأبحاث المنشورة، أقسام البورتفوليو، أو الإجراءات السريعة...',
        empty: 'لم يُعثر على نتائج مطابقة لعبارة البحث.',
        sectionsGroup: 'أقسام البورتفوليو الأكاديمي',
        actionsGroup: 'إجراءات فورية',
        publicationsGroup: 'الأبحاث العلمية المنشورة',
        actionDownloadCv: 'تحميل السيرة الذاتية الأكاديمية',
        actionCopyBio: 'نسخ النبذة التعريفية الرسمية',
        actionToggleTheme: 'تبديل المظهر الداكن والنهاري',
        actionSwitchLang: 'التبديل إلى النسخة الإنجليزية',
        actionPrint: 'طباعة الملف الأكاديمي',
        closeLabel: 'إغلاق نافذة البحث',
        hintNavigate: 'للتنقل',
        hintSelect: 'للاختيار',
        hintClose: 'للإغلاق',
      },
      citationModal: {
        title: 'تصدير المرجع والاستشهاد العلمي',
        subtitle: 'اختر الصيغة المرجعية المناسبة للنسخ الفوري أو تحميل الملف الببليوجرافي',
        tabApa: 'التوثيق الأكاديمي القياسي',
        tabIeee: 'التوثيق الهندسي المرقّم',
        tabBibtex: 'ملف ببليوجرافي',
        copyBtn: 'نسخ المرجع',
        copiedBtn: 'تم نسخ المرجع',
        downloadBibBtn: 'تحميل الملف الببليوجرافي',
        closeLabel: 'إغلاق نافذة التوثيق',
        openCiteBtn: 'توثيق',
      },
      inquiryComposer: {
        heading: 'نموذج صياغة المراسلات الأكاديمية الرسمية',
        subtitle:
          'اختر مسار التعاون وأدخل بياناتك الأساسية لتوليد رسالة أكاديمية رصينة جاهزة للنسخ أو الإرسال المباشر عبر البريد الرسمي.',
        trackLabel: 'مجال التواصل',
        nameLabel: 'الاسم الكامل والدرجة العلمية',
        namePlaceholder: 'مثال: أ.د. أحمد محمود',
        orgLabel: 'الجامعة أو المؤسسة أو المؤتمر',
        orgPlaceholder: 'مثال: كلية الهندسة أو اللجنة العلمية للمؤتمر',
        notesLabel: 'ملخص المقترح البحثي أو تفاصيل الدعوة',
        notesPlaceholder: 'اذكر المحور العلمي أو الموعد المقترح وأهداف التعاون...',
        previewLabel: 'معاينة نص المراسلة الرسمية',
        openMailBtn: 'إرسال عبر برنامج البريد',
        copyDraftBtn: 'نسخ نص الرسالة',
        copiedDraftToast: 'تم نسخ نص المراسلة الرسمية إلى الحافظة',
        greeting: 'الأستاذة المساعدة الدكتورة آية حسام، تحية طيبة وتقدير،',
        senderPrefix: 'أتواصل مع سيادتكم،',
        fromPrefix: 'من',
        regardingPrefix: 'الموضوع:',
        closing: 'وتفضلوا بقبول فائق الاحترام والتقدير،',
      },
      toasts: {
        bioCopied: 'تم نسخ النبذة التعريفية المعتمدة بنجاح',
        citationCopied: 'تم نسخ المرجع العلمي إلى الحافظة',
        bibDownloaded: 'تم تحميل الملف الببليوجرافي بنجاح',
        emailCopied: 'تم نسخ البريد الإلكتروني المؤسسي',
      },
    },
  },
};
