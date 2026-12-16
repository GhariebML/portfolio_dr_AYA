import { useState } from 'react';
import { Download, Menu, Search, X } from 'lucide-react';
import { PROFILE, type RoutePath } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface TopNavProps {
  lang: Language;
  currentPath: RoutePath;
  scrollProgress: number;
  onNavigate: (path: RoutePath) => void;
  onChangeLang: (lang: Language) => void;
  onOpenSearch: () => void;
}

const NAV_PATHS: Exclude<RoutePath, '/'>[] = [
  '/research',
  '/innovation',
  '/teaching',
  '/recognition',
  '/collaborate',
];

export function TopNav({
  lang,
  currentPath,
  scrollProgress,
  onNavigate,
  onChangeLang,
  onOpenSearch,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;
  const searchLabel = TRANSLATIONS[lang].enhancements.searchTrigger;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="no-print sticky top-0 z-40 glass-surface border-b border-[#DCE3EF]/85 dark:border-[#1B2A42]/90 shadow-[0_8px_28px_-18px_rgba(10,25,47,0.18)]">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-6 px-5 py-3 md:px-8">
        {/* Zone 1: Single-line editorial wordmark */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group inline-flex items-center gap-2 font-editorial text-xl font-semibold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] whitespace-nowrap shrink-0 hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#0D9488] to-[#E5C17B] shadow-[0_0_10px_rgba(13,148,136,0.45)]"
          />
          <span>{t.brand}</span>
        </a>

        {/* Zone 2: 5 concise single-line pill links */}
        <nav
          aria-label={t.primaryNavLabel}
          className="hidden md:flex items-center gap-1.5 rounded-full border border-[#DCE3EF]/80 dark:border-[#1B2A42] bg-[#EEF2F8]/65 dark:bg-[#09101E]/75 p-1 text-xs font-semibold text-[#475569] dark:text-slate-400"
        >
          {NAV_PATHS.map((path) => {
            const active = currentPath === path;
            return (
              <a
                key={path}
                href={`#${path}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, path)}
                className={`whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 transition-all duration-200 ${
                  active
                    ? 'bg-[#0A192F] dark:bg-[#2DD4BF]/15 text-[#FFFFFF] dark:text-[#2DD4BF] shadow-xs dark:ring-1 dark:ring-[#2DD4BF]/35'
                    : 'hover:bg-[#FFFFFF]/80 dark:hover:bg-[#0D1526] hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {t.links[path]}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quick Search + Primary Action + Mobile menu toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={searchLabel}
            title={searchLabel}
            className="inline-flex h-9 items-center gap-2 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF]/90 dark:bg-[#0D1526]/90 px-2.5 text-xs font-medium text-[#475569] dark:text-slate-300 transition-colors hover:border-[#0D9488] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] cursor-pointer"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">{searchLabel}</span>
            <kbd
              dir="ltr"
              className="hidden lg:inline-flex items-center rounded border border-[#DCE3EF] dark:border-[#243652] bg-[#F7F8FC] dark:bg-[#060A14] px-1.5 py-0.5 font-mono text-[10px] text-[#64748B] dark:text-slate-400"
            >
              Ctrl K
            </kbd>
          </button>

          <a
            href={PROFILE.cvHref}
            download="Aya-Hossam-CV.pdf"
            className="hidden sm:inline-flex items-center gap-2 rounded-md bg-[#0A192F] dark:bg-[#F1F5F9] px-4 py-2 text-xs font-medium text-[#FFFFFF] dark:text-[#060A14] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#061021] dark:hover:bg-[#E2E8F0]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] text-[#0F172A] dark:text-[#F1F5F9] cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Signature Gradient Reading Depth Line */}
      <div aria-hidden="true" className="h-[2.5px] w-full bg-transparent overflow-hidden">
        <div
          className={`h-full w-full bg-gradient-to-r from-[#0A192F] via-[#0D9488] to-[#B8863B] dark:from-[#2DD4BF] dark:via-[#38BDF8] dark:to-[#E5C17B] transition-transform duration-150 ease-out ${
            lang === 'ar' ? 'origin-right' : 'origin-left'
          }`}
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, scrollProgress))})` }}
        />
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label={t.mobileNavLabel}
          className="md:hidden border-t border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] px-5 py-4"
        >
          <div className="flex flex-col space-y-1">
            <a
              href="#/"
              aria-current={currentPath === '/' ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, '/')}
              className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                currentPath === '/'
                  ? 'bg-[#EEF2F8] dark:bg-[#0D1526] text-[#0F172A] dark:text-[#F1F5F9]'
                  : 'text-[#475569] dark:text-slate-400'
              }`}
            >
              {t.overview}
            </a>
            {NAV_PATHS.map((path) => {
              const active = currentPath === path;
              return (
                <a
                  key={path}
                  href={`#${path}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, path)}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                    active
                      ? 'bg-[#EEF2F8] dark:bg-[#0D1526] text-[#0F172A] dark:text-[#F1F5F9]'
                      : 'text-[#475569] dark:text-slate-400'
                  }`}
                >
                  {t.links[path]}
                </a>
              );
            })}

            <div className="mt-3 flex items-center gap-2 border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-3">
              <button
                type="button"
                onClick={() => {
                  onChangeLang('en');
                  setMobileMenuOpen(false);
                }}
                className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#0A192F] dark:bg-[#2DD4BF] text-white dark:text-[#060A14]'
                    : 'bg-[#EEF2F8] dark:bg-[#0D1526] text-[#475569] dark:text-slate-300'
                }`}
              >
                {TRANSLATIONS[lang].editionBar.enBtn}
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeLang('ar');
                  setMobileMenuOpen(false);
                }}
                className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold cursor-pointer ${
                  lang === 'ar'
                    ? 'bg-[#0A192F] dark:bg-[#2DD4BF] text-white dark:text-[#060A14]'
                    : 'bg-[#EEF2F8] dark:bg-[#0D1526] text-[#475569] dark:text-slate-300'
                }`}
              >
                {TRANSLATIONS[lang].editionBar.arBtn}
              </button>
            </div>

            <a
              href={PROFILE.cvHref}
              download="Aya-Hossam-CV.pdf"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#0A192F] dark:bg-[#F1F5F9] px-4 py-2.5 text-xs font-medium text-[#FFFFFF] dark:text-[#060A14]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.downloadCvFull}</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
