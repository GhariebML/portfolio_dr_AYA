import test from 'node:test';
import assert from 'node:assert/strict';
import { RESEARCH_DATASETS } from '../data/portfolioData';
import { TRANSLATIONS } from '../data/translations';
import {
  SPEAKER_BIOS_BY_LANG,
  getLocalizedIPs,
  getLocalizedPeerReviews,
  getLocalizedProfiles,
  getLocalizedPublications,
  getLocalizedTopCited,
} from '../data/localizedRecords';
import {
  computeAuthorshipByEra,
  computePublisherBreakdown,
  filterAndSortPublications,
  formatLocalizedCitation,
  formatPublicationCitation,
  isAyaAuthor,
} from './researchLogic';
import { buildPortfolioSystemInstruction, suggestRelatedRoutes } from './chatContext';
import { answerFromVerifiedDossier } from './localPortfolioAgent';

const ARABIC_RE = /[\u0600-\u06FF]/;
const LATIN_RE = /[A-Za-z]/;
const TECHNICAL_KEYS = new Set([
  'href',
  'doi',
  'url',
  'route',
  'path',
  'id',
  'venueType',
  'authorshipRole',
  'era',
  'issn',
  'issueNumber',
  'image',
]);

function collectStringLeaves(
  value: unknown,
  pathPrefix: string,
  out: Array<{ path: string; text: string }>,
  skipTechnicalKeys = false
) {
  if (typeof value === 'string') {
    out.push({ path: pathPrefix, text: value });
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, idx) =>
      collectStringLeaves(item, `${pathPrefix}[${idx}]`, out, skipTechnicalKeys)
    );
    return;
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (skipTechnicalKeys && TECHNICAL_KEYS.has(k)) continue;
      collectStringLeaves(v, `${pathPrefix}.${k}`, out, skipTechnicalKeys);
    }
  }
}

test('strict English purity: zero Arabic characters anywhere in EN UI and records', () => {
  const leaves: Array<{ path: string; text: string }> = [];
  collectStringLeaves(TRANSLATIONS.en, 'TRANSLATIONS.en', leaves);
  collectStringLeaves(SPEAKER_BIOS_BY_LANG.en, 'SPEAKER_BIOS_BY_LANG.en', leaves);
  collectStringLeaves(getLocalizedPublications('en'), 'publications.en', leaves);
  collectStringLeaves(getLocalizedTopCited('en'), 'topCited.en', leaves);
  collectStringLeaves(getLocalizedIPs('en'), 'ips.en', leaves);
  collectStringLeaves(getLocalizedPeerReviews('en'), 'peerReviews.en', leaves);
  collectStringLeaves(getLocalizedProfiles('en'), 'profiles.en', leaves);

  const violations = leaves.filter((item) => ARABIC_RE.test(item.text));
  assert.deepEqual(
    violations,
    [],
    `Found Arabic characters in English mode: ${JSON.stringify(violations.slice(0, 10))}`
  );
});

const SANCTIONED_AR_SCHOLARLY_RE =
  /A new distributed earthquake early warning communication protocol based on messaging|Alexandria Engineering Journal|Research Square|Google Scholar|OpenAlex|Elsevier|Zenodo|ORCID|ISSN|DOI|10\.\d+\/\S+|preprint|dataset|h-index|i10|citations|copyrights|submitted|Q1 reviewer/gi;

function stripSanctionedScholarlyTerms(text: string): string {
  return text
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(SANCTIONED_AR_SCHOLARLY_RE, '');
}

test('strict Arabic purity: zero unsanctioned English words in AR UI and localized records', () => {
  const leaves: Array<{ path: string; text: string }> = [];
  collectStringLeaves(TRANSLATIONS.ar, 'TRANSLATIONS.ar', leaves, true);
  collectStringLeaves(SPEAKER_BIOS_BY_LANG.ar, 'SPEAKER_BIOS_BY_LANG.ar', leaves, true);
  collectStringLeaves(getLocalizedPublications('ar'), 'publications.ar', leaves, true);
  collectStringLeaves(getLocalizedTopCited('ar'), 'topCited.ar', leaves, true);
  collectStringLeaves(getLocalizedIPs('ar'), 'ips.ar', leaves, true);
  collectStringLeaves(getLocalizedPeerReviews('ar'), 'peerReviews.ar', leaves, true);
  collectStringLeaves(getLocalizedProfiles('ar'), 'profiles.ar', leaves, true);

  const violations = leaves.filter((item) => LATIN_RE.test(stripSanctionedScholarlyTerms(item.text)));

  assert.deepEqual(
    violations,
    [],
    `Found unsanctioned Latin characters in Arabic mode (${violations.length} total): ${JSON.stringify(violations.slice(0, 10), null, 2)}`
  );
});

test('all 33 publications have full EN and AR localizations', () => {
  const enPubs = getLocalizedPublications('en');
  const arPubs = getLocalizedPublications('ar');
  assert.equal(enPubs.length, 33);
  assert.equal(arPubs.length, 33);

  for (let i = 0; i < 33; i++) {
    assert.equal(enPubs[i].id, arPubs[i].id);
    if (arPubs[i].venueType !== 'preprint') {
      assert.ok(ARABIC_RE.test(arPubs[i].title), `Arabic title missing for ${arPubs[i].id}`);
    }
    assert.ok(ARABIC_RE.test(arPubs[i].venue), `Arabic venue missing for ${arPubs[i].id}`);
    assert.ok(
      arPubs[i].authors.some((a) => isAyaAuthor(a)),
      `Aya author highlight should match in Arabic for ${arPubs[i].id}`
    );
  }
});

test('filterAndSortPublications filters and sorts accurately in EN and AR', () => {
  const arPubs = getLocalizedPublications('ar');
  const byCitations = filterAndSortPublications(arPubs, {
    selectedTheme: -1,
    selectedYear: null,
    eraFilter: 'all',
    venueFilter: 'all',
    roleFilter: 'all',
    query: '',
    sortBy: 'citations',
  });
  assert.equal(byCitations.length, 33);
  assert.ok((byCitations[0].citations ?? 0) >= (byCitations[1].citations ?? 0));
  assert.equal(byCitations[0].citations, 55);

  const oldest = filterAndSortPublications(arPubs, {
    selectedTheme: -1,
    selectedYear: null,
    eraFilter: 'all',
    venueFilter: 'all',
    roleFilter: 'all',
    query: '',
    sortBy: 'oldest',
  });
  assert.equal(oldest[0].year, 2015);
  assert.equal(oldest[oldest.length - 1].year, 2026);

  const breastCancerAr = filterAndSortPublications(arPubs, {
    selectedTheme: -1,
    selectedYear: null,
    eraFilter: 'all',
    venueFilter: 'all',
    roleFilter: 'all',
    query: 'سرطان الثدي',
    sortBy: 'newest',
  });
  assert.ok(breastCancerAr.length >= 4, 'Arabic search should match breast cancer papers');

  const firstAuthorOnly = filterAndSortPublications(getLocalizedPublications('en'), {
    selectedTheme: -1,
    selectedYear: null,
    eraFilter: 'all',
    venueFilter: 'all',
    roleFilter: 'first',
    query: '',
    sortBy: 'newest',
  });
  assert.equal(firstAuthorOnly.length, 10);
});

test('analytics aggregations sum to all 33 publications', () => {
  const enPubs = getLocalizedPublications('en');
  const eraData = computeAuthorshipByEra(enPubs);
  const eraTotal = eraData.reduce((sum, row) => sum + row.total, 0);
  assert.equal(eraTotal, 33);

  const pubDataAr = computePublisherBreakdown(getLocalizedPublications('ar'), 'ar');
  const pubTotalAr = pubDataAr.reduce((sum, row) => sum + row.count, 0);
  assert.equal(pubTotalAr, 33);
  assert.ok(pubDataAr.every((row) => !LATIN_RE.test(stripSanctionedScholarlyTerms(row.name))));
});

test('formatLocalizedCitation generates BibTeX in EN and pure Arabic reference in AR', () => {
  const enPaper = getLocalizedPublications('en')[0];
  const arPaper = getLocalizedPublications('ar')[0];

  const enCite = formatLocalizedCitation(enPaper, 'en');
  assert.ok(enCite.startsWith('@article{') || enCite.startsWith('@inproceedings{'));
  assert.ok(!ARABIC_RE.test(enCite));

  const arCite = formatLocalizedCitation(arPaper, 'ar');
  assert.ok(ARABIC_RE.test(arCite));
  const arCiteWithoutDoi = arCite.replace(/10\.\d+\/\S+/g, '');
  assert.ok(!LATIN_RE.test(arCiteWithoutDoi), `Unexpected Latin text in Arabic citation: ${arCite}`);
});

test('formatPublicationCitation generates APA, IEEE, and BibTeX formats cleanly', () => {
  const enPaper = getLocalizedPublications('en')[0];
  const arPaper = getLocalizedPublications('ar')[0];

  const enApa = formatPublicationCitation(enPaper, 'apa', 'en');
  const enIeee = formatPublicationCitation(enPaper, 'ieee', 'en');
  const enBib = formatPublicationCitation(enPaper, 'bibtex', 'en');
  assert.ok(enApa.includes(`(${enPaper.year})`));
  assert.ok(enIeee.includes(`"${enPaper.title},"`));
  assert.ok(enBib.startsWith('@article{') || enBib.startsWith('@inproceedings{'));

  const arApa = formatPublicationCitation(arPaper, 'apa', 'ar');
  const arIeee = formatPublicationCitation(arPaper, 'ieee', 'ar');
  assert.ok(ARABIC_RE.test(arApa));
  assert.ok(ARABIC_RE.test(arIeee));
  assert.ok(!LATIN_RE.test(arApa.replace(/https?:\/\/\S+/g, '')));
  assert.ok(!LATIN_RE.test(arIeee.replace(/10\.\d+\/\S+/g, '')));
});

test('chatContext builds language-locked instructions and localized route suggestions', () => {
  const enSys = buildPortfolioSystemInstruction('en', '/research');
  const arSys = buildPortfolioSystemInstruction('ar', '/research');

  assert.ok(enSys.includes('STRICT LANGUAGE LOCK (ENGLISH ONLY)'));
  assert.ok(arSys.includes('قواعد اللغة الصارمة (عربي خالص 100%)'));
  // Ensure Arabic prompt feeds pure Arabic titles rather than raw English titles
  assert.ok(!arSys.includes('Automatic Image Segmentation Method for Breast Cancer'));
  assert.ok(arSys.includes(getLocalizedTopCited('ar')[0].title));
  const arSysCleaned = stripSanctionedScholarlyTerms(arSys).replace(/\/research/g, '');
  assert.equal(LATIN_RE.test(arSysCleaned), false, `Arabic system instruction leaked Latin text: ${arSysCleaned.match(/[A-Za-z]+/g)}`);

  const arRoutes = suggestRelatedRoutes('حدثني عن أبحاث سرطان الثدي وجوائز الابتكار', 'ar');
  assert.ok(arRoutes.some((r) => r.path === '/research'));
  assert.ok(arRoutes.every((r) => !LATIN_RE.test(r.label)));

  const enRoutes = suggestRelatedRoutes('Tell me about MCIT Digilians and collaboration', 'en');
  assert.ok(enRoutes.some((r) => r.path === '/teaching'));
  assert.ok(enRoutes.some((r) => r.path === '/collaborate'));
  assert.ok(enRoutes.every((r) => !ARABIC_RE.test(r.label)));
});

test('localPortfolioAgent answers EN and AR questions accurately with 100% language purity', () => {
  const arAns = answerFromVerifiedDossier('حدثني عن أبحاث سرطان الثدي وبراءات الاختراع والتعاون', 'ar');
  assert.ok(arAns.reply.length > 80);
  assert.ok(ARABIC_RE.test(arAns.reply));
  const arCleaned = stripSanctionedScholarlyTerms(arAns.reply);
  assert.equal(
    LATIN_RE.test(arCleaned),
    false,
    `Arabic chatbot reply leaked Latin text: ${arCleaned}`
  );
  assert.ok(arAns.suggestedRoutes.length > 0);

  const enAns = answerFromVerifiedDossier(
    'What are Assoc. Prof. Aya Hossam breast cancer publications, citations, and peer reviews?',
    'en'
  );
  assert.ok(enAns.reply.length > 80);
  assert.equal(ARABIC_RE.test(enAns.reply), false, 'English chatbot reply leaked Arabic text');
  assert.ok(enAns.suggestedRoutes.some((r) => r.path === '/research'));
});

test('scholarly accuracy alignment: unified counts, separated sources, separate Zenodo dataset, and no Q1 reviewer inflation', () => {
  const enPubPhrase = '32 peer-reviewed publications + 1 preprint (33 total)';
  const arPubPhrase = '٣٢ بحثًا محكّمًا + ١ preprint (٣٣ إجمالًا)';

  // 1. Unified publication count across KPI, Bio, Chatbot subtitle, Chatbot welcome
  assert.equal(TRANSLATIONS.en.home.metrics[0].label, enPubPhrase);
  assert.ok(TRANSLATIONS.en.home.shortBio.includes(enPubPhrase));
  assert.ok(TRANSLATIONS.en.chatbot.subtitle.includes(enPubPhrase));
  assert.ok(TRANSLATIONS.en.chatbot.welcomeBody.includes(enPubPhrase));

  assert.equal(TRANSLATIONS.ar.home.metrics[0].label, arPubPhrase);
  assert.ok(TRANSLATIONS.ar.home.shortBio.includes(arPubPhrase));
  assert.ok(TRANSLATIONS.ar.chatbot.subtitle.includes(arPubPhrase));
  assert.ok(TRANSLATIONS.ar.chatbot.welcomeBody.includes(arPubPhrase));

  // 2. Citations separated strictly by source
  assert.equal(TRANSLATIONS.en.home.metrics[1].label, 'Google Scholar: 264 citations · h-index 8');
  assert.equal(TRANSLATIONS.en.home.metrics[1].detail, 'OpenAlex: 201 citations · h-index 7 · i10 5');

  // 3. Separate Zenodo dataset (not counted inside the 33)
  assert.equal(RESEARCH_DATASETS.length, 1);
  assert.equal(RESEARCH_DATASETS[0].doi, '10.5281/zenodo.25053041');
  assert.equal(
    TRANSLATIONS.en.home.datasetLine,
    '1 research dataset — Zenodo, 10 December 2026, DOI 10.5281/zenodo.25053041'
  );
  assert.equal(
    TRANSLATIONS.ar.home.datasetLine,
    '١ dataset منشورة على Zenodo، ١٠ ديسمبر ٢٠٢٦، DOI 10.5281/zenodo.25053041'
  );

  // 4. Peer review de-inflated: removed from Hero, KPI, Bio, Chatbot; exact phrasing ONLY in Peer Review section
  const disallowedLocations = [
    TRANSLATIONS.en.home.kickerItems.join(' '),
    TRANSLATIONS.en.home.subheadline,
    TRANSLATIONS.en.home.shortBio,
    TRANSLATIONS.en.chatbot.welcomeBody,
    TRANSLATIONS.ar.home.kickerItems.join(' '),
    TRANSLATIONS.ar.home.subheadline,
    TRANSLATIONS.ar.home.shortBio,
    TRANSLATIONS.ar.chatbot.welcomeBody,
  ].join('\n');
  assert.equal(/Q1 reviewer|Elsevier Q1|الفئة الأولى/i.test(disallowedLocations), false);

  assert.equal(
    TRANSLATIONS.en.research.peerReview.description,
    '3 peer reviews for Alexandria Engineering Journal (Elsevier), 2025–2026, verified on ORCID'
  );
  assert.equal(
    TRANSLATIONS.ar.research.peerReview.description,
    '٣ مراجعات لصالح Alexandria Engineering Journal (Elsevier)، ٢٠٢٥–٢٠٢٦، موثّقة على ORCID'
  );
});
