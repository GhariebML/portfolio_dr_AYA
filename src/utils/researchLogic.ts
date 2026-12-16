import { formatBibTeX, type AuthorshipRole, type Publication, type VenueType } from '../data/portfolioData';
import type { Language } from '../data/translations';

export type EraFilter = 'all' | '2025-2026' | '2023-2024' | '2021-2022' | '2015-2020';
export type PublicationSort = 'newest' | 'oldest' | 'citations';

export interface PublicationFilterState {
  selectedTheme: number;
  selectedYear: number | null;
  eraFilter: EraFilter;
  venueFilter: VenueType | 'all';
  roleFilter: AuthorshipRole | 'all';
  query: string;
  sortBy: PublicationSort;
}

export interface EraAuthorshipDatum {
  era: string;
  first: number;
  senior: number;
  coauthor: number;
  total: number;
}

export interface PublisherCount {
  name: string;
  count: number;
  percent: number;
}

export function isAyaAuthor(name: string): boolean {
  const lower = name.toLowerCase();
  return (
    lower.includes('aya hossam') ||
    lower.includes('aya hosam') ||
    name.includes('آية حسام')
  );
}

export function filterAndSortPublications(
  publications: Publication[],
  filters: PublicationFilterState
): Publication[] {
  const q = filters.query.trim().toLowerCase();

  const filtered = publications.filter((pub) => {
    if (filters.selectedTheme >= 0 && pub.themeId !== filters.selectedTheme) return false;
    if (filters.selectedYear !== null && pub.year !== filters.selectedYear) return false;
    if (filters.venueFilter !== 'all' && pub.venueType !== filters.venueFilter) return false;
    if (filters.roleFilter !== 'all' && pub.authorshipRole !== filters.roleFilter) return false;

    if (filters.selectedYear === null) {
      if (filters.eraFilter === '2025-2026' && (pub.year < 2025 || pub.year > 2026)) return false;
      if (filters.eraFilter === '2023-2024' && (pub.year < 2023 || pub.year > 2024)) return false;
      if (filters.eraFilter === '2021-2022' && (pub.year < 2021 || pub.year > 2022)) return false;
      if (filters.eraFilter === '2015-2020' && pub.year > 2020) return false;
    }

    if (q) {
      const hay =
        `${pub.title} ${pub.authors.join(' ')} ${pub.venue} ${pub.publisher ?? ''} ${pub.year} ${pub.doi ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });

  const sorted = [...filtered];
  if (filters.sortBy === 'oldest') {
    sorted.sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  } else if (filters.sortBy === 'citations') {
    sorted.sort(
      (a, b) =>
        (b.citations ?? 0) - (a.citations ?? 0) ||
        b.year - a.year ||
        a.id.localeCompare(b.id)
    );
  } else {
    sorted.sort((a, b) => b.year - a.year || a.id.localeCompare(b.id));
  }

  return sorted;
}

export function computeAuthorshipByEra(publications: Publication[]): EraAuthorshipDatum[] {
  const eras: { label: string; min: number; max: number }[] = [
    { label: '2015–18', min: 2015, max: 2018 },
    { label: '2019–20', min: 2019, max: 2020 },
    { label: '2021–22', min: 2021, max: 2022 },
    { label: '2023–24', min: 2023, max: 2024 },
    { label: '2025–26', min: 2025, max: 2026 },
  ];

  return eras.map(({ label, min, max }) => {
    const slice = publications.filter((p) => p.year >= min && p.year <= max);
    const first = slice.filter((p) => p.authorshipRole === 'first').length;
    const senior = slice.filter((p) => p.authorshipRole === 'senior').length;
    const coauthor = slice.filter((p) => p.authorshipRole === 'coauthor').length;
    return {
      era: label,
      first,
      senior,
      coauthor,
      total: slice.length,
    };
  });
}

export function computePublisherBreakdown(
  publications: Publication[],
  lang: Language
): PublisherCount[] {
  const fallbackLabel =
    lang === 'ar' ? 'دوريات جامعية وهندسية محكّمة' : 'Peer-Reviewed Academic Journals';
  const map = new Map<string, number>();

  for (const pub of publications) {
    const key = pub.publisher?.trim() || fallbackLabel;
    map.set(key, (map.get(key) ?? 0) + 1);
  }

  const total = publications.length || 1;
  return Array.from(map.entries())
    .map(([name, count]) => ({
      name,
      count,
      percent: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export function formatLocalizedCitation(pub: Publication, lang: Language): string {
  if (lang === 'en') {
    return formatBibTeX(pub);
  }
  const authors = pub.authors.join('، ');
  const doiPart = pub.doi ? ` المعرّف الرقمي: ${pub.doi}.` : '';
  return `${authors} (${pub.year}). «${pub.title}». ${pub.venue}.${doiPart}`;
}

export type CitationFormat = 'apa' | 'ieee' | 'bibtex';

export function formatPublicationCitation(
  pub: Publication,
  format: CitationFormat,
  lang: Language
): string {
  if (format === 'bibtex') {
    return formatBibTeX(pub);
  }

  if (format === 'ieee') {
    if (lang === 'ar') {
      const authors = pub.authors.join('، ');
      const doiPart = pub.doi ? `، المعرّف الرقمي: ${pub.doi}` : '';
      return `${authors}، «${pub.title}»، ${pub.venue}، ${pub.year}${doiPart}.`;
    }
    const authors = pub.authors.join(', ');
    const doiPart = pub.doi ? `, doi: ${pub.doi}` : '';
    return `${authors}, "${pub.title}," ${pub.venue}, ${pub.year}${doiPart}.`;
  }

  // APA format
  if (lang === 'ar') {
    const authors = pub.authors.join('، ');
    const doiPart = pub.doi ? ` https://doi.org/${pub.doi}` : '';
    return `${authors} (${pub.year}). ${pub.title}. ${pub.venue}.${doiPart}`;
  }
  const authors =
    pub.authors.length > 1
      ? `${pub.authors.slice(0, -1).join(', ')}, & ${pub.authors[pub.authors.length - 1]}`
      : pub.authors[0] ?? '';
  const doiPart = pub.doi ? ` https://doi.org/${pub.doi}` : '';
  return `${authors} (${pub.year}). ${pub.title}. ${pub.venue}.${doiPart}`;
}
