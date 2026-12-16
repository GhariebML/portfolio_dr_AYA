import { OPENALEX_METRICS, PROFILE } from '../data/portfolioData.js';
import {
  getLocalizedIPs,
  getLocalizedPeerReviews,
  getLocalizedPublications,
  getLocalizedTopCited,
} from '../data/localizedRecords.js';
import { TRANSLATIONS, type Language } from '../data/translations.js';
import { suggestRelatedRoutes, type RouteSuggestion } from './chatContext.js';

export interface LocalAgentAnswer {
  reply: string;
  suggestedRoutes: RouteSuggestion[];
}

function normalizeQuery(q: string): string {
  return q
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .trim();
}

export function answerFromVerifiedDossier(
  rawQuestion: string,
  lang: Language,
  _currentRoute?: string
): LocalAgentAnswer {
  const q = normalizeQuery(rawQuestion);
  const ui = TRANSLATIONS[lang];
  const pubs = getLocalizedPublications(lang);
  const topCited = getLocalizedTopCited(lang);
  const ips = getLocalizedIPs(lang);
  const peerReviews = getLocalizedPeerReviews(lang);

  // Extract explicit year if asked (2015..2026)
  const yearMatch = rawQuestion.match(/\b(201[5-9]|202[0-6])\b/);
  const askedYear = yearMatch ? Number(yearMatch[1]) : null;

  const isGreetingOnly =
    q.length <= 24 &&
    /^(hi|hello|hey|good morning|good evening|welcome|سلام|السلام عليكم|مرحبا|اهلا|هاي|صباح الخير|مساء الخير)[!؟?.\s]*$/i.test(
      rawQuestion.trim()
    );

  const wantsContact =
    /collaborat|contact|email|mail|reach|keynote|invite|supervis|examiner|grant|تعاون|تواصل|بريد|ايميل|اشراف|مناقشه|متحدث|دعوه|منحه/i.test(
      q
    );
  const wantsIp =
    /patent|intellectual property|\bip\b|براءه|براءات|ملكيه فكريه|اختراع|مصنف/i.test(q);
  const wantsPeerReview =
    /elsevier|reviewer|peer review|\bq1\b|alexandria engineering|تحكيم|محكمه|السيفير|الفئه الاولي|الاسكندريه للهندسه/i.test(
      q
    );
  const wantsMetrics =
    /citation|h-index|h index|scholar|openalex|scopus|impact|metric|استشهاد|هيرش|جوجل|سجل رقمي|احصائيات|مؤشرات/i.test(
      q
    );
  const wantsInnovation =
    /cisu|innovat|expo|tech-expo|bridge|mepcon|student team|podium|ابتكار|ابداع|معرض|شبرا|فرق طلابيه|مسابقه|رياده/i.test(
      q
    );
  const wantsTeaching =
    /teach|digilian|mcit|fellow|diploma|degree|phd|ph\.d|msc|m\.sc|bachelor|thesis|skill|stack|تدريس|الرواد|الاتصالات|دبلومه|متدرب|درجات|دكتوراه|ماجستير|بكالوريوس|رساله|مهارات/i.test(
      q
    );
  const wantsAwards =
    /award|honor|prize|recognition|shield|plaque|first in faculty|best teacher|best student|جائزه|جوائز|تكريم|درع|الاولي|افضل مدرس|افضل طالب|تميز/i.test(
      q
    );
  const wantsResearch =
    askedYear !== null ||
    /research|paper|publicat|journal|conference|breast cancer|thoracic|medical|clinical|wireless|sensor|solar|mems|iot|optical|ابحاث|بحث|منشور|علمي|سرطان الثدي|طبي|اكلينيكي|تشخيص|شبكات|استشعار|طاقه|بصري/i.test(
      q
    );

  // Score publications against query tokens
  const stopWords = new Set([
    'what',
    'tell',
    'about',
    'aya',
    'hossam',
    'prof',
    'assoc',
    'research',
    'papers',
    'publications',
    'show',
    'list',
    'from',
    'with',
    'and',
    'the',
    'for',
    'ماذا',
    'عن',
    'ما',
    'هي',
    'ابحاث',
    'بحث',
    'الدكتوره',
    'دكتوره',
    'ايه',
    'حسام',
    'في',
    'من',
    'علي',
    'كل',
    'اذكر',
    'اعرض',
  ]);

  const queryTokens = q
    .split(/[\s,،.؟?!:;()[\]"'«»-]+/)
    .filter((tok) => tok.length >= 3 && !stopWords.has(tok));

  const matchedPubs = pubs
    .map((p) => {
      let score = 0;
      if (askedYear !== null && p.year === askedYear) score += 10;
      const hay = normalizeQuery(`${p.title} ${p.venue} ${p.publisher ?? ''} ${p.authors.join(' ')}`);
      for (const tok of queryTokens) {
        if (hay.includes(tok)) score += 3;
      }
      if (/breast|ثدي/.test(q) && /breast|ثدي/.test(hay)) score += 6;
      if (/thoracic|covid|صدر|رئه|كورونا/.test(q) && /thoracic|covid|chest|lung|صدر|رئه|كوفيد/.test(hay)) score += 6;
      if (/wireless|sensor|شبكات|استشعار/.test(q) && /wireless|sensor|شبكات|استشعار/.test(hay)) score += 6;
      if (/solar|energy|طاقه|شمسيه/.test(q) && /solar|photovoltaic|energy|طاقه|شمسيه/.test(hay)) score += 6;
      if (/mems|optical|بصري/.test(q) && /mems|optical|بصري/.test(hay)) score += 6;
      return { pub: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || (b.pub.citations ?? 0) - (a.pub.citations ?? 0) || b.pub.year - a.pub.year)
    .slice(0, 4)
    .map((item) => item.pub);

  const sections: string[] = [];

  if (lang === 'ar') {
    if (isGreetingOnly) {
      sections.push(
        `### مرحباً بك في المساعد الأكاديمي الموثّق\nأنا المساعد الرقمي الرسمي لملف **أ.م.د. آية حسام الدين محمود أحمد**، أستاذ مساعد الهندسة الكهربائية بكلية الهندسة بشبرا — جامعة بنها، ومدير وحدة دعم الإبداع والابتكار، ورئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في دبلومة الرواد الرقميون بوزارة الاتصالات.`,
        `يمكنك سؤالي عن:\n- **الأبحاث العلمية (33 عملاً)** في الذكاء الاصطناعي الطبي والتشخيص المبكر لسرطان الثدي وأمراض الصدر.\n- **مؤشرات الاستشهاد والتحكيم الدولي** في مجلات الفئة الأولى وحقوق الملكية الفكرية.\n- **القيادة الأكاديمية والابتكار** في وحدة دعم الإبداع والابتكار ومبادرة الرواد الرقميون.\n- **التعاون البحثي والدعوات العلمية** والكلمات الرئيسية والإشراف الأكاديمي.`
      );
    } else {
      if (wantsIp) {
        const ipBullets = ips
          .map((ip) => `- **${ip.title}** — رقم القيد ${ip.issueNumber} (${ip.date})، المخترعون: ${ip.inventors}.`)
          .join('\n');
        sections.push(`### حقوق الملكية الفكرية المسجّلة\nتمتلك أ.م.د. آية حسام **حقَّي ملكية فكرية مسجّلَين رسمياً** يدعمان تطبيقات الذكاء الاصطناعي والأنظمة الهندسية الذكية:\n${ipBullets}`);
      }

      if (wantsPeerReview) {
        const prBullets = peerReviews
          .map(
            (r) =>
              `- **${r.journal}** (${r.publisher} · ${r.quartile}): **${r.totalReviews} تحكيمات علمية دولية موثّقة** عبر سجل أوركيد الرسمي (${r.breakdown.map((b) => `${b.count} في عام ${b.year}`).join('، ')}).`
          )
          .join('\n');
        sections.push(`### التحكيم العلمي الدولي في دوريات الفئة الأولى\nتُسهم أ.م.د. آية حسام كمحكّمة علمية دولية معتمدة:\n${prBullets}`);
      }

      if (wantsMetrics) {
        const topBullets = topCited
          .slice(0, 3)
          .map((p) => `- **«${p.title}»** (${p.year}) — **${p.citations} استشهاداً**، ${p.venue}.`)
          .join('\n');
        sections.push(
          `### المؤشرات البحثية والاستشهادات الموثّقة\n- **إجمالي الإنتاج العلمي:** 32 بحثاً محكّماً منشوراً بالإضافة إلى مسودة بحثية واحدة (33 عملاً علمياً بين 2015 و2026)، منها **10 أبحاث كباحثة أولى** و**21 بحثاً كباحثة رئيسية ومشرفة**.\n- **الباحث العلمي من جوجل:** **${OPENALEX_METRICS.scholarTotalCitations} استشهاداً** بمعامل هيرش **${OPENALEX_METRICS.scholarHIndex}**.\n- **قاعدة أوبن أليكس الدولية:** **${OPENALEX_METRICS.indexedWorks} عملاً مفهرساً** و**${OPENALEX_METRICS.totalCitations} استشهاداً**، بمتوسط استشهاد سنتين **${OPENALEX_METRICS.twoYearMeanCitedness}** ونمو سنوي **61.5%**.\n\n### أبرز الأبحاث الأعلى استشهاداً\n${topBullets}`
        );
      }

      if (wantsResearch && sections.length < 2) {
        if (matchedPubs.length > 0) {
          const pubBullets = matchedPubs
            .map(
              (p) =>
                `- **[${p.year}] «${p.title}»** — ${p.venue} (${ui.research.roleLabels[p.authorshipRole]}${p.citations ? ` · ${p.citations} استشهاداً` : ''}).`
            )
            .join('\n');
          const heading = askedYear
            ? `### الأبحاث المنشورة المرتبطة بعام ${askedYear}`
            : `### أبرز الأبحاث المطابقة لاستفسارك`;
          sections.push(
            `${heading}\nتضم محفظة أ.م.د. آية حسام 33 عملاً علمياً محكّماً في ستة محاور بحثية رئيسية، ومن أبرز الأبحاث المرتبطة بسؤالك:\n${pubBullets}`
          );
        } else {
          const themeBullets = ui.research.themes
            .slice(0, 4)
            .map((th) => `- **${th.title}:** ${th.description}`)
            .join('\n');
          sections.push(
            `### البصمة البحثية والذكاء الاصطناعي الإكلينيكي\nتركّز أبحاث **أ.م.د. آية حسام** (33 عملاً علمياً، ${OPENALEX_METRICS.scholarTotalCitations} استشهاداً) على تطوير أنظمة الذكاء الاصطناعي القابلة للتفسير للتشخيص الطبي المبكر لسرطان الثدي وأمراض الصدر والأنظمة الهندسية الذكية:\n${themeBullets}`
          );
        }
      }

      if (wantsInnovation) {
        const podiumBullets = ui.innovation.podiums
          .map((p) => `- **${p.project} (${p.rank}):** ${p.detail}`)
          .join('\n');
        sections.push(
          `### قيادة الابتكار ووحدة دعم الإبداع والابتكار بشبرا\nتتولى أ.م.د. آية حسام إدارة **وحدة دعم الإبداع والابتكار بكلية الهندسة بشبرا — جامعة بنها**، حيث قادت تنظيم المعارض التقنية الكبرى وتأهيل الفرق الطلابية لمنصات التتويج الدولية:\n${podiumBullets}`
        );
      }

      if (wantsTeaching) {
        const degBullets = ui.teaching.degrees
          .map(
            (d) =>
              `- **${d.year} — ${d.degree}:** ${d.institution}${d.distinction ? ` (${d.distinction})` : ''}${d.thesisTitle ? ` — «${d.thesisTitle}»` : ''}.`
          )
          .join('\n');
        sections.push(
          `### المسيرة الأكاديمية ومبادرة الرواد الرقميون\nتقود أ.م.د. آية حسام **مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات** في دبلومة الرواد الرقميون بوزارة الاتصالات وتكنولوجيا المعلومات لإعداد **210 متدربين** على المستوى الوطني، إلى جانب مسيرتها الجامعية المتدرجة:\n${degBullets}`
        );
      }

      if (wantsAwards) {
        const honorBullets = ui.recognition.honors
          .slice(0, 4)
          .map((h) => `- **${h.period} — ${h.title}:** ${h.detail}`)
          .join('\n');
        sections.push(`### أبرز الجوائز والتكريمات المؤسسية\n${honorBullets}`);
      }

      if (wantsContact) {
        const pathBullets = ui.collaborate.pathways
          .map((p) => `- **${p.title}:** ${p.description}`)
          .join('\n');
        sections.push(
          `### مسارات التعاون الأكاديمي والتواصل الرسمي\nترحّب أ.م.د. آية حسام بالتعاون العلمي والدعوات الرسمية عبر المسارات التالية:\n${pathBullets}\n\nللتواصل المؤسسي المباشر عبر البريد الرسمي: **${PROFILE.email}**`
        );
      }

      if (sections.length === 0) {
        sections.push(
          `### نبذة تنفيذية — أ.م.د. آية حسام الدين محمود أحمد\nتشغل **أ.م.د. آية حسام** منصب **أستاذ مساعد بقسم الهندسة الكهربائية بكلية الهندسة بشبرا — جامعة بنها** (منذ عام 2024)، بعد تخرجها الأولى على الكلية بتقدير امتياز مع مرتبة الشرف عام 2012 وحصولها على الماجستير عام 2015 والدكتوراه عام 2019 في التشخيص الذكي المبكر لسرطان الثدي.`,
          `- **الإنتاج والأثر العلمي:** 32 بحثاً دولياً محكّماً ومسودة بحثية، حقّا ملكية فكرية مسجّلان، تحكيم دولي موثّق في مجلة الإسكندرية للهندسة من الفئة الأولى، و${OPENALEX_METRICS.scholarTotalCitations} استشهاداً علمياً.\n- **الأدوار القيادية:** مدير وحدة دعم الإبداع والابتكار بهندسة شبرا، ورئيس مسار الذكاء الاصطناعي التطبيقي وتحليل البيانات في مبادرة الرواد الرقميون بوزارة الاتصالات (210 متدربين).\n- **التواصل الرسمي:** ${PROFILE.email}`
        );
      }
    }
  } else {
    // STRICT PURE ENGLISH
    if (isGreetingOnly) {
      sections.push(
        `### Welcome to the Official Academic Portfolio Concierge\nI am the verified portfolio assistant for **${PROFILE.fullOfficialName}**, ${PROFILE.rank} at ${PROFILE.institution}, Director of CISU Shoubra, and Track Head of Applied AI & Data Analytics in Egypt's MCIT Digilians initiative.`,
        `You can ask me about:\n- **Research & Clinical AI (33 Works):** Early breast cancer and thoracic diagnosis, IoT, WSNs, solar systems, and optical MEMS.\n- **Verified Impact & Service:** Citation metrics (${OPENALEX_METRICS.scholarTotalCitations} Google Scholar citations), Elsevier Q1 peer review, and 2 registered IP rights.\n- **National & Faculty Leadership:** CISU Shoubra international student podiums and MCIT Digilians (210 fellows).\n- **Collaboration & Keynotes:** Joint grants, postgraduate supervision, and speaking inquiries.`
      );
    } else {
      if (wantsIp) {
        const ipBullets = ips
          .map((ip) => `- **${ip.title}** — Registration ${ip.issueNumber} (${ip.date}); Inventors: ${ip.inventors}.`)
          .join('\n');
        sections.push(
          `### Registered Intellectual Property\nAssoc. Prof. Aya Hossam holds **two officially registered intellectual-property rights**:\n${ipBullets}`
        );
      }

      if (wantsPeerReview) {
        const prBullets = peerReviews
          .map(
            (r) =>
              `- **${r.journal}** (${r.publisher} · ${r.quartile}, ISSN ${r.issn}): **${r.totalReviews} ORCID-verified international peer reviews** (${r.breakdown.map((b) => `${b.count} in ${b.year}`).join(', ')}).`
          )
          .join('\n');
        sections.push(`### Verified Q1 International Peer Review\n${prBullets}`);
      }

      if (wantsMetrics) {
        const topBullets = topCited
          .slice(0, 3)
          .map((p) => `- **"${p.title}"** (${p.year}) — **${p.citations} citations**, ${p.venue}.`)
          .join('\n');
        sections.push(
          `### Citation & Scholarly Impact Metrics\n- **Total Output:** 32 peer-reviewed publications + 1 preprint (33 works, 2015–2026), including **10 first-author** and **21 senior supervisory-author** studies.\n- **Google Scholar:** **${OPENALEX_METRICS.scholarTotalCitations} citations** (h-index **${OPENALEX_METRICS.scholarHIndex}**).\n- **OpenAlex:** **${OPENALEX_METRICS.indexedWorks} indexed works**, **${OPENALEX_METRICS.totalCitations} citations**, 2-year mean citedness **${OPENALEX_METRICS.twoYearMeanCitedness}**, and **+61.5% YoY citation growth**.\n\n### Most-Cited Works\n${topBullets}`
        );
      }

      if (wantsResearch && sections.length < 2) {
        if (matchedPubs.length > 0) {
          const pubBullets = matchedPubs
            .map(
              (p) =>
                `- **[${p.year}] "${p.title}"** — ${p.venue} (${p.authorshipRole} author${p.citations ? ` · ${p.citations} citations` : ''}).`
            )
            .join('\n');
          const heading = askedYear
            ? `### Publications from ${askedYear}`
            : `### Highlighted Publications Matching Your Query`;
          sections.push(
            `${heading}\nAcross her 33 scholarly works spanning six engineering and clinical AI pillars, key matching studies include:\n${pubBullets}`
          );
        } else {
          const themeBullets = ui.research.themes
            .slice(0, 4)
            .map((th) => `- **${th.title}:** ${th.description}`)
            .join('\n');
          sections.push(
            `### Clinical AI & Engineering Research Profile\n**${PROFILE.fullOfficialName}** leads interdisciplinary research across 33 works (${OPENALEX_METRICS.scholarTotalCitations} Google Scholar citations), centered on explainable medical AI and intelligent systems:\n${themeBullets}`
          );
        }
      }

      if (wantsInnovation) {
        const podiumBullets = ui.innovation.podiums
          .map((p) => `- **${p.project} (${p.rank}):** ${p.detail}`)
          .join('\n');
        sections.push(
          `### Innovation Leadership — CISU Shoubra\nAs Director of the **Creativity and Innovation Support Unit (CISU Shoubra, Benha University)**, she leads flagship engineering expos and mentors undergraduate teams to international podiums:\n${podiumBullets}`
        );
      }

      if (wantsTeaching) {
        const degBullets = ui.teaching.degrees
          .map(
            (d) =>
              `- **${d.year} — ${d.degree}:** ${d.institution}${d.distinction ? ` (${d.distinction})` : ''}${d.thesisTitle ? ` — "${d.thesisTitle}"` : ''}.`
          )
          .join('\n');
        sections.push(
          `### Academic Formation & MCIT Digilians National Leadership\nShe serves as **Track Head of Applied AI & Data Analytics** in Egypt's MCIT Digilians Diploma—guiding **210 fellows** nationwide—built upon a distinguished academic trajectory:\n${degBullets}`
        );
      }

      if (wantsAwards) {
        const honorBullets = ui.recognition.honors
          .slice(0, 4)
          .map((h) => `- **${h.period} — ${h.title}:** ${h.detail}`)
          .join('\n');
        sections.push(`### Institutional Honors & Distinctions\n${honorBullets}`);
      }

      if (wantsContact) {
        const pathBullets = ui.collaborate.pathways
          .map((p) => `- **${p.title}:** ${p.description}`)
          .join('\n');
        sections.push(
          `### Collaboration Pathways & Official Contact\nAssoc. Prof. Aya Hossam welcomes inquiries across three structured pathways:\n${pathBullets}\n\nDirect institutional contact: **${PROFILE.email}**`
        );
      }

      if (sections.length === 0) {
        sections.push(
          `### Executive Profile — ${PROFILE.fullOfficialName}\n**${PROFILE.fullOfficialName}** is an **${PROFILE.rank}** at **${PROFILE.institution}** (${PROFILE.since}). She graduated first in her faculty (2012, Excellent with Honors) and earned her M.Sc. (2015) and Ph.D. (2019) in intelligent breast cancer diagnosis.`,
          `- **Research & Impact:** 32 peer-reviewed publications + 1 preprint, 2 registered IP rights, ORCID-verified Elsevier Q1 peer reviewer (*Alexandria Engineering Journal*), and ${OPENALEX_METRICS.scholarTotalCitations} Google Scholar citations.\n- **Executive Leadership:** Director of CISU Shoubra and Track Head of Applied AI & Data Analytics in Egypt's MCIT Digilians Diploma (210 fellows).\n- **Official Email:** ${PROFILE.email}`
        );
      }
    }
  }

  const reply = sections.join('\n\n');
  const suggestedRoutes = suggestRelatedRoutes(`${rawQuestion} ${reply}`, lang);
  return { reply, suggestedRoutes };
}
