export type RoutePath =
  | '/'
  | '/research'
  | '/innovation'
  | '/teaching'
  | '/recognition'
  | '/collaborate';

export type VenueType = 'journal' | 'conference' | 'book_chapter' | 'preprint';
export type AuthorshipRole = 'first' | 'senior' | 'coauthor';

export interface ResearchTheme {
  id: number;
  title: string;
  shortTitle: string;
  description: string;
}

export interface Publication {
  id: string;
  themeId: number;
  year: number;
  title: string;
  authors: string[];
  authorshipRole: AuthorshipRole;
  venue: string;
  publisher?: string;
  venueType: VenueType;
  doi?: string;
  citations?: number;
}

export interface TopCitedPaper {
  citations: number;
  title: string;
  venue: string;
  year: number;
  doi: string;
}

export interface IntellectualProperty {
  title: string;
  issueNumber: string;
  date: string;
  inventors: string;
}

export interface AcademicProfileLink {
  name: string;
  handle: string;
  description: string;
  href: string;
}

export interface PeerReviewRecord {
  journal: string;
  publisher: string;
  quartile: string;
  issn: string;
  totalReviews: number;
  breakdown: { year: number; count: number }[];
  verificationSource: string;
  verificationUrl: string;
}

export interface AcademicDegree {
  year: string;
  degree: string;
  institution: string;
  distinction?: string;
  thesisLabel?: string;
  thesisTitle?: string;
  notes?: string;
}

export interface CompetencyGroup {
  index: string;
  category: string;
  subtitle: string;
  items: string[];
}

export interface OpenAlexAnnualCitation {
  year: number;
  citations: number;
  works: number;
}

export interface NewsItem {
  date: string;
  category: string;
  title: string;
  summary: string;
  link?: string;
  image?: string;
  imageAlt?: string;
}

export interface MediaPhoto {
  src: string;
  alt: string;
  caption: string;
  date?: string;
  orientation?: 'portrait' | 'landscape' | 'square';
}

export const PROFILE = {
  name: 'Assoc. Prof. Aya Hossam',
  fullOfficialName: 'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed',
  shortName: 'Aya Hossam',
  rank: 'Associate Professor of Electrical Engineering',
  department: 'Department of Electrical Engineering',
  institution: 'Shoubra Faculty of Engineering, Benha University',
  location: 'Cairo, Egypt',
  nationality: 'Egyptian',
  placeOfBirth: 'Cairo, Egypt',
  languages: 'Arabic (Native) · English (Professional Working Proficiency)',
  since: 'Associate Professor since 2024',
  secondaryRoles: [
    'Director, Creativity and Innovation Support Unit (CISU Shoubra)',
    'Track Head, Applied AI & Data Analytics — Digilians Diploma (MCIT)',
  ],
  email: 'aya.ahmed@feng.bu.edu.eg',
  orcid: '0000-0003-2797-6786',
  scopusId: '57218836723',
  openAlexId: 'A5062727829',
  sciProfilesId: '2606377',
  cvHref: '/Aya-Hossam-CV.pdf',
  headshotSrc: '/media/headshot.jpg',
  lastUpdated: 'December 2026',
  heroKicker: 'Electrical Engineering · Medical AI · Benha University',
  heroHeadline:
    'Clinical Artificial Intelligence for Early Diagnosis — and Scalable Engineering Leadership.',
  heroSubheadline:
    'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed leads applied machine learning research for early breast cancer and thoracic disease detection, and directs both faculty innovation at Benha University and Egypt’s national Applied AI & Data Analytics track.',
  shortBio:
    'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed is an Associate Professor of Electrical Engineering at Shoubra Faculty of Engineering, Benha University, Egypt. Her research develops explainable artificial intelligence and medical image-analysis systems for early clinical diagnosis—anchored by 32 peer-reviewed publications + 1 preprint (33 total), 1 research dataset on Zenodo, 2 registered copyrights, and Google Scholar: 264 citations · h-index 8.',
  longBioParagraphs: [
    'Born in Cairo, Egypt, she graduated first in her faculty in 2012 in Communications and Electronics Engineering (Excellent with Honors; Graduation Project: Smart White Board — Excellent), earning the Best Student Award from both the President of Benha University and the Minister of Higher Education alongside the Best Engineer Award from the Egyptian Engineers Syndicate. She earned her M.Sc. in 2015 (“Energy Efficiency of Wireless Sensor Networks”) and her Ph.D. in 2019 (“An Intelligent Detection System for Breast Cancer Diagnosis”).',
    'Promoted to Associate Professor in 2024, she bridges rigorous laboratory research with national scale. Across her 32 peer-reviewed publications + 1 preprint (33 total), her authorship trajectory reflects clear scholarly progression—from first author on 10 foundational studies (2015–2021) to senior supervisory author on 21+ interdisciplinary papers (2021–2026). She directs the Creativity and Innovation Support Unit (CISU Shoubra), contributes to the Office of the Advisor to the Minister of Communications and IT for Technological Skills Development, and leads the Applied AI & Data Analytics track in Egypt’s MCIT Digilians Diploma for 210 fellows.',
  ],
};

export const RESEARCH_DATASETS = [
  {
    enLine: '1 research dataset — Zenodo, 10 December 2026, DOI 10.5281/zenodo.25053041',
    arLine: '١ dataset منشورة على Zenodo، ١٠ ديسمبر ٢٠٢٦، DOI 10.5281/zenodo.25053041',
    repository: 'Zenodo',
    date: '10 December 2026',
    doi: '10.5281/zenodo.25053041',
    url: 'https://doi.org/10.5281/zenodo.25053041',
  },
];

export const ARABIC_PROFILE = {
  eyebrow: 'بطاقة التعريف الأكاديمية الرسمية',
  fullName: 'أ.م.د. آية حسام الدين محمود أحمد',
  rank: 'أستاذ مساعد بقسم الهندسة الكهربائية (الإلكترونيات والاتصالات)',
  institution: 'كلية الهندسة بشبرا — جامعة بنها، القاهرة، مصر',
  roles: [
    'مدير وحدة دعم الإبداع والابتكار (CISU) — كلية الهندسة بشبرا، جامعة بنها',
    'رئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات — مبادرة الرواد الرقميون (Digilians)، وزارة الاتصالات وتكنولوجيا المعلومات',
  ],
  officialBio:
    'أ.م.د. آية حسام الدين محمود أحمد، أستاذ مساعد بقسم الهندسة الكهربائية بكلية الهندسة بشبرا — جامعة بنها، تخرجت الأولى على الكلية عام 2012 بتقدير امتياز مع مرتبة الشرف، وحصلت على الماجستير عام 2015 والدكتوراه عام 2019 في أنظمة الذكاء الاصطناعي للتشخيص المبكر لسرطان الثدي. لها ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا) و١ dataset منشورة على Zenodo وحقّا ملكية فكرية مسجّلان (2 copyrights)، كما تشغل منصب مدير وحدة دعم الإبداع والابتكار (CISU شبرا)، ورئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في دبلومة الرواد الرقميون (Digilians) بوزارة الاتصالات وتكنولوجيا المعلومات.',
};

export const HOME_METRICS = [
  {
    value: '32 + 1',
    label: '32 peer-reviewed publications + 1 preprint (33 total)',
    detail: '2015–2026 · 10 first-author & 21 senior-author works',
    route: '/research' as RoutePath,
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
    route: '/research' as RoutePath,
  },
  {
    value: '210',
    label: 'National AI Fellows Led',
    detail: 'MCIT Digilians Track Head · 2× Int’l 1st Place CISU Teams',
    route: '/teaching' as RoutePath,
  },
];

export const OPENALEX_METRICS = {
  authorId: 'A5062727829',
  authorUrl: 'https://openalex.org/A5062727829',
  indexedWorks: 26,
  totalCitations: 201,
  hIndex: 7,
  i10Index: 5,
  twoYearMeanCitedness: 2.67,
  scholarTotalCitations: 264,
  scholarHIndex: 8,
  annualCitations: [
    { year: 2018, citations: 0, works: 1 },
    { year: 2019, citations: 1, works: 0 },
    { year: 2020, citations: 6, works: 2 },
    { year: 2021, citations: 11, works: 5 },
    { year: 2022, citations: 20, works: 6 },
    { year: 2023, citations: 27, works: 2 },
    { year: 2024, citations: 39, works: 4 },
    { year: 2025, citations: 63, works: 1 },
    { year: 2026, citations: 34, works: 5 },
  ] as OpenAlexAnnualCitation[],
};

export const PEER_REVIEW_RECORDS: PeerReviewRecord[] = [
  {
    journal: 'Alexandria Engineering Journal',
    publisher: 'Elsevier',
    quartile: 'Verified on ORCID',
    issn: '1110-0168',
    totalReviews: 3,
    breakdown: [
      { year: 2025, count: 2 },
      { year: 2026, count: 1 },
    ],
    verificationSource: '3 peer reviews for Alexandria Engineering Journal (Elsevier), 2025–2026, verified on ORCID',
    verificationUrl: 'https://orcid.org/0000-0003-2797-6786',
  },
];

export const ACADEMIC_DEGREES: AcademicDegree[] = [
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
];

export const TECHNICAL_COMPETENCIES: CompetencyGroup[] = [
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
];

export const RESEARCH_THEMES: ResearchTheme[] = [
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
];

export const TOP_CITED_PAPERS: TopCitedPaper[] = [
  {
    citations: 55,
    title: 'Automatic Image Segmentation Method for Breast Cancer Analysis Using Thermography',
    venue: 'Journal of Engineering Sciences, 46(1), 12–32',
    year: 2018,
    doi: '10.21608/jesaun.2017.114377',
  },
  {
    citations: 42,
    title: 'A Survey on AI Techniques for Thoracic Diseases Diagnosis Using Medical Images',
    venue: 'Diagnostics (MDPI), 12(12), 3034',
    year: 2022,
    doi: '10.3390/diagnostics12123034',
  },
  {
    citations: 34,
    title: 'A Piezoelectric MEMS Microphone Optimizer Platform',
    venue: 'Alexandria Engineering Journal (Elsevier), 61(4), 3175–3186',
    year: 2022,
    doi: '10.1016/j.aej.2021.08.044',
  },
  {
    citations: 23,
    title: 'An Integrated IoT System to Control the Spread of COVID-19 in Egypt',
    venue: '6th Int. Conf. on Advanced Intelligent Systems and Informatics (AISI), Springer',
    year: 2021,
    doi: '10.1007/978-3-030-58669-0_31',
  },
  {
    citations: 14,
    title:
      'Smart Monitoring Technique for Solar Cell Systems Using Internet of Things Based on NodeMCU ESP8266 Microcontroller',
    venue: 'Int. Journal of Electrical and Computer Engineering, 14(2), 2322–2329',
    year: 2024,
    doi: '10.11591/ijece.v14i2.pp2322-2329',
  },
];

export const INTELLECTUAL_PROPERTY: IntellectualProperty[] = [
  {
    title: 'Dashboard for COVID-19 in Egypt',
    issueNumber: 'Issue No. 003595',
    date: '7 September 2020',
    inventors:
      'Sherine Mohammed Abd El Kader Abd El Raouf, Aya Hossam, Ahmed Mohamed Fawzy, Ahmed Magdy',
  },
  {
    title: 'An Intelligent Model for COVID-19 Diagnosis Based on CT-Scan',
    issueNumber: 'Issue No. 003596',
    date: '7 September 2020',
    inventors:
      'Sherine Mohammed Abd El Kader Abd El Raouf, Aya Hossam, Ahmed Mohamed Fawzy, Ahmed Magdy',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pub-2026-01',
    themeId: 4,
    year: 2026,
    title: 'Design RF Energy Harvesting System Based on SIW Antenna for Energizing Low Power Devices',
    authors: ['Ahmed Fawzy', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Int. Journal of Microwave & Optical Technology, 21(1), 67–76',
    publisher: 'IJMOT',
    venueType: 'journal',
  },
  {
    id: 'pub-2026-02',
    themeId: 4,
    year: 2026,
    title:
      'Integrating Nanostructure 2D Graphene-Silver and Cobalt Oxide for Improved Mechanical Strength and Chemical Properties',
    authors: ['Ahmed Fawzy', 'Khaled Samy', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'JES. Journal of Engineering Sciences',
    venueType: 'journal',
    doi: '10.21608/jesaun.2026.403127.1610',
  },
  {
    id: 'pub-2026-03',
    themeId: 2,
    year: 2026,
    title: 'Enhancing Energy Efficiency in WSNs Using Optimization Techniques: A Review',
    authors: ['Sara Adel', 'Aya Hossam', 'Hala Mansour'],
    authorshipRole: 'coauthor',
    venue: 'Engineering Research Journal (Shoubra), 55(1), 68–81',
    venueType: 'journal',
    doi: '10.21608/erjsh.2026.446711.1480',
  },
  {
    id: 'pub-2026-04',
    themeId: 5,
    year: 2026,
    title:
      'A Comprehensive Review of AI-Driven Multi-Sensor Fusion for Mineral Exploration: Integrating Optical and Magnetic Data with Machine Learning',
    authors: ['Enas M. AbdAllah', 'Doaa E. El-Matary', 'Walaa Gouda', 'Aya Hosam Elden'],
    authorshipRole: 'senior',
    venue: 'Engineering Research Journal (Shoubra), 55(4), 114–129',
    venueType: 'journal',
    doi: '10.21608/erjsh.2026.506617.1546',
  },
  {
    id: 'pub-2026-05',
    themeId: 5,
    year: 2026,
    title:
      'A Dual-Level Cuckoo Search Optimization Framework for DNA Sequence Steganography in RGBA Images',
    authors: ['Abdulhadi O. Abdulhadi', 'Hala M. Abdel-Kader', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Int. Journal of Artificial Intelligence and Machine Learning, 6(9s), 913–926',
    venueType: 'journal',
    doi: '10.51483/ijaiml.6.9s.2026.913-926',
  },
  {
    id: 'pub-2025-01',
    themeId: 5,
    year: 2025,
    title:
      'Earthquake Early Warning Using Distributed Low-Cost MEMS Sensors: A Case Study of the Aswan High Dam',
    authors: ['Fatema Ismail', 'Mahmoud Sami Soliman', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Engineering Research Journal (Shoubra)',
    venueType: 'journal',
    doi: '10.21608/erjsh.2025.412628.1445',
  },
  {
    id: 'pub-2024-01',
    themeId: 3,
    year: 2024,
    title:
      'Smart Monitoring Technique for Solar Cell Systems Using Internet of Things Based on NodeMCU ESP8266 Microcontroller',
    authors: ['Ahmed H. Ali', 'Raafat A. El-Kammar', 'Hesham F. Ali Hamed', 'Adel A. Elbaset', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Int. Journal of Electrical and Computer Engineering, 14(2), 2322–2329',
    publisher: 'IAES',
    venueType: 'journal',
    doi: '10.11591/ijece.v14i2.pp2322-2329',
    citations: 14,
  },
  {
    id: 'pub-2024-02',
    themeId: 3,
    year: 2024,
    title: 'Enhancing the Output Power of Solar Cell System Using Artificial Intelligence Algorithms',
    authors: ['Ahmed H. Ali', 'Raafat A. El-Kammar', 'Hesham F. Ali Hamed', 'Adel A. Elbaset', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Int. Journal of Power Electronics and Drive Systems, 15(1), 480–490',
    publisher: 'IAES',
    venueType: 'journal',
    doi: '10.11591/ijpeds.v15.i1.pp480-490',
  },
  {
    id: 'pub-2024-03',
    themeId: 3,
    year: 2024,
    title: 'Monitoring and Enhancing the Performance of PV Systems Using IoT and Artificial Intelligence Algorithms',
    authors: ['Ahmed H. Ali', 'Raafat A. El-Kammar', 'Hesham F. Ali Hamed', 'Adel A. Elbaset', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'ERU Research Journal, 3(1), 950–964',
    venueType: 'journal',
    doi: '10.21608/erurj.2024.241998.1080',
  },
  {
    id: 'pub-2024-04',
    themeId: 1,
    year: 2024,
    title:
      'Enhancing Diagnostic Accuracy with Ensemble Techniques: Detecting COVID-19 and Pneumonia on Chest X-Ray Images',
    authors: ['Fatma A. Mostafa', 'Lamiaa A. Elrefaei', 'Mostafa M. Fouda', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Jordanian Journal of Computers and Information Technology, 10(4)',
    venueType: 'journal',
    doi: '10.5455/jjcit.71-1716799666',
  },
  {
    id: 'pub-2023-01',
    themeId: 3,
    year: 2023,
    title: 'A Developed IoT Technique and P&O-MPPT to Enhance the Output Power of Solar Cell Systems',
    authors: ['Ahmed H. Ali', 'Raafat A. El-Kammar', 'Hesham F. Ali Hamed', 'Adel A. Elbaset', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Journal of Engineering Research, 7(5), 202–207',
    venueType: 'journal',
    doi: '10.21608/erjeng.2023.243128.1282',
  },
  {
    id: 'pub-2023-02',
    themeId: 2,
    year: 2023,
    title: 'GAET: Grouping Algorithm for Energy and Throughput Enhancement for Wireless Sensor Networks',
    authors: ['Amaa Rady', 'Adly S. Tag El Dein', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Int. Journal of Microwave & Optical Technology, 18(5), 481–489',
    publisher: 'IJMOT',
    venueType: 'journal',
  },
  {
    id: 'pub-2023-03',
    themeId: 1,
    year: 2023,
    title: 'Diagnosis of Lung Diseases from Chest X-Ray Images Using Different Fusion Techniques',
    authors: ['Fatma A. Mostafa', 'Lamiaa A. Elrefaei', 'Mostafa M. Fouda', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: '11th Int. Conf. on Information and Communication Technology (ICoICT), IEEE, 429–435',
    publisher: 'IEEE',
    venueType: 'conference',
    doi: '10.1109/ICoICT58202.2023.10262761',
  },
  {
    id: 'pub-2022-01',
    themeId: 1,
    year: 2022,
    title: 'A Survey on AI Techniques for Thoracic Diseases Diagnosis Using Medical Images',
    authors: ['Fatma A. Mostafa', 'Lamiaa A. Elrefaei', 'Mostafa M. Fouda', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Diagnostics, 12(12), 3034',
    publisher: 'MDPI',
    venueType: 'journal',
    doi: '10.3390/diagnostics12123034',
    citations: 42,
  },
  {
    id: 'pub-2022-02',
    themeId: 4,
    year: 2022,
    title: 'A Piezoelectric MEMS Microphone Optimizer Platform',
    authors: ['Ahmed Fawzy', 'Ahmed Magdy', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Alexandria Engineering Journal, 61(4), 3175–3186',
    publisher: 'Elsevier',
    venueType: 'journal',
    doi: '10.1016/j.aej.2021.08.044',
    citations: 34,
  },
  {
    id: 'pub-2022-03',
    themeId: 1,
    year: 2022,
    title: 'Early Classification of COVID-19 Based on Particle Swarm Optimization Using CT Images',
    authors: ['Amira M. Hassan', 'Hala M. Abd El-Kader', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Int. Conf. on Advanced Machine Learning Technologies and Applications, Springer, 631–642',
    publisher: 'Springer',
    venueType: 'conference',
    doi: '10.1007/978-3-031-03918-8_52',
  },
  {
    id: 'pub-2022-04',
    themeId: 1,
    year: 2022,
    title: 'Performance of Different Deep Learning Models for COVID-19 Detection',
    authors: ['Sara Hisham Ahmed', 'Aya Hossam', 'Basem M. ElHalawany'],
    authorshipRole: 'coauthor',
    venue: 'Int. Conf. on Advanced Machine Learning Technologies and Applications, Springer, 78–88',
    publisher: 'Springer',
    venueType: 'conference',
    doi: '10.1007/978-3-031-03918-8_8',
  },
  {
    id: 'pub-2022-05',
    themeId: 1,
    year: 2022,
    title: 'Diagnosis of COVID-19 by Feature Selection Techniques Using Support Vector Machine',
    authors: ['Amira M. Hasan', 'Hala M. Abd El-Kader', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'AI Strategies for Analyzing COVID-19 Pneumonia Lung Imaging, IOP Publishing',
    publisher: 'IOP Publishing',
    venueType: 'book_chapter',
    doi: '10.1088/978-0-7503-3795-3ch8',
  },
  {
    id: 'pub-2022-06',
    themeId: 2,
    year: 2022,
    title: 'Performance Analysis of Integrating Wireless Sensor Network with Li-Fi Wireless Communication Technology',
    authors: ['Helmy M. Shenodaa', 'Nabil A. Abd-Elazezb', 'Hala M. Abdel-Kader', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Int. Journal of Microwave & Optical Technology, 17(3)',
    publisher: 'IJMOT',
    venueType: 'journal',
  },
  {
    id: 'pub-2022-07',
    themeId: 2,
    year: 2022,
    title: 'Integrating Wireless Sensor Network with Li-Fi Wireless Communication Technology Based on NOMA Technique: A Survey',
    authors: ['Helmy M. Shenodaa', 'Nabil A. Abd-Elazezb', 'Hala M. Abdel-Kader', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Benha Journal of Applied Sciences, 7(50), 237–256',
    venueType: 'journal',
    doi: '10.21608/bjas.2022.261439',
  },
  {
    id: 'pub-2022-08',
    themeId: 5,
    year: 2022,
    title: 'A new distributed earthquake early warning communication protocol based on messaging',
    authors: ['Fatma Ismail', 'Hala Mohamed Abdel-Kader', 'M. Sami Soliman', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'Research Square preprint (not peer-reviewed)',
    publisher: 'Research Square',
    venueType: 'preprint',
    doi: '10.21203/rs.3.rs-2033467/v1',
  },
  {
    id: 'pub-2021-01',
    themeId: 1,
    year: 2021,
    title: 'An Intelligent Detection System for COVID-19 Diagnosis Using CT Images',
    authors: ['Amira M. Hassan', 'Hala M. Abd El-Kader', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: 'JES. Journal of Engineering Sciences, 49(4), 476–508',
    venueType: 'journal',
    doi: '10.21608/jesaun.2021.61028.1031',
  },
  {
    id: 'pub-2021-02',
    themeId: 2,
    year: 2021,
    title: 'Performance Analysis of Integrating Wireless Sensor Network with Li-Fi Using OptiSystem Simulation Tool',
    authors: ['Helmy M. Shenodaa', 'Nabil A. Abd-Elazezb', 'Hala M. Abdel-Kader', 'Aya Hossam'],
    authorshipRole: 'senior',
    venue: '9th Int. Japan-Africa Conf. on Electronics, Communications and Computations (JAC-ECC), IEEE, 99–104',
    publisher: 'IEEE',
    venueType: 'conference',
    doi: '10.1109/JAC-ECC54461.2021.9691417',
  },
  {
    id: 'pub-2021-03',
    themeId: 1,
    year: 2021,
    title: 'An Intelligent Model for Rapid Diagnosis of Patients with COVID-19 Based on ANFIS',
    authors: ['Aya Hossam', 'Ahmed Fawzy', 'B. E. Elnaghi', 'Ahmed Magdy'],
    authorshipRole: 'first',
    venue: 'Int. Conf. on Advanced Intelligent Systems and Informatics, Springer, 338–355',
    publisher: 'Springer',
    venueType: 'conference',
    doi: '10.1007/978-3-030-89701-7_30',
  },
  {
    id: 'pub-2021-04',
    themeId: 4,
    year: 2021,
    title: 'Modeling and Analysis of High-Performance Piezoelectric MEMS Microspeaker',
    authors: ['Aya Hossam', 'Ahmed Fawzy'],
    authorshipRole: 'first',
    venue: 'Int. Journal of Microwave & Optical Technology, 16(1)',
    publisher: 'IJMOT',
    venueType: 'journal',
  },
  {
    id: 'pub-2021-05',
    themeId: 2,
    year: 2021,
    title: 'MCA-MAC: Modified Cooperative Access MAC Protocol in Wireless Sensor Networks',
    authors: ['Aya Hossam', 'Tarek M. Salem', 'Anar A. Hady', 'Sherine M. Abd El-Kader'],
    authorshipRole: 'first',
    venue: 'Int. Arab Journal of Information Technology, 18(3)',
    venueType: 'journal',
    doi: '10.34028/iajit/18/3/9',
  },
  {
    id: 'pub-2021-06',
    themeId: 1,
    year: 2021,
    title: 'An Integrated IoT System to Control the Spread of COVID-19 in Egypt',
    authors: ['Aya Hossam', 'Ahmed Magdy', 'Ahmed Fawzy', 'Sherine M. Abdelkader'],
    authorshipRole: 'first',
    venue: '6th Int. Conf. on Advanced Intelligent Systems and Informatics (AISI), Springer',
    publisher: 'Springer',
    venueType: 'conference',
    doi: '10.1007/978-3-030-58669-0_31',
    citations: 23,
  },
  {
    id: 'pub-2020-01',
    themeId: 1,
    year: 2020,
    title: 'A Rapid Diagnosis Tool Based on LASER for Fighting COVID-19',
    authors: ['Aya Hossam', 'Ahmed Fawzy'],
    authorshipRole: 'first',
    venue: 'Int. Journal of Microwave & Optical Technology, 15(5)',
    publisher: 'IJMOT',
    venueType: 'journal',
  },
  {
    id: 'pub-2019-01',
    themeId: 0,
    year: 2019,
    title: 'A Performance Enhancement of Breast Cancer Detection Model Using Ensemble Classifier',
    authors: ['Aya Hossam', 'Islam Hany M. Harb', 'Hala M. Abd El Kader'],
    authorshipRole: 'first',
    venue: '1st Int. Conf. on Information Technology (IEEE/ITMUSTCONF)',
    publisher: 'IEEE',
    venueType: 'conference',
  },
  {
    id: 'pub-2018-01',
    themeId: 0,
    year: 2018,
    title: 'Automatic Image Segmentation Method for Breast Cancer Analysis Using Thermography',
    authors: ['Aya Hossam', 'Hany M. Harb', 'Hala M. Abd El Kader'],
    authorshipRole: 'first',
    venue: 'Journal of Engineering Sciences, 46(1), 12–32',
    venueType: 'journal',
    doi: '10.21608/jesaun.2017.114377',
    citations: 55,
  },
  {
    id: 'pub-2018-02',
    themeId: 0,
    year: 2018,
    title:
      'A Sub-Optimum Feature Selection Algorithm for Effective Breast Cancer Detection Based on Particle Swarm Optimization',
    authors: ['Aya Hossam', 'Hany M. Harb', 'Hala M. Abd El Kader'],
    authorshipRole: 'first',
    venue: 'IOSR Journal of Electronics and Communication Engineering, 13(3), 1–12',
    venueType: 'journal',
  },
  {
    id: 'pub-2017-01',
    themeId: 0,
    year: 2017,
    title: 'Performance Analysis of Breast Cancer Imaging Techniques',
    authors: ['Aya Hossam', 'Hany M. Harb', 'Hala M. Abd El Kader'],
    authorshipRole: 'first',
    venue: 'Int. Journal of Computer Science and Information Security, 15(5), 48–56',
    venueType: 'journal',
  },
  {
    id: 'pub-2015-01',
    themeId: 2,
    year: 2015,
    title: 'TEC-MAC: Throughput and Energy Aware Cooperative MAC Protocol in Wireless Sensor Networks',
    authors: ['Aya Hossam', 'S. Adly', 'M. Sherine', 'M. Hala'],
    authorshipRole: 'first',
    venue: 'Int. Journal of Computer Science Issues, 12(4), 55–63',
    venueType: 'journal',
  },
];

export function formatBibTeX(pub: Publication): string {
  const slug = pub.title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .slice(0, 2)
    .join('');
  const firstAuthorLast = (pub.authors[0]?.split(/\s+/).slice(-1)[0] ?? 'hossam')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
  const citeKey = `${firstAuthorLast || 'hossam'}${pub.year}${slug || 'work'}`;
  const entryType =
    pub.venueType === 'conference'
      ? 'inproceedings'
      : pub.venueType === 'book_chapter'
        ? 'incollection'
        : pub.venueType === 'preprint'
          ? 'misc'
          : 'article';
  const venueField =
    entryType === 'inproceedings' || entryType === 'incollection'
      ? 'booktitle'
      : entryType === 'misc'
        ? 'howpublished'
        : 'journal';

  const bibAuthors = pub.authors.length > 0 ? pub.authors.join(' and ') : 'Hossam, Aya';

  const lines = [
    `@${entryType}{${citeKey},`,
    `  author    = {${bibAuthors}},`,
    `  title     = {{${pub.title}}},`,
    `  ${venueField.padEnd(9)} = {${pub.venue}},`,
    `  year      = {${pub.year}}${pub.doi ? ',' : ''}`,
  ];
  if (pub.doi) {
    lines.push(`  doi       = {${pub.doi}}`);
  }
  lines.push('}');
  return lines.join('\n');
}

export const ACADEMIC_SERVICE = [
  {
    role: 'Peer Reviewer',
    event: 'Alexandria Engineering Journal — Elsevier (ISSN 1110-0168)',
    period: '2025 – 2026',
    detail: '3 peer reviews for Alexandria Engineering Journal (Elsevier), 2025–2026, verified on ORCID.',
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
];

export const CISU_METRICS = [
  { value: '60', label: 'Innovation ambassadors mobilized across faculty departments (2025/26)' },
  { value: '6', label: 'Major institutional innovation events delivered in the 2025/26 cycle' },
  { value: '12', label: 'University-supported graduation projects mentored through CISU' },
  { value: '37', label: 'Engineering student prototypes exhibited at Shoubra Tech-Expo 2026' },
];

export const INTERNATIONAL_STUDENT_RESULTS = [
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
];

export const FLAGSHIP_EVENTS = [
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
];

export const TECH_EXPO_FILMS = [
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
];

export const CAREER_TIMELINE = [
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
];

export const DIGILIANS_ROLES = [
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
];

export const MILESTONES = [
  {
    year: '2026',
    title: 'National AI Track Leadership & International Conference Service',
    detail:
      'Track Head for 210 fellows at MCIT Digilians; Director of CISU Shoubra; Organizing Committee member and speaker at the Arab Conference on Energy and AI (Arab League, Cairo).',
  },
  {
    year: '2025',
    title: 'Faculty Leadership Honor & Global Student Podiums',
    detail:
      'Honored by Dean Prof. Dr. Gamal Abdel Aziz for leadership as Director of E-Learning Affairs (July 2025); mentored Rehelper to two international 1st-place finishes; completed verified peer reviews for Alexandria Engineering Journal (Elsevier).',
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
      'Defended doctoral dissertation “An Intelligent Detection System for Breast Cancer Diagnosis”, establishing a sustained line of 32 peer-reviewed publications and two IP rights.',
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
];

export const HONORS_AWARDS = [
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
];

export const RECENT_NEWS: NewsItem[] = [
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
];

export const ACADEMIC_PROFILES: AcademicProfileLink[] = [
  {
    name: 'Google Scholar',
    handle: '264 citations · h-index 8',
    description: 'Complete publication record and live citation metrics',
    href: 'https://scholar.google.com/citations?user=puCflo4AAAAJ&hl=en',
  },
  {
    name: 'ORCID',
    handle: '0000-0003-2797-6786',
    description: 'Persistent international researcher ID & verified peer review record',
    href: 'https://orcid.org/0000-0003-2797-6786',
  },
  {
    name: 'Scopus',
    handle: 'Author ID 57218836723',
    description: 'Indexed journal and conference author profile',
    href: 'https://www.scopus.com/authid/detail.uri?authorId=57218836723',
  },
  {
    name: 'OpenAlex',
    handle: '201 citations · h-index 7 · i10 5',
    description: 'Open scholarly graph (A5062727829), citation momentum & 2-year mean citedness (2.67)',
    href: 'https://openalex.org/A5062727829',
  },
  {
    name: 'SciProfiles',
    handle: 'ID 2606377',
    description: 'MDPI & international scholarly networking profile',
    href: 'https://sciprofiles.com/profile/2606377',
  },
  {
    name: 'ResearchGate',
    handle: 'Aya-Hossam',
    description: 'Full-text papers and peer research network',
    href: 'https://www.researchgate.net/profile/Aya-Hossam',
  },
  {
    name: 'LinkedIn',
    handle: 'aya-hossam-2724ba126',
    description: 'Institutional announcements and national program updates',
    href: 'https://www.linkedin.com/in/aya-hossam-2724ba126/',
  },
];

export const COLLABORATION_PATHS = [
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
];

export const SPEAKER_KIT = {
  shortBio50:
    'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed is an Associate Professor of Electrical Engineering at Shoubra Faculty of Engineering, Benha University, Egypt. Her research develops explainable AI systems for early medical diagnosis (32 peer-reviewed publications + 1 preprint, 33 total; 1 Zenodo research dataset; 2 registered copyrights). She directs CISU Shoubra and leads the Applied AI & Data Analytics track in Egypt’s MCIT Digilians initiative.',
  standardBio120:
    'Assoc. Prof. Aya Hossam El-dien Mahmoud Ahmed is an Associate Professor of Electrical Engineering at Shoubra Faculty of Engineering, Benha University, where she graduated first in her faculty (2012, Excellent with Honors) and completed her M.Sc. (2015) and Ph.D. (2019) in intelligent breast cancer detection. Her research focuses on applied machine learning and deep learning for early clinical diagnosis, yielding 32 peer-reviewed publications + 1 preprint (33 total), 1 research dataset on Zenodo, Google Scholar: 264 citations · h-index 8 (OpenAlex: 201 citations · h-index 7 · i10 5), and 2 registered copyrights. Beyond her laboratory, she directs the Creativity and Innovation Support Unit (CISU Shoubra)—mentoring student teams to international first-place finishes—and serves as Track Head of Applied AI & Data Analytics in the Ministry of Communications and Information Technology’s Digilians Diploma, guiding 210 fellows nationwide.',
  arabicBio: ARABIC_PROFILE.officialBio,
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
};

export const PHOTO_GALLERIES: Record<string, MediaPhoto[]> = {
  research: [
    {
      src: '/media/podium-arab-league.jpg',
      alt: 'Assoc. Prof. Aya Hossam speaking at the Arab League podium during the Arab Conference on Energy and AI',
      caption: 'Speaking at the League of Arab States podium — Arab Conference on Energy and AI, Cairo, Nov 2026.',
      orientation: 'portrait',
    },
    {
      src: '/media/phd-defense.jpg',
      alt: 'Assoc. Prof. Aya Hossam with her Ph.D. examination committee in 2019',
      caption: 'Ph.D. defense day with the examination committee — Shoubra Faculty of Engineering, 2019.',
      orientation: 'landscape',
    },
  ],
  innovation: [
    {
      src: '/media/expo-winners.jpg',
      alt: 'Winning student team at Shoubra Tech-Expo 2026 with Assoc. Prof. Aya Hossam and university officials',
      caption: 'Awarding winning student teams at Shoubra Tech-Expo 2026 (7 July 2026).',
      orientation: 'landscape',
    },
    {
      src: '/media/ibc-committee.jpg',
      alt: 'Assoc. Prof. Aya Hossam on stage with the Innovative Bridge Competition organizing committee',
      caption: 'With the Innovative Bridge Competition organizing committee — 18 teams from 11 universities.',
      orientation: 'landscape',
    },
    {
      src: '/media/mepcon-group.jpg',
      alt: 'Assoc. Prof. Aya Hossam with the IEEE Benha University student branch volunteers at MEPCON 2024',
      caption: 'Organizing Committee, MEPCON 2024 (25th International Middle East Power Systems Conference, IEEE).',
      orientation: 'landscape',
    },
  ],
  teaching: [
    {
      src: '/media/digilians-forum.jpg',
      alt: 'Digilians leadership team and partners at the Digital Pioneers Employment Forum 2026',
      caption: 'Digilians Employment Forum 2026 — in the presence of H.E. the Minister of Communications and IT.',
      orientation: 'landscape',
    },
    {
      src: '/media/digilians-ict.jpg',
      alt: 'Assoc. Prof. Aya Hossam with the MCIT team at the Digilians diploma booth during the ICT Festival',
      caption: 'Presenting the Digilians Specialized Diploma with the MCIT team — ICT Festival, Nov 2026.',
      orientation: 'portrait',
    },
    {
      src: '/media/digilians-badge.jpg',
      alt: 'Official Digilians Graduation Projects Evaluation badge naming Assoc. Prof. Aya Hossam as Track Leader',
      caption: 'Applied AI & Data Analytics Track Leader — Graduation Projects Evaluation, Heliopolis, Aug 2026.',
      orientation: 'portrait',
    },
  ],
  recognition: [
    {
      src: '/media/dean-certificate.jpg',
      alt: 'Assoc. Prof. Aya Hossam receiving a certificate of appreciation from Dean Prof. Dr. Gamal Abdel Aziz',
      caption: 'Receiving the Certificate of Appreciation from Prof. Dr. Gamal Abdel Aziz, Dean — July 2025.',
      orientation: 'landscape',
    },
    {
      src: '/media/expo-plaque.jpg',
      alt: 'Assoc. Prof. Aya Hossam receiving a commemorative plaque at Shoubra Tech-Expo 2026',
      caption: 'Honored with a commemorative recognition plaque at Shoubra Tech-Expo 2026.',
      orientation: 'square',
    },
    {
      src: '/media/best-teacher.jpg',
      alt: 'Assoc. Prof. Aya Hossam with Prof. Dr. Hala Abdel Kader holding the Best Teacher in the Department award',
      caption: 'Best Teacher in the Department award, presented with Prof. Dr. Hala Abdel Kader.',
      orientation: 'portrait',
    },
  ],
};
