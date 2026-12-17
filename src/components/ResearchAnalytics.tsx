import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { getLocalizedPublications } from '../data/localizedRecords';
import { OPENALEX_METRICS } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';
import { computeAuthorshipByEra, computePublisherBreakdown } from '../utils/researchLogic';
import { LUXURY_SPRING } from './MotionPrimitives';

interface ResearchAnalyticsProps {
  lang: Language;
  selectedYear: number | null;
  selectedTheme: number;
  onSelectYear: (year: number | null) => void;
  onSelectTheme: (themeId: number) => void;
}

type ChartMode = 'publications' | 'citations' | 'leadership';

const PUB_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];

const THEME_SWATCHES = ['#0A192F', '#0D9488', '#B8863B', '#1D4ED8', '#0F766E', '#64748B'];

export function ResearchAnalytics({
  lang,
  selectedYear,
  selectedTheme,
  onSelectYear,
  onSelectTheme,
}: ResearchAnalyticsProps) {
  const [chartMode, setChartMode] = useState<ChartMode>('publications');
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);
  const [hoveredCiteYear, setHoveredCiteYear] = useState<number | null>(null);

  const t = TRANSLATIONS[lang].research.analytics;
  const localizedThemes = TRANSLATIONS[lang].research.themes;
  const publications = useMemo(() => getLocalizedPublications(lang), [lang]);

  const yearlyData = useMemo(() => {
    return PUB_YEARS.map((year) => {
      const items = publications.filter((p) => p.year === year);
      const publishers = Array.from(
        new Set(items.map((p) => p.publisher).filter(Boolean) as string[])
      );
      return {
        year,
        count: items.length,
        publishers,
      };
    });
  }, [publications]);

  const maxPubCount = useMemo(
    () => Math.max(...yearlyData.map((d) => d.count), 1),
    [yearlyData]
  );

  const maxCitationCount = useMemo(
    () => Math.max(...OPENALEX_METRICS.annualCitations.map((d) => d.citations), 1),
    []
  );

  const themeBreakdown = useMemo(() => {
    const total = publications.length || 1;
    return localizedThemes.map((theme, idx) => {
      const count = publications.filter((p) => p.themeId === theme.id).length;
      return {
        ...theme,
        count,
        percent: Math.round((count / total) * 100),
        color: THEME_SWATCHES[idx % THEME_SWATCHES.length],
      };
    });
  }, [localizedThemes, publications]);

  const authorshipCounts = useMemo(() => {
    const first = publications.filter((p) => p.authorshipRole === 'first').length;
    const senior = publications.filter((p) => p.authorshipRole === 'senior').length;
    const coauthor = publications.filter((p) => p.authorshipRole === 'coauthor').length;
    return { first, senior, coauthor };
  }, [publications]);

  const authorshipByEra = useMemo(
    () => computeAuthorshipByEra(publications),
    [publications]
  );

  const publisherBreakdown = useMemo(
    () => computePublisherBreakdown(publications, lang).slice(0, 6),
    [publications, lang]
  );

  const activePubDatum = useMemo(() => {
    const targetYear = hoveredYear ?? selectedYear;
    if (targetYear === null) return null;
    return yearlyData.find((d) => d.year === targetYear) ?? null;
  }, [hoveredYear, selectedYear, yearlyData]);

  const activeCiteDatum = useMemo(() => {
    if (hoveredCiteYear === null) return null;
    return OPENALEX_METRICS.annualCitations.find((d) => d.year === hoveredCiteYear) ?? null;
  }, [hoveredCiteYear]);

  const chartW = 560;
  const chartH = 204;
  const padTop = 26;
  const padBottom = 30;
  const padX = 18;
  const plotH = chartH - padTop - padBottom;

  const pubStepX = (chartW - padX * 2) / yearlyData.length;
  const pubBarW = Math.min(24, pubStepX * 0.56);

  const citeData = OPENALEX_METRICS.annualCitations;
  const citeStepX = (chartW - padX * 2) / citeData.length;
  const citeBarW = Math.min(28, citeStepX * 0.52);

  const citeLinePoints = citeData
    .map((d, i) => {
      const cx = padX + i * citeStepX + citeStepX / 2;
      const y = padTop + plotH - (d.citations / maxCitationCount) * plotH;
      return `${cx},${y}`;
    })
    .join(' ');

  const maxEraTotal = useMemo(
    () => Math.max(...authorshipByEra.map((e) => e.total), 1),
    [authorshipByEra]
  );

  return (
    <section
      aria-labelledby="analytics-heading"
      className="archival-plate rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 sm:p-8"
    >
      {/* Header + 3-Tab Analytical Mode Switcher */}
      <div className="flex flex-col gap-4 border-b border-[#E8EEF7] dark:border-[#1B2A42] pb-5 xl:flex-row xl:items-end xl:justify-between">
        <div className="min-w-0">
          <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            {t.eyebrow}
          </p>
          <h2
            id="analytics-heading"
            className="font-editorial mt-1.5 text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9] sm:text-[1.85rem]"
          >
            {t.title}
          </h2>
        </div>

        <div
          role="tablist"
          aria-label={t.title}
          className="no-print inline-flex max-w-full overflow-x-auto no-scrollbar shrink-0 flex-nowrap items-center gap-1 self-start rounded-lg bg-[#EEF2F8] dark:bg-[#060A14] p-1 xl:self-auto"
        >
          {(
            [
              { id: 'publications', label: t.tabPubs },
              { id: 'citations', label: t.tabCites },
              { id: 'leadership', label: t.tabLeadership },
            ] as const
          ).map((tab) => {
            const active = chartMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setChartMode(tab.id)}
                className={`relative z-10 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0A192F] dark:text-[#060A14]'
                    : 'text-[#64748B] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="research-analytics-tab"
                    transition={LUXURY_SPRING}
                    className="absolute inset-0 -z-10 rounded-md bg-[#FFFFFF] dark:bg-[#2DD4BF] shadow-xs"
                  />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cross-Database Verification Ribbon — 100% Localized */}
      <div className="mt-5 grid grid-cols-2 gap-4 border-b border-[#E8EEF7] dark:border-[#1B2A42] pb-5 sm:grid-cols-4">
        <div>
          <div className="font-editorial text-3xl font-semibold tabular-nums text-[#0A192F] dark:text-[#F1F5F9]">
            {OPENALEX_METRICS.scholarTotalCitations}
          </div>
          <div className="text-[11px] font-medium text-[#334155] dark:text-slate-300">
            {t.scholarLabel}
          </div>
          <div className="font-mono-data text-[10px] text-[#64748B] dark:text-slate-400">
            {t.hIndexPrefix} {OPENALEX_METRICS.scholarHIndex}
          </div>
        </div>
        <div>
          <div className="font-editorial text-3xl font-semibold tabular-nums text-[#0A192F] dark:text-[#F1F5F9]">
            {OPENALEX_METRICS.totalCitations}
          </div>
          <div className="text-[11px] font-medium text-[#334155] dark:text-slate-300">
            {t.openAlexLabel}
          </div>
          <div className="font-mono-data text-[10px] text-[#64748B] dark:text-slate-400">
            {t.openAlexSub}
          </div>
        </div>
        <div>
          <div className="font-editorial text-3xl font-semibold tabular-nums text-[#0F766E] dark:text-emerald-400">
            {OPENALEX_METRICS.twoYearMeanCitedness.toFixed(2)}
          </div>
          <div className="text-[11px] font-medium text-[#334155] dark:text-slate-300">
            {t.meanCitednessLabel}
          </div>
          <div className="font-mono-data text-[10px] text-[#64748B] dark:text-slate-400">
            {t.meanCitednessSub}
          </div>
        </div>
        <div>
          <div className="font-editorial text-3xl font-semibold tabular-nums text-[#0D9488] dark:text-[#2DD4BF]">
            {authorshipCounts.first} / {authorshipCounts.senior}
          </div>
          <div className="text-[11px] font-medium text-[#334155] dark:text-slate-300">
            {t.authorshipLabel}
          </div>
          <div className="font-mono-data text-[10px] text-[#64748B] dark:text-slate-400">
            +{authorshipCounts.coauthor} {t.authorshipSub}
          </div>
        </div>
      </div>

      {/* Main Split: Interactive Analytical Panel + Domain Share Ledger */}
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          {chartMode === 'publications' && (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2 min-h-[24px]">
                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {t.annualPubsTitle} ({publications.length})
                </span>
                {activePubDatum ? (
                  <span className="font-mono-data text-xs text-[#0D9488] dark:text-[#2DD4BF]">
                    {activePubDatum.year} · {activePubDatum.count}{' '}
                    {activePubDatum.count === 1 ? t.workSingular : t.workPlural}
                    {activePubDatum.publishers.length > 0
                      ? ` · ${activePubDatum.publishers.slice(0, 2).join(lang === 'ar' ? '، ' : ', ')}`
                      : ''}
                  </span>
                ) : (
                  <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                    {t.peakHint}
                  </span>
                )}
              </div>

              <div
                dir="ltr"
                className="mt-3 rounded-lg border border-[#E8EEF7] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] p-3 sm:p-4"
              >
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  role="img"
                  aria-label={t.annualPubsTitle}
                  className="w-full h-auto overflow-visible"
                >
                  <defs>
                    <linearGradient id="pubBarGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0D9488" />
                      <stop offset="100%" stopColor="#0A192F" />
                    </linearGradient>
                    <linearGradient id="pubBarActiveGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#E5C17B" />
                      <stop offset="100%" stopColor="#0D9488" />
                    </linearGradient>
                  </defs>
                  {[0, 2, 4, 6, 8].map((tick) => {
                    if (tick > maxPubCount) return null;
                    const y = padTop + plotH - (tick / maxPubCount) * plotH;
                    return (
                      <line
                        key={tick}
                        x1={padX}
                        x2={chartW - padX}
                        y1={y}
                        y2={y}
                        stroke="currentColor"
                        className="text-[#DCE3EF] dark:text-[#1E2C40]"
                        strokeWidth="1"
                        strokeDasharray={tick === 0 ? undefined : '2 3'}
                      />
                    );
                  })}

                  {yearlyData.map((d, i) => {
                    const centerX = padX + i * pubStepX + pubStepX / 2;
                    const barH = d.count > 0 ? Math.max(6, (d.count / maxPubCount) * plotH) : 2;
                    const y = padTop + plotH - barH;
                    const isSelected = selectedYear === d.year;
                    const isHovered = hoveredYear === d.year;
                    const isInteractive = d.count > 0;

                    return (
                      <g
                        key={d.year}
                        role={isInteractive ? 'button' : undefined}
                        tabIndex={isInteractive ? 0 : undefined}
                        aria-label={`${d.year}: ${d.count}`}
                        aria-pressed={isSelected}
                        onMouseEnter={() => isInteractive && setHoveredYear(d.year)}
                        onMouseLeave={() => setHoveredYear(null)}
                        onFocus={() => isInteractive && setHoveredYear(d.year)}
                        onBlur={() => setHoveredYear(null)}
                        onClick={() => {
                          if (!isInteractive) return;
                          onSelectYear(isSelected ? null : d.year);
                        }}
                        onKeyDown={(e) => {
                          if (!isInteractive) return;
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            onSelectYear(isSelected ? null : d.year);
                          }
                        }}
                        className={isInteractive ? 'cursor-pointer focus:outline-none' : ''}
                      >
                        <rect
                          x={centerX - pubStepX / 2}
                          y={padTop}
                          width={pubStepX}
                          height={plotH + padBottom}
                          fill="transparent"
                        />
                        <motion.rect
                          x={centerX - pubBarW / 2}
                          initial={{ y: padTop + plotH, height: 0 }}
                          animate={{ y, height: barH }}
                          transition={{ duration: 0.48, delay: i * 0.025, ease: [0.16, 1, 0.3, 1] }}
                          width={pubBarW}
                          rx={4}
                          fill={
                            d.count === 0
                              ? undefined
                              : isSelected || isHovered
                                ? 'url(#pubBarActiveGrad)'
                                : 'url(#pubBarGrad)'
                          }
                          className={`transition-opacity duration-150 ${
                            d.count === 0 ? 'fill-[#DCE3EF] dark:fill-[#1E2C40]' : 'opacity-90 hover:opacity-100'
                          }`}
                        />
                        {d.count > 0 && (
                          <text
                            x={centerX}
                            y={y - 6}
                            textAnchor="middle"
                            className={`font-mono-data text-[10px] font-semibold transition-colors ${
                              isSelected || isHovered
                                ? 'fill-[#0D9488] dark:fill-[#2DD4BF]'
                                : 'fill-[#334155] dark:fill-slate-300'
                            }`}
                          >
                            {d.count}
                          </text>
                        )}
                        <text
                          x={centerX}
                          y={chartH - 8}
                          textAnchor="middle"
                          className={`font-mono-data text-[10px] ${
                            isSelected
                              ? 'fill-[#0F172A] dark:fill-[#F1F5F9] font-semibold'
                              : 'fill-[#64748B] dark:fill-slate-400'
                          }`}
                        >
                          {String(d.year).slice(-2)}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className="mt-2 flex items-center justify-between text-[11px] text-[#64748B] dark:text-slate-400"
                >
                  <span>{t.yearsFoot}</span>
                  {selectedYear !== null && (
                    <button
                      type="button"
                      onClick={() => onSelectYear(null)}
                      className="font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 cursor-pointer"
                    >
                      {t.clearYearFilter} ({selectedYear})
                    </button>
                  )}
                </div>
              </div>
            </>
          )}

          {chartMode === 'citations' && (
            <>
              <div className="flex flex-wrap items-baseline justify-between gap-2 min-h-[24px]">
                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {t.annualCitesTitle}
                </span>
                {activeCiteDatum ? (
                  <span className="font-mono-data text-xs text-[#0D9488] dark:text-[#2DD4BF]">
                    {activeCiteDatum.year} · {activeCiteDatum.citations} {t.citationsWord}{' '}
                    {activeCiteDatum.year === 2026 ? t.partialYear : ''}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-[#0F766E] dark:text-emerald-400">
                    {t.citesSurge}
                  </span>
                )}
              </div>

              <div
                dir="ltr"
                className="mt-3 rounded-lg border border-[#E8EEF7] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] p-3 sm:p-4"
              >
                <svg
                  viewBox={`0 0 ${chartW} ${chartH}`}
                  role="img"
                  aria-label={t.annualCitesTitle}
                  className="w-full h-auto overflow-visible"
                >
                  {[0, 20, 40, 60].map((tick) => {
                    const y = padTop + plotH - (tick / maxCitationCount) * plotH;
                    return (
                      <line
                        key={tick}
                        x1={padX}
                        x2={chartW - padX}
                        y1={y}
                        y2={y}
                        stroke="currentColor"
                        className="text-[#DCE3EF] dark:text-[#1E2C40]"
                        strokeWidth="1"
                        strokeDasharray={tick === 0 ? undefined : '2 3'}
                      />
                    );
                  })}

                  {citeData.map((d, i) => {
                    const centerX = padX + i * citeStepX + citeStepX / 2;
                    const barH =
                      d.citations > 0 ? Math.max(5, (d.citations / maxCitationCount) * plotH) : 2;
                    const y = padTop + plotH - barH;
                    const isHovered = hoveredCiteYear === d.year;
                    const isPeak = d.year === 2025;

                    return (
                      <g
                        key={d.year}
                        onMouseEnter={() => setHoveredCiteYear(d.year)}
                        onMouseLeave={() => setHoveredCiteYear(null)}
                        className="cursor-default"
                      >
                        <rect
                          x={centerX - citeStepX / 2}
                          y={padTop}
                          width={citeStepX}
                          height={plotH + padBottom}
                          fill="transparent"
                        />
                        <motion.rect
                          x={centerX - citeBarW / 2}
                          initial={{ y: padTop + plotH, height: 0 }}
                          animate={{ y, height: barH }}
                          transition={{ duration: 0.48, delay: i * 0.03, ease: [0.16, 1, 0.3, 1] }}
                          width={citeBarW}
                          rx={2}
                          className={`transition-colors duration-150 ${
                            isHovered || isPeak
                              ? 'fill-[#0D9488] dark:fill-[#2DD4BF]'
                              : 'fill-[#0A192F]/85 dark:fill-[#5E86B8]/80'
                          }`}
                        />
                        <text
                          x={centerX}
                          y={y - 7}
                          textAnchor="middle"
                          className={`font-mono-data text-[10px] font-semibold ${
                            isHovered || isPeak
                              ? 'fill-[#0D9488] dark:fill-[#2DD4BF]'
                              : 'fill-[#334155] dark:fill-slate-300'
                          }`}
                        >
                          {d.citations}
                        </text>
                        <text
                          x={centerX}
                          y={chartH - 8}
                          textAnchor="middle"
                          className="font-mono-data text-[10px] fill-[#64748B] dark:fill-slate-400"
                        >
                          {String(d.year).slice(-2)}
                        </text>
                      </g>
                    );
                  })}

                  <polyline
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="text-[#0D9488]/70 dark:text-[#2DD4BF]/75 pointer-events-none"
                    points={citeLinePoints}
                  />
                </svg>

                <div
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                  className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#64748B] dark:text-slate-400"
                >
                  <span>{t.openAlexSource}</span>
                  <a
                    href={OPENALEX_METRICS.authorUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4"
                  >
                    <span>{t.verifyOpenAlex}</span>
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </>
          )}

          {chartMode === 'leadership' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {t.eraTitle}
                </span>
                <span className="text-[11px] text-[#64748B] dark:text-slate-400">
                  {t.eraHint}
                </span>
              </div>

              <div className="rounded-lg border border-[#E8EEF7] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] p-4 space-y-3.5">
                {authorshipByEra.map((row) => (
                  <div key={row.era} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-mono-data font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                        {row.era}
                      </span>
                      <span className="font-mono-data text-[#64748B] dark:text-slate-400">
                        {row.total} {row.total === 1 ? t.workSingular : t.workPlural}
                      </span>
                    </div>
                    <div className="flex h-2.5 w-full overflow-hidden rounded-sm bg-[#E8EEF7] dark:bg-[#1E2C40]">
                      {row.first > 0 && (
                        <div
                          title={`${t.firstAuthorLabel}: ${row.first}`}
                          style={{ width: `${(row.first / maxEraTotal) * 100}%` }}
                          className="h-full bg-[#0D9488] dark:bg-[#2DD4BF]"
                        />
                      )}
                      {row.senior > 0 && (
                        <div
                          title={`${t.seniorAuthorLabel}: ${row.senior}`}
                          style={{ width: `${(row.senior / maxEraTotal) * 100}%` }}
                          className="h-full bg-[#0A192F] dark:bg-[#5E86B8]"
                        />
                      )}
                      {row.coauthor > 0 && (
                        <div
                          title={`${t.coAuthorLabel}: ${row.coauthor}`}
                          style={{ width: `${(row.coauthor / maxEraTotal) * 100}%` }}
                          className="h-full bg-[#0F766E] dark:bg-emerald-500"
                        />
                      )}
                    </div>
                  </div>
                ))}

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#E8EEF7] dark:border-[#1B2A42] pt-3 text-[11px] text-[#475569] dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-[2px] bg-[#0D9488] dark:bg-[#2DD4BF]" />
                    <span>{t.firstAuthorLabel} ({authorshipCounts.first})</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-[2px] bg-[#0A192F] dark:bg-[#5E86B8]" />
                    <span>{t.seniorAuthorLabel} ({authorshipCounts.senior})</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-[2px] bg-[#0F766E] dark:bg-emerald-500" />
                    <span>{t.coAuthorLabel} ({authorshipCounts.coauthor})</span>
                  </span>
                </div>
              </div>

              <div className="rounded-lg border border-[#E8EEF7] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] p-4">
                <p className="text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {t.publishersTitle}
                </p>
                <ul className="mt-3 divide-y divide-[#E8EEF7] dark:divide-[#1B2A42]">
                  {publisherBreakdown.map((pub) => (
                    <li
                      key={pub.name}
                      className="flex items-center justify-between gap-3 py-2 text-xs"
                    >
                      <span className="truncate text-[#334155] dark:text-slate-300">
                        {pub.name}
                      </span>
                      <span className="font-mono-data shrink-0 text-[11px] font-semibold text-[#0A192F] dark:text-[#2DD4BF]">
                        {pub.count} {t.publishersCountSuffix} · {pub.percent}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Proportional Research Theme Share Ledger */}
        <div className="lg:col-span-5">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              {t.domainShareTitle}
            </span>
            <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
              {t.domainsCount}
            </span>
          </div>

          <div className="mt-3 flex h-3 w-full overflow-hidden rounded-sm bg-[#E8EEF7] dark:bg-[#1E2C40]">
            {themeBreakdown.map((item) => {
              const isSelected = selectedTheme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={`${item.shortTitle}: ${item.count} (${item.percent}%)`}
                  aria-label={`${item.shortTitle}: ${item.count}`}
                  onClick={() => onSelectTheme(isSelected ? -1 : item.id)}
                  style={{
                    width: `${(item.count / publications.length) * 100}%`,
                    backgroundColor: item.color,
                    opacity: selectedTheme >= 0 && !isSelected ? 0.35 : 1,
                  }}
                  className="h-full transition-opacity duration-150 cursor-pointer border-e border-[#F7F8FC] dark:border-[#060A14] last:border-e-0"
                />
              );
            })}
          </div>

          <ul className="mt-4 divide-y divide-[#E8EEF7] dark:divide-[#1B2A42] border-t border-b border-[#E8EEF7] dark:border-[#1B2A42]">
            {themeBreakdown.map((item) => {
              const isSelected = selectedTheme === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onSelectTheme(isSelected ? -1 : item.id)}
                    className={`flex w-full items-center justify-between gap-3 py-2.5 text-start text-xs transition-colors cursor-pointer ${
                      isSelected
                        ? 'text-[#0A192F] dark:text-[#2DD4BF] font-semibold'
                        : 'text-[#334155] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.shortTitle}</span>
                    </span>
                    <span className="font-mono-data shrink-0 text-[11px] text-[#64748B] dark:text-slate-400">
                      {item.count} · {item.percent}%
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
