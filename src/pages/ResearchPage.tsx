import { useMemo, useState } from 'react';
import { ArrowUpRight, BookMarked, Check, Copy, Database, Search, X } from 'lucide-react';
import { CitationModal } from '../components/CitationModal';
import { EditorialBentoGallery } from '../components/MediaLightbox';
import { ResearchAnalytics } from '../components/ResearchAnalytics';
import { useToast } from '../components/ToastProvider';
import {
  getLocalizedIPs,
  getLocalizedPeerReviews,
  getLocalizedPublications,
  getLocalizedTopCited,
} from '../data/localizedRecords';
import {
  PHOTO_GALLERIES,
  RESEARCH_DATASETS,
  type AuthorshipRole,
  type MediaPhoto,
  type Publication,
  type VenueType,
} from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';
import {
  filterAndSortPublications,
  formatLocalizedCitation,
  isAyaAuthor,
  type EraFilter,
  type PublicationSort,
} from '../utils/researchLogic';

interface ResearchPageProps {
  lang: Language;
  onOpenGallery: (photos: MediaPhoto[], index: number) => void;
}

export function ResearchPage({ lang, onOpenGallery }: ResearchPageProps) {
  const [selectedTheme, setSelectedTheme] = useState<number>(-1);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [eraFilter, setEraFilter] = useState<EraFilter>('all');
  const [venueFilter, setVenueFilter] = useState<VenueType | 'all'>('all');
  const [roleFilter, setRoleFilter] = useState<AuthorshipRole | 'all'>('all');
  const [sortBy, setSortBy] = useState<PublicationSort>('newest');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [citePub, setCitePub] = useState<Publication | null>(null);
  const { showToast } = useToast();

  const t = TRANSLATIONS[lang].research;
  const citeUi = TRANSLATIONS[lang].enhancements.citationModal;
  const toastUi = TRANSLATIONS[lang].enhancements.toasts;

  const publications = useMemo(() => getLocalizedPublications(lang), [lang]);
  const topCited = useMemo(() => getLocalizedTopCited(lang), [lang]);
  const ipRecords = useMemo(() => getLocalizedIPs(lang), [lang]);
  const peerReviews = useMemo(() => getLocalizedPeerReviews(lang), [lang]);

  const localizedPhotos: MediaPhoto[] = useMemo(
    () =>
      PHOTO_GALLERIES.research.map((photo, idx) => ({
        ...photo,
        alt: t.galleryCaptions[idx] ?? photo.alt,
        caption: t.galleryCaptions[idx] ?? photo.caption,
      })),
    [t.galleryCaptions]
  );

  const maxCitations = useMemo(
    () => Math.max(...topCited.map((p) => p.citations), 1),
    [topCited]
  );

  const roleCounts = useMemo(
    () => ({
      first: publications.filter((p) => p.authorshipRole === 'first').length,
      senior: publications.filter((p) => p.authorshipRole === 'senior').length,
    }),
    [publications]
  );

  const filteredPublications = useMemo(
    () =>
      filterAndSortPublications(publications, {
        selectedTheme,
        selectedYear,
        eraFilter,
        venueFilter,
        roleFilter,
        query,
        sortBy,
      }),
    [publications, selectedTheme, selectedYear, eraFilter, venueFilter, roleFilter, query, sortBy]
  );

  const handleCopyCitation = async (pub: (typeof publications)[number]) => {
    const formatted = formatLocalizedCitation(pub, lang);
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = formatted;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(pub.id);
    showToast(toastUi.citationCopied);
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === pub.id ? null : cur));
    }, 2000);
  };

  const scrollToArchive = () => {
    const el = document.getElementById('publication-archive');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectYearFromChart = (year: number | null) => {
    setSelectedYear(year);
    if (year !== null) {
      setEraFilter('all');
      scrollToArchive();
    }
  };

  const handleSelectThemeAndJump = (themeId: number) => {
    setSelectedTheme((cur) => (cur === themeId ? -1 : themeId));
    scrollToArchive();
  };

  const hasFilters =
    selectedTheme >= 0 ||
    selectedYear !== null ||
    eraFilter !== 'all' ||
    venueFilter !== 'all' ||
    roleFilter !== 'all' ||
    sortBy !== 'newest' ||
    query.trim().length > 0;

  return (
    <div className="space-y-18">
      {/* Chapter Header */}
      <header className="border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-8 max-w-3xl">
        <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
          {t.kicker}
        </p>
        <h1 className="font-editorial text-gradient-signature text-balance mt-3 pb-1 text-4xl font-semibold sm:text-5xl leading-[1.15] rtl:text-[clamp(1.9rem,3.3vw,2.8rem)] rtl:leading-[1.46]">
          {t.headline}
        </h1>
        <p className="mt-4 text-[15.5px] leading-[1.85] text-[#334155] dark:text-slate-300">
          {t.lead}
        </p>
      </header>

      {/* Three-Mode Bibliometric & Authorship Analytics */}
      <ResearchAnalytics
        lang={lang}
        selectedYear={selectedYear}
        selectedTheme={selectedTheme}
        onSelectYear={handleSelectYearFromChart}
        onSelectTheme={(id) => {
          setSelectedTheme(id);
          if (id >= 0) scrollToArchive();
        }}
      />

      {/* Repositioned Prominent Research & Academic Defense Visual Plates */}
      <section aria-labelledby="research-gallery-heading">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-3">
          <h2
            id="research-gallery-heading"
            className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
          >
            {t.galleryHeading}
          </h2>
          <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
            {t.galleryHint}
          </span>
        </div>
        <EditorialBentoGallery
          photos={localizedPhotos}
          lang={lang}
          onOpenGallery={onOpenGallery}
        />
      </section>

      {/* Signature Oxford Navy Verified Q1 Peer Review Ledger — 100% Localized */}
      <section
        aria-labelledby="peer-review-heading"
        className="archival-plate rounded-xl border border-[#1E3A5F] bg-[#0A192F] dark:bg-[#0A1629] p-6 text-[#F7F8FC] sm:p-8"
      >
        <div className="flex flex-col gap-3 border-b border-[#2DD4BF]/25 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#2DD4BF]">
              {t.peerReview.eyebrow}
            </p>
            <h2
              id="peer-review-heading"
              className="font-editorial mt-1.5 text-3xl font-semibold text-[#F7F8FC]"
            >
              {t.peerReview.title}
            </h2>
          </div>
          <a
            href="https://orcid.org/0000-0003-2797-6786"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono-data text-xs font-semibold text-[#2DD4BF] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>{t.peerReview.verifyOrcid}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 space-y-4">
          {peerReviews.map((record) => (
            <article
              key={record.issn}
              className="grid grid-cols-1 gap-6 rounded-lg border border-[#2DD4BF]/25 bg-[#061021]/75 p-5 sm:p-6 md:grid-cols-12 md:items-center"
            >
              <div className="md:col-span-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#C9D3E3]">
                  <span className="font-semibold text-[#F7F8FC]">{record.publisher}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-data font-semibold text-emerald-300">
                    {record.quartile}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-data">
                    {t.peerReview.issnPrefix} {record.issn}
                  </span>
                </div>
                <h3 className="font-editorial mt-1.5 text-2xl font-semibold text-[#F7F8FC]">
                  {record.journal}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#C9D3E3]">
                  {t.peerReview.description}
                </p>
              </div>

              <div className="md:col-span-6 grid grid-cols-3 divide-x rtl:divide-x-reverse divide-[#2DD4BF]/20 border-t border-[#2DD4BF]/20 pt-4 md:border-t-0 md:pt-0">
                <div className="pe-4 md:px-4">
                  <div className="font-editorial text-4xl font-semibold tabular-nums text-[#F7F8FC]">
                    {record.totalReviews}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-[#C9D3E3]">
                    {t.peerReview.verifiedReviewsLabel}
                  </div>
                </div>
                {record.breakdown.map((item) => (
                  <div key={item.year} className="px-4">
                    <div className="font-editorial text-4xl font-semibold tabular-nums text-[#2DD4BF]">
                      {item.count}
                    </div>
                    <div className="mt-0.5 font-mono-data text-[11px] text-[#C9D3E3]">
                      {t.peerReview.yearPrefix} {item.year}
                    </div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Six Research Themes */}
      <section aria-labelledby="themes-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-4">
          <h2
            id="themes-heading"
            className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
          >
            {t.pillarsHeading}
          </h2>
          <span className="text-xs text-[#64748B] dark:text-slate-400">{t.pillarsHint}</span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {t.themes.map((theme) => {
            const count = publications.filter((p) => p.themeId === theme.id).length;
            const active = selectedTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectThemeAndJump(theme.id)}
                className={`flex flex-col justify-between rounded-lg border p-5 text-start transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'border-[#0A192F] dark:border-[#2DD4BF] bg-[#FFFFFF] dark:bg-[#162235]'
                    : 'border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] hover:border-[#0D9488]/70 dark:hover:border-[#2DD4BF]/60'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
                    <span className="font-mono-data text-[#0D9488] dark:text-[#2DD4BF]">
                      {t.domainPrefix} 0{theme.id + 1}
                    </span>
                    <span className="font-mono-data font-semibold text-[#0A192F] dark:text-[#F1F5F9]">
                      {count} {t.worksWord}
                    </span>
                  </div>
                  <h3 className="font-editorial mt-2 text-xl font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9]">
                    {theme.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                    {theme.description}
                  </p>
                </div>
                <span className="mt-4 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF]">
                  {active ? t.activeFilterClear : t.filterAction}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Most Cited Works + Registered IP & Service — 100% Localized */}
      <section className="grid grid-cols-1 gap-10 border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              {t.topCitedHeading}
            </h2>
            <a
              href="https://scholar.google.com/citations?user=puCflo4AAAAJ&hl=en"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 whitespace-nowrap"
            >
              {t.scholarLink}
            </a>
          </div>

          <div className="mt-5 divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] border-t border-b border-[#DCE3EF] dark:border-[#1B2A42]">
            {topCited.map((paper) => {
              const barWidth = Math.round((paper.citations / maxCitations) * 100);
              return (
                <article key={paper.doi} className="py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
                    <span className="font-mono-data font-semibold text-[#0F766E] dark:text-emerald-400">
                      {paper.citations} {t.citationsUnit}
                    </span>
                    <span className="font-mono-data">{paper.year}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9]">
                    {paper.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#475569] dark:text-slate-400">{paper.venue}</p>
                  <div className="mt-2.5 flex items-center gap-4">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-[#E8EEF7] dark:bg-[#1E2C40]">
                      <div
                        className="h-full rounded-full bg-[#0A192F] dark:bg-[#2DD4BF]"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <a
                      href={`https://doi.org/${paper.doi}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono-data text-xs font-medium text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      <span>{t.doiBtn}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-10">
          <div className="rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/80 dark:bg-[#0D1526] p-6">
            <h2 className="font-editorial text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              {t.ipHeading}
            </h2>
            <div className="mt-4 divide-y divide-[#DCE3EF] dark:divide-[#1B2A42]">
              {ipRecords.map((ip) => (
                <div key={ip.issueNumber} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center gap-2 text-xs text-[#64748B] dark:text-slate-400">
                    <span className="font-mono-data font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                      {ip.issueNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{ip.date}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    {ip.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                    {t.inventorsLabel} {ip.inventors}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-editorial text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              {t.serviceHeading}
            </h2>
            <dl className="mt-4 divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] border-t border-b border-[#DCE3EF] dark:border-[#1B2A42]">
              {t.serviceItems.map((svc) => (
                <div key={svc.event} className="py-3.5">
                  <dt className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {svc.role}
                    </span>
                    <span className="font-mono-data text-[#0D9488] dark:text-[#2DD4BF]">
                      {svc.period}
                    </span>
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[#0A192F] dark:text-sky-300">
                    {svc.event}
                  </dd>
                  <dd className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                    {svc.detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Complete Interactive Publication Archive — 100% Localized with Sort & Filters */}
      <section
        id="publication-archive"
        aria-labelledby="archive-heading"
        className="scroll-mt-24 border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-12"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <h2
              id="archive-heading"
              className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
            >
              {t.archiveHeading}
            </h2>
            <p className="mt-1 text-sm text-[#475569] dark:text-slate-400">{t.archiveLead}</p>
            <div className="mt-2.5 inline-flex flex-wrap items-center gap-2 rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/70 dark:bg-[#0D1526] px-3 py-1.5 text-xs text-[#334155] dark:text-slate-200">
              <Database className="h-3.5 w-3.5 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" aria-hidden="true" />
              <span className="font-medium">{t.datasetLine}</span>
              <a
                href={RESEARCH_DATASETS[0].url}
                target="_blank"
                rel="noreferrer"
                dir="ltr"
                className="inline-flex items-center gap-0.5 font-mono-data text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline underline-offset-4"
              >
                <span>Zenodo</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
          <span className="font-mono-data text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {t.showingPrefix} {filteredPublications.length} {t.ofWord} {publications.length}
            {selectedYear !== null ? ` · ${t.yearFilterPrefix} ${selectedYear}` : ''}
          </span>
        </div>

        {/* Filter, Sort & Search Bar — Touch-Swipe Rails on Mobile */}
        <div className="no-print mt-6 space-y-3 rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-3.5 sm:p-5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <button
              type="button"
              onClick={() => setSelectedTheme(-1)}
              className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                selectedTheme < 0
                  ? 'bg-[#0A192F] dark:bg-[#F1F5F9] text-[#FFFFFF] dark:text-[#060A14]'
                  : 'bg-[#EEF2F8] dark:bg-[#192536] text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
              }`}
            >
              {t.allDomains} ({publications.length})
            </button>
            {t.themes.map((theme) => {
              const count = publications.filter((p) => p.themeId === theme.id).length;
              const active = selectedTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setSelectedTheme(active ? -1 : theme.id)}
                  className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0A192F] dark:bg-[#2DD4BF] text-[#FFFFFF] dark:text-[#060A14]'
                      : 'bg-[#EEF2F8] dark:bg-[#192536] text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {theme.shortTitle} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-3 border-t border-[#E8EEF7] dark:border-[#1B2A42] pt-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2">
              <div className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1 rounded-md bg-[#EEF2F8] dark:bg-[#060A14] p-1">
                {(['all', '2025-2026', '2023-2024', '2021-2022', '2015-2020'] as const).map(
                  (era) => (
                    <button
                      key={era}
                      type="button"
                      onClick={() => {
                        setSelectedYear(null);
                        setEraFilter(era);
                      }}
                      className={`shrink-0 rounded px-2.5 py-1 font-mono-data text-xs whitespace-nowrap transition-colors cursor-pointer ${
                        selectedYear === null && eraFilter === era
                          ? 'bg-[#FFFFFF] dark:bg-[#1B2A40] text-[#0F172A] dark:text-[#F1F5F9] shadow-xs font-medium'
                          : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A]'
                      }`}
                    >
                      {era === 'all' ? t.allYears : era}
                    </button>
                  )
                )}
              </div>

              <div className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1 rounded-md bg-[#EEF2F8] dark:bg-[#060A14] p-1">
                {(['all', 'journal', 'conference', 'book_chapter', 'preprint'] as const).map(
                  (vt) => (
                    <button
                      key={vt}
                      type="button"
                      onClick={() => setVenueFilter(vt)}
                      className={`shrink-0 rounded px-2.5 py-1 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                        venueFilter === vt
                          ? 'bg-[#FFFFFF] dark:bg-[#1B2A40] text-[#0F172A] dark:text-[#F1F5F9] shadow-xs font-medium'
                          : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A]'
                      }`}
                    >
                      {vt === 'all' ? t.allTypes : t.venueLabels[vt]}
                    </button>
                  )
                )}
              </div>

              <div className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1 rounded-md bg-[#EEF2F8] dark:bg-[#060A14] p-1">
                {(
                  [
                    { id: 'all', label: t.allRoles },
                    { id: 'first', label: `${t.firstRole} (${roleCounts.first})` },
                    { id: 'senior', label: `${t.seniorRole} (${roleCounts.senior})` },
                  ] as const
                ).map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setRoleFilter(role.id)}
                    className={`shrink-0 rounded px-2.5 py-1 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                      roleFilter === role.id
                        ? 'bg-[#FFFFFF] dark:bg-[#1B2A40] text-[#0F172A] dark:text-[#F1F5F9] shadow-xs font-medium'
                        : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A]'
                    }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2 xl:flex-nowrap">
              {/* Sort Selector */}
              <div
                role="group"
                aria-label={t.sortLabel}
                className="inline-flex max-w-full overflow-x-auto no-scrollbar items-center gap-1 rounded-md bg-[#EEF2F8] dark:bg-[#060A14] p-1"
              >
                {(
                  [
                    { id: 'newest', label: t.sortNewest },
                    { id: 'oldest', label: t.sortOldest },
                    { id: 'citations', label: t.sortCited },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSortBy(opt.id)}
                    className={`flex-1 sm:flex-initial shrink-0 rounded px-2.5 py-1 text-xs whitespace-nowrap transition-colors cursor-pointer ${
                      sortBy === opt.id
                        ? 'bg-[#FFFFFF] dark:bg-[#1B2A40] text-[#0A192F] dark:text-[#2DD4BF] shadow-xs font-semibold'
                        : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Search Input (16px on mobile prevents iOS Safari forced viewport zoom) */}
              <div className="relative w-full sm:w-60">
                <Search
                  className="pointer-events-none absolute start-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#64748B]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] py-2 sm:py-1.5 ps-8 pe-7 text-base sm:text-xs text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#64748B] focus:border-[#0A192F] dark:focus:border-[#2DD4BF] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label={t.clearSearch}
                    className="absolute end-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {hasFilters && (
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#0D9488] dark:text-[#2DD4BF] font-mono-data">
                {selectedYear !== null ? `${t.chartFilteredPrefix} ${selectedYear}` : ''}
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedTheme(-1);
                  setSelectedYear(null);
                  setEraFilter('all');
                  setVenueFilter('all');
                  setRoleFilter('all');
                  setSortBy('newest');
                  setQuery('');
                }}
                className="font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 cursor-pointer"
              >
                {t.resetFilters}
              </button>
            </div>
          )}
        </div>

        {/* Publications Ledger — 100% Localized */}
        <div className="mt-6 divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] border-t border-b border-[#DCE3EF] dark:border-[#1B2A42]">
          {filteredPublications.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#475569] dark:text-slate-400">
              {t.emptyArchive}
            </div>
          ) : (
            filteredPublications.map((pub) => {
              const theme = t.themes[pub.themeId];
              const isCopied = copiedId === pub.id;
              return (
                <article
                  key={pub.id}
                  className="grid grid-cols-1 gap-3 px-2 py-5 transition-colors duration-150 hover:bg-[#EEF2F8]/60 dark:hover:bg-[#0D1526]/80 md:grid-cols-12 md:items-start"
                >
                  <div className="md:col-span-2 flex items-center gap-2 md:block">
                    <span className="font-mono-data text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {pub.year}
                    </span>
                    <div className="text-xs text-[#64748B] dark:text-slate-400 md:mt-0.5">
                      {t.venueLabels[pub.venueType]}
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#64748B] dark:text-slate-400">
                      <span>{theme?.shortTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#0D9488] dark:text-[#2DD4BF]">
                        {t.roleLabels[pub.authorshipRole]}
                      </span>
                      {pub.publisher && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#0A192F] dark:text-sky-300">
                            {pub.publisher}
                          </span>
                        </>
                      )}
                      {pub.citations && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-data font-medium text-[#0F766E] dark:text-emerald-400">
                            {pub.citations} {t.citationsUnit}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="mt-1 text-[15px] font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9]">
                      {pub.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                      {pub.authors.map((author, idx) => (
                        <span key={`${pub.id}-author-${idx}`}>
                          {idx > 0 ? (lang === 'ar' ? '، ' : ', ') : ''}
                          {isAyaAuthor(author) ? (
                            <strong className="font-semibold text-[#0A192F] dark:text-[#F1F5F9]">
                              {author}
                            </strong>
                          ) : (
                            author
                          )}
                        </span>
                      ))}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
                      {pub.venue}
                    </p>
                  </div>

                  <div className="no-print md:col-span-3 flex flex-wrap items-center gap-2 md:justify-end">
                    <button
                      type="button"
                      onClick={() => setCitePub(pub)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#0D9488]/35 dark:border-[#2DD4BF]/35 bg-[#F7F8FC] dark:bg-[#060A14] px-3 py-1.5 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:bg-[#0D9488] hover:text-white dark:hover:bg-[#2DD4BF] dark:hover:text-[#060A14] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <BookMarked className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{citeUi.openCiteBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleCopyCitation(pub)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-3 py-1.5 text-xs font-medium text-[#334155] dark:text-slate-300 hover:border-[#0A192F] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {isCopied ? (
                        <>
                          <Check
                            className="h-3.5 w-3.5 text-[#0F766E] dark:text-emerald-400"
                            aria-hidden="true"
                          />
                          <span>{t.bibtexCopied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.bibtexBtn}</span>
                        </>
                      )}
                    </button>

                    {pub.doi && (
                      <a
                        href={`https://doi.org/${pub.doi}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-[#0A192F]/25 dark:border-[#2DD4BF]/30 bg-[#0A192F]/5 dark:bg-[#2DD4BF]/10 px-3 py-1.5 font-mono-data text-xs font-medium text-[#0A192F] dark:text-[#2DD4BF] hover:bg-[#0A192F] hover:text-[#FFFFFF] dark:hover:bg-[#2DD4BF] dark:hover:text-[#060A14] transition-colors whitespace-nowrap"
                      >
                        <span>{t.doiBtn}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>

      <CitationModal
        lang={lang}
        publication={citePub}
        onClose={() => setCitePub(null)}
      />
    </div>
  );
}
