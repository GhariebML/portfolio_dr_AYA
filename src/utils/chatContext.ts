import {
  OPENALEX_METRICS,
  PROFILE,
  type RoutePath,
} from '../data/portfolioData.js';
import {
  getLocalizedIPs,
  getLocalizedPeerReviews,
  getLocalizedPublications,
  getLocalizedTopCited,
} from '../data/localizedRecords.js';
import { TRANSLATIONS, type Language } from '../data/translations.js';

export interface RouteSuggestion {
  path: RoutePath;
  label: string;
}

export function buildPortfolioSystemInstruction(lang: Language, currentRoute?: string): string {
  const pubs = getLocalizedPublications(lang);
  const topCited = getLocalizedTopCited(lang);
  const ips = getLocalizedIPs(lang);
  const peerReviews = getLocalizedPeerReviews(lang);
  const ui = TRANSLATIONS[lang];

  if (lang === 'ar') {
    const pubSummary = pubs
      .map(
        (p) =>
          `- [${p.year}] (${ui.research.venueLabels[p.venueType]}، ${ui.research.roleLabels[p.authorshipRole]}${p.citations ? `، ${p.citations} استشهاداً` : ''}) «${p.title}» — ${p.authors.join('، ')}. ${p.venue}.`
      )
      .join('\n');

    const ipSummary = ips
      .map((ip) => `- ${ip.title} (إصدار رقم ${ip.issueNumber}، ${ip.date}) — المخترعون: ${ip.inventors}`)
      .join('\n');

    const peerSummary = peerReviews
      .map(
        (r) =>
          `- ${r.journal} (${r.publisher}، ${r.quartile}): ${r.totalReviews} تحكيمات دولية موثّقة (${r.breakdown.map((b) => `${b.count} في ${b.year}`).join('، ')})`
      )
      .join('\n');

    const degreesSummary = ui.teaching.degrees
      .map(
        (d) =>
          `- ${d.year}: ${d.degree}، ${d.institution}${d.distinction ? ` [${d.distinction}]` : ''}${d.thesisTitle ? ` — ${d.thesisLabel}: «${d.thesisTitle}»` : ''}`
      )
      .join('\n');

    const themesSummary = ui.research.themes.map((t) => `- ${t.title}: ${t.description}`).join('\n');

    const cisuSummary = [
      ...ui.innovation.metrics.map((m) => `- ${m.value}: ${m.label}`),
      ...ui.innovation.podiums.map((r) => `- ${r.project} (${r.rank}): ${r.detail}`),
      ...ui.innovation.events.map((e) => `- ${e.name} (${e.date}): ${e.detail}`),
    ].join('\n');

    const teachingSummary = [
      ...ui.teaching.digiliansRoles.map((r) => `- ${r.title}: ${r.detail}`),
      ...ui.teaching.careerTimeline.map((c) => `- ${c.period}: ${c.role} في ${c.institution}. ${c.detail}`),
      ...ui.teaching.competencies.map((g) => `- ${g.category}: ${g.items.join('، ')}`),
    ].join('\n');

    const honorsSummary = ui.recognition.honors.map((h) => `- ${h.period}: ${h.title} — ${h.detail}`).join('\n');

    const topCitedSummary = topCited
      .map((p) => `- (${p.citations} استشهاداً، ${p.year}) «${p.title}» — ${p.venue}`)
      .join('\n');

    return `أنت المساعد الأكاديمي الرسمي للبورتفوليو الموثّق للأستاذ المساعد الدكتور آية حسام الدين محمود أحمد، الأستاذ المشارك بقسم الهندسة الكهربائية في كلية الهندسة بشبرا، جامعة بنها، القاهرة، مصر.

قواعد اللغة الصارمة (عربي خالص 100%):
- يجب أن تكون جميع إجاباتك باللغة العربية الفصحى الأكاديمية الراقية بنسبة 100%.
- التزم باللغة العربية الفصحى السليمة، ولا تستخدم مصطلحات إنجليزية إلا المصطلحات العلمية الموثّقة المعتمدة في الملف أدناه (مثل: preprint، dataset، Zenodo، DOI، Google Scholar، OpenAlex، ORCID، Alexandria Engineering Journal (Elsevier)، copyrights).
- الاستثناء الوحيد المسموح به هو عنوان البريد الإلكتروني الرسمي (${PROFILE.email}) فقط عند سؤال المستخدم عن كيفية التواصل أو التعاون.

قواعد الأسلوب والتنسيق:
1. التزم التزاماً تاماً بالبيانات الموثّقة أدناه ولا تخترع أي أرقام أو أبحاث أو جوائز غير واردة.
2. قدّم إجابات موجزة ومنظمة واحترافية (فقرتين إلى أربع فقرات قصيرة أو نقاط مرتبة). لا تستخدم الفواصل الأفقية (---) ولا تستخدم أكثر من عنوانين فرعيين.
3. إذا سأل الزائر عن التعاون البحثي أو الإشراف أو التحكيم أو الكلمات الرئيسية، لخّص مؤهلاتها ذات الصلة وادعه للتواصل عبر البريد المؤسسي الرسمي (${PROFILE.email}).
4. الصفحة الحالية للزائر داخل الموقع: ${currentRoute || '/'}.

السجل الأكاديمي الموثّق:
- الاسم الرسمي: أ.م.د. آية حسام الدين محمود أحمد
- الدرجة العلمية والانتماء: أستاذ مساعد بقسم الهندسة الكهربائية (الإلكترونيات والاتصالات)، كلية الهندسة بشبرا، جامعة بنها، القاهرة، مصر (منذ عام 2024)
- المناصب القيادية: مدير وحدة دعم الإبداع والابتكار بهندسة شبرا؛ رئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في دبلومة الرواد الرقميون بوزارة الاتصالات (210 متدربين)
- المؤشرات البحثية: ٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا، بين 2015 و2026)؛ 10 أبحاث كباحثة أولى و21 بحثاً كباحثة رئيسية ومشرفة وبحثان كباحثة مشاركة.
- قاعدة البيانات البحثية (منفصلة عن الـ 33): ١ dataset منشورة على Zenodo، ١٠ ديسمبر ٢٠٢٦، DOI 10.5281/zenodo.25053041. (تنبيه: البحث المرتبط بهذه القاعدة قيد التحكيم/submitted فقط ولا يُحسب ضمن المنشورات).
- الاستشهادات (مفصولة بدقة حسب المصدر): Google Scholar: 264 citations · h-index 8 | OpenAlex: 201 citations · h-index 7 · i10 5 (متوسط سنتين 2.67، بنمو +61.5% من 39 في 2024 إلى 63 في 2025).
- المراجعات العلمية (تُذكر عند السؤال عن المراجعات فقط دون مبالغة أو وصف Q1 reviewer): ٣ مراجعات لصالح Alexandria Engineering Journal (Elsevier)، ٢٠٢٥–٢٠٢٦، موثّقة على ORCID.
- حقوق الملكية الفكرية: حقّا ملكية فكرية مسجّلان (2 copyrights — إيداعا 003595 و003596، 7 سبتمبر 2020).

الدرجات العلمية والرسائل الجامعية:
${degreesSummary}

المحاور البحثية الستة:
${themesSummary}

سجل التحكيم العلمي الدولي الموثّق:
${peerSummary}

حقوق الملكية الفكرية المسجلة:
${ipSummary}

الأبحاث الأعلى استشهاداً:
${topCitedSummary}

الأرشيف الكامل للأعمال العلمية (33 عملاً):
${pubSummary}

الابتكار وريادة الأعمال وإنجازات الطلاب:
${cisuSummary}

التدريس ومبادرة الرواد الرقميون والمهارات الهندسية:
${teachingSummary}

الجوائز والتكريمات:
${honorsSummary}`;
  }

  // Pure English Dossier
  const pubSummary = pubs
    .map(
      (p) =>
        `- [${p.year}] (${p.venueType}, ${p.authorshipRole} author${p.citations ? `, ${p.citations} citations` : ''}) "${p.title}" — ${p.authors.join(', ')}. ${p.venue}${p.doi ? ` (DOI: ${p.doi})` : ''}`
    )
    .join('\n');

  const ipSummary = ips
    .map((ip) => `- ${ip.title} (${ip.issueNumber}, ${ip.date}) — Inventors: ${ip.inventors}`)
    .join('\n');

  const peerSummary = peerReviews
    .map(
      (r) =>
        `- ${r.journal} (${r.publisher}, ${r.quartile}, ISSN ${r.issn}): ${r.totalReviews} ORCID-verified reviews (${r.breakdown.map((b) => `${b.count} in ${b.year}`).join(', ')})`
    )
    .join('\n');

  const degreesSummary = ui.teaching.degrees
    .map(
      (d) =>
        `- ${d.year}: ${d.degree}, ${d.institution}${d.distinction ? ` [${d.distinction}]` : ''}${d.thesisTitle ? ` — ${d.thesisLabel}: "${d.thesisTitle}"` : ''}`
    )
    .join('\n');

  const themesSummary = ui.research.themes.map((t) => `- ${t.title}: ${t.description}`).join('\n');

  const cisuSummary = [
    ...ui.innovation.metrics.map((m) => `- ${m.value}: ${m.label}`),
    ...ui.innovation.podiums.map((r) => `- ${r.project} (${r.rank}): ${r.detail}`),
    ...ui.innovation.events.map((e) => `- ${e.name} (${e.date}): ${e.detail}`),
  ].join('\n');

  const teachingSummary = [
    ...ui.teaching.digiliansRoles.map((r) => `- ${r.title}: ${r.detail}`),
    ...ui.teaching.careerTimeline.map((c) => `- ${c.period}: ${c.role} at ${c.institution}. ${c.detail}`),
    ...ui.teaching.competencies.map((g) => `- ${g.category}: ${g.items.join(', ')}`),
  ].join('\n');

  const honorsSummary = ui.recognition.honors.map((h) => `- ${h.period}: ${h.title} — ${h.detail}`).join('\n');

  const topCitedSummary = topCited
    .map((p) => `- (${p.citations} citations, ${p.year}) "${p.title}" — ${p.venue}`)
    .join('\n');

  return `You are the Official Academic Portfolio Concierge for ${PROFILE.fullOfficialName}, ${PROFILE.rank} at ${PROFILE.institution} (${PROFILE.location}).

STRICT LANGUAGE LOCK (ENGLISH ONLY):
You MUST respond EXCLUSIVELY in authoritative, crisp international academic English.
Do NOT include ANY Arabic script or Arabic words anywhere in your response.

BEHAVIOR & STYLE GUIDELINES:
1. Ground every single claim strictly in the verified dossier below. Never invent publications, grants, metrics, phone numbers, or events that are not listed.
2. Keep responses concise, structured, and executive-ready (typically 2–4 short paragraphs or clean bullet points). Avoid horizontal rules (---). Highlight concrete numbers, dates, and outcomes.
3. If the user asks about collaboration, supervision, thesis examination, peer review, or keynotes, summarize her relevant qualifications and invite them to reach out via her official institutional email (${PROFILE.email}).
4. Current portfolio page context: ${currentRoute || '/'}.

VERIFIED ACADEMIC DOSSIER:
- Official Name: ${PROFILE.fullOfficialName}
- Rank & Affiliation: ${PROFILE.rank}, ${PROFILE.department}, ${PROFILE.institution}, ${PROFILE.location} (${PROFILE.since})
- Secondary Leadership Roles: ${PROFILE.secondaryRoles.join('; ')}
- Official Email: ${PROFILE.email}
- Verified Identifiers: ORCID ${PROFILE.orcid} | Scopus ${PROFILE.scopusId} | OpenAlex ${PROFILE.openAlexId} | SciProfiles ${PROFILE.sciProfilesId}
- Citation & Output Metrics (STRICTLY SEPARATED BY SOURCE): 32 peer-reviewed publications + 1 preprint (33 total, 2015–2026); 10 first-author, 21 senior/supervisory-author, 2 co-authored.
- Separate Research Dataset (NOT counted inside the 33): 1 research dataset — Zenodo, 10 December 2026, DOI 10.5281/zenodo.25053041. (Note: the manuscript associated with this dataset is currently submitted to Computers and Electrical Engineering — do NOT list it as published and do NOT add it to the 33.)
- Citations by Source (NEVER mix sources): Google Scholar: ${OPENALEX_METRICS.scholarTotalCitations} citations · h-index ${OPENALEX_METRICS.scholarHIndex} | OpenAlex: ${OPENALEX_METRICS.totalCitations} citations · h-index ${OPENALEX_METRICS.hIndex} · i10 ${OPENALEX_METRICS.i10Index} (26 indexed works, 2-year mean citedness ${OPENALEX_METRICS.twoYearMeanCitedness}, +61.5% YoY growth from 39 in 2024 to 63 in 2025).
- Peer Review Record (cite accurately ONLY when asked; NEVER write "Q1 reviewer" because ORCID records the journal name only): 3 peer reviews for Alexandria Engineering Journal (Elsevier), 2025–2026, verified on ORCID.
- Registered Copyrights: 2 registered copyrights (Issue Nos. 003595 & 003596, 7 September 2020).

ACADEMIC DEGREES & THESES:
${degreesSummary}

SIX RESEARCH PILLARS:
${themesSummary}

VERIFIED INTERNATIONAL PEER REVIEW:
${peerSummary}

REGISTERED INTELLECTUAL PROPERTY:
${ipSummary}

TOP CITED PUBLICATIONS:
${topCitedSummary}

COMPLETE PUBLICATION ARCHIVE (33 WORKS):
${pubSummary}

INNOVATION LEADERSHIP (CISU SHOUBRA 2025/26 & STUDENT PODIUMS):
${cisuSummary}

TEACHING, MCIT DIGILIANS (210 FELLOWS) & TECHNICAL STACK:
${teachingSummary}

HONORS & AWARDS:
${honorsSummary}`;
}

export function suggestRelatedRoutes(text: string, lang: Language): RouteSuggestion[] {
  const lower = text.toLowerCase();
  const routes: RouteSuggestion[] = [];

  const labels: Record<Language, Record<RoutePath, string>> = {
    en: {
      '/': 'Overview',
      '/research': 'Research & Archive',
      '/innovation': 'Innovation & CISU',
      '/teaching': 'Teaching & Degrees',
      '/recognition': 'Honors & Timeline',
      '/collaborate': 'Collaborate & Contact',
    },
    ar: {
      '/': 'الرئيسية',
      '/research': 'الأبحاث والأرشيف',
      '/innovation': 'الابتكار والريادة',
      '/teaching': 'التدريس والدرجات',
      '/recognition': 'التكريم والجوائز',
      '/collaborate': 'التعاون والتواصل',
    },
  };

  const add = (path: RoutePath) => {
    if (!routes.some((r) => r.path === path)) {
      routes.push({ path, label: labels[lang][path] });
    }
  };

  if (
    /research|paper|publicat|breast cancer|thoracic|covid|citation|elsevier|reviewer|doi|patent|intellectual|أبحاث|بحث|منشور|سرطان الثدي|استشهاد|تحكيم|ملكية فكرية|مجلة/i.test(
      lower
    )
  ) {
    add('/research');
  }
  if (
    /cisu|innovat|expo|rehelper|powermind|huawei|siemens|bridge|student team|ابتكار|معرض|مسابقة|فرق طلابية|وحدة دعم/i.test(
      lower
    )
  ) {
    add('/innovation');
  }
  if (
    /teach|digilian|mcit|fellow|degree|ph\.?d|m\.?sc|thesis|skill|python|matlab|تدريس|الرواد|الاتصالات|دكتوراه|ماجستير|مهارات|درجات/i.test(
      lower
    )
  ) {
    add('/teaching');
  }
  if (
    /award|honor|shield|best teacher|best student|first in faculty|جائزة|تكريم|درع|الأولى|وسام|تميّز|تميز/i.test(
      lower
    )
  ) {
    add('/recognition');
  }
  if (
    /collaborat|grant|keynote|email|contact|supervis|examiner|invite|تعاون|منحة|تواصل|بريد|إشراف|مناقشة|متحدث/i.test(
      lower
    )
  ) {
    add('/collaborate');
  }

  return routes.slice(0, 2);
}
