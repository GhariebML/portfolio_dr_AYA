import test from 'node:test';
import assert from 'node:assert/strict';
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

test('strict Arabic purity: zero English words anywhere in AR UI and localized records', () => {
  const leaves: Array<{ path: string; text: string }> = [];
  collectStringLeaves(TRANSLATIONS.ar, 'TRANSLATIONS.ar', leaves, true);
  collectStringLeaves(SPEAKER_BIOS_BY_LANG.ar, 'SPEAKER_BIOS_BY_LANG.ar', leaves, true);
  collectStringLeaves(getLocalizedPublications('ar'), 'publications.ar', leaves, true);
  collectStringLeaves(getLocalizedTopCited('ar'), 'topCited.ar', leaves, true);
  collectStringLeaves(getLocalizedIPs('ar'), 'ips.ar', leaves, true);
  collectStringLeaves(getLocalizedPeerReviews('ar'), 'peerReviews.ar', leaves, true);
  collectStringLeaves(getLocalizedProfiles('ar'), 'profiles.ar', leaves, true);

  const violations = leaves.filter((item) => {
    // Strip valid institutional email addresses or https URLs if embedded inside copyText
    const cleaned = item.text
      .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '')
      .replace(/https?:\/\/\S+/g, '');
    return LATIN_RE.test(cleaned);
  });

  assert.deepEqual(
    violations,
    [],
    `Found Latin characters in Arabic mode (${violations.length} total): ${JSON.stringify(violations.slice(0, 10), null, 2)}`
  );
});

test('all 33 publications have full EN and AR localizations', () => {
  const enPubs = getLocalizedPublications('en');
  const arPubs = getLocalizedPublications('ar');
  assert.equal(enPubs.length, 33);
  assert.equal(arPubs.length, 33);

  for (let i = 0; i < 33; i++) {
    assert.equal(enPubs[i].id, arPubs[i].id);
    assert.ok(ARABIC_RE.test(arPubs[i].title), `Arabic title missing for ${arPubs[i].id}`);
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
  assert.ok(pubDataAr.every((row) => !LATIN_RE.test(row.name)));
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
  const arSysCleaned = arSys
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '')
    .replace(/\/research/g, '');
  assert.equal(LATIN_RE.test(arSysCleaned), false, 'Arabic system instruction must not leak Latin text');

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
  const arCleaned = arAns.reply.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '');
  assert.equal(
    LATIN_RE.test(arCleaned),
    false,
    `Arabic chatbot reply leaked Latin text: ${arCleaned}`
  );
  assert.ok(arAns.suggestedRoutes.length > 0);

  const enAns = answerFromVerifiedDossier(
    'What are Assoc. Prof. Aya Hossam breast cancer publications, citations, and Elsevier Q1 reviews?',
    'en'
  );
  assert.ok(enAns.reply.length > 80);
  assert.equal(ARABIC_RE.test(enAns.reply), false, 'English chatbot reply leaked Arabic text');
  assert.ok(enAns.suggestedRoutes.some((r) => r.path === '/research'));
});
