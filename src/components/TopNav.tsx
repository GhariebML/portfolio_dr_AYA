import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, Globe, Menu, Moon, Printer, Search, Sun, X } from 'lucide-react';
import { PROFILE, type RoutePath } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';
import { LUXURY_SPRING } from './MotionPrimitives';

interface TopNavProps {
  lang: Language;
  isDark: boolean;
  currentPath: RoutePath;
  scrollProgress: number;
  onNavigate: (path: RoutePath) => void;
  onChangeLang: (lang: Language) => void;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const ALL_NAV_PATHS: RoutePath[] = [
  '/',
  '/research',
  '/innovation',
  '/teaching',
  '/recognition',
  '/collaborate',
];

export function TopNav({
  lang,
  isDark,
  currentPath,
  scrollProgress,
  onNavigate,
  onChangeLang,
  onToggleTheme,
  onOpenSearch,
}: TopNavProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const ui = TRANSLATIONS[lang];
  const t = ui.nav;
  const searchLabel = ui.enhancements.searchTrigger;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const getLabel = (path: RoutePath) => (path === '/' ? t.overview : t.links[path]);

  return (
    <header className="no-print sticky top-0 z-40 glass-surface border-b border-[#DCE3EF]/85 dark:border-[#1B2A42]/90 shadow-[0_10px_32px_-18px_rgba(10,25,47,0.2)]">
      {/* Slim Institutional Ribbon Bar */}
      <div className="border-b border-[#DCE3EF]/65 dark:border-[#1B2A42]/75 bg-[#EEF2F8]/55 dark:bg-[#09101E]/70">
        <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-2 px-4 py-1.5 sm:px-6 md:px-8">
          <div className="flex min-w-0 items-center gap-2 text-[11px] text-[#64748B] dark:text-slate-400">
            <span className="truncate font-medium text-[#334155] dark:text-slate-300">
              {ui.editionBar.facultyLine}
            </span>
            <span aria-hidden="true" className="hidden md:inline text-[#CBD5E1] dark:text-[#243652]">
              ·
            </span>
            <span className="hidden md:inline font-mono-data text-[10.5px] font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
              {ui.editionBar.editionLabel}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Spring-Animated Bilingual Segmented Switcher */}
            <div
              role="group"
              aria-label={ui.editionBar.langSwitchLabel}
              className="relative inline-flex items-center rounded-full border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF]/90 dark:bg-[#0D1526] p-0.5"
            >
              {(['en', 'ar'] as const).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onChangeLang(code)}
                    aria-pressed={active}
                    className={`relative z-10 inline-flex min-h-[26px] items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'text-[#FFFFFF] dark:text-[#060A14]'
                        : 'text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="lang-switcher-pill"
                        transition={LUXURY_SPRING}
                        className="absolute inset-0 -z-10 rounded-full bg-[#0A192F] dark:bg-[#2DD4BF]"
                      />
                    )}
                    {code === 'en' && <Globe className="h-2.5 w-2.5 opacity-80" aria-hidden="true" />}
                    <span>{code === 'en' ? ui.editionBar.enBtn : ui.editionBar.arBtn}</span>
                  </button>
                );
              })}
            </div>

            {/* Animated Sun/Moon Morph Button */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.9 }}
              onClick={onToggleTheme}
              aria-label={isDark ? ui.footer.lightTheme : ui.footer.darkTheme}
              title={isDark ? ui.footer.lightTheme : ui.footer.darkTheme}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] text-[#334155] dark:text-[#E5C17B] hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors cursor-pointer"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isDark ? 'sun' : 'moon'}
                  initial={{ rotate: -65, opacity: 0, scale: 0.6 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 65, opacity: 0, scale: 0.6 }}
                  transition={{ duration: 0.18 }}
                  className="inline-flex"
                >
                  {isDark ? (
                    <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </motion.span>
              </AnimatePresence>
            </motion.button>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label={ui.footer.printDossier}
              title={ui.footer.printDossier}
              className="hidden md:inline-flex h-7 items-center gap-1 rounded-full border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-2.5 text-[11px] font-medium text-[#334155] dark:text-slate-300 hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors cursor-pointer"
            >
              <Printer className="h-3 w-3" aria-hidden="true" />
              <span>{ui.editionBar.printLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Command Navigation Row */}
      <div className="mx-auto flex max-w-[1260px] items-center justify-between gap-2.5 lg:gap-3 px-4 py-2.5 sm:px-6 md:px-8">
        {/* Zone 1: Editorial Wordmark — Full Name Always Visible */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group inline-flex shrink-0 items-center gap-2 font-editorial text-[15px] sm:text-base lg:text-[17px] xl:text-[18.5px] font-semibold tracking-tight text-[#0F172A] dark:text-[#F1F5F9] whitespace-nowrap hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-tr from-[#0D9488] to-[#E5C17B] shadow-[0_0_12px_rgba(13,148,136,0.55)] transition-transform duration-300 group-hover:scale-125"
          />
          <span>{t.brand}</span>
        </a>

        {/* Zone 2: Shared-Element Gliding Pill Navigation (Desktop lg+ so Tablets never overflow) */}
        <nav
          aria-label={t.primaryNavLabel}
          className="hidden lg:flex items-center gap-0.5 rounded-full border border-[#DCE3EF]/90 dark:border-[#1B2A42] bg-[#EEF2F8]/75 dark:bg-[#09101E]/85 p-1 text-xs font-semibold"
        >
          {ALL_NAV_PATHS.map((path) => {
            const active = currentPath === path;
            return (
              <a
                key={path}
                href={path === '/' ? '#/' : `#${path}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, path)}
                className={`relative z-10 whitespace-nowrap shrink-0 rounded-full px-2.5 xl:px-3 py-1.5 transition-colors duration-150 ${
                  active
                    ? 'text-[#FFFFFF] dark:text-[#060A14]'
                    : 'text-[#475569] dark:text-slate-400 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="desktop-nav-active-pill"
                    transition={LUXURY_SPRING}
                    className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-[#0A192F] to-[#0F344C] dark:from-[#2DD4BF] dark:to-[#5EEAD4] shadow-sm"
                  />
                )}
                <span>{getLabel(path)}</span>
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quick Search + Shimmer CV CTA + Mobile Overflow Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={onOpenSearch}
            aria-label={searchLabel}
            title={searchLabel}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF]/90 dark:bg-[#0D1526]/90 px-2.5 xl:px-3 text-xs font-medium text-[#475569] dark:text-slate-300 transition-colors hover:border-[#0D9488] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] cursor-pointer"
          >
            <Search className="h-3.5 w-3.5 text-[#0D9488] dark:text-[#2DD4BF]" aria-hidden="true" />
            <span className="hidden 2xl:inline">{searchLabel}</span>
            <kbd
              dir="ltr"
              className="hidden lg:inline-flex items-center rounded-md border border-[#DCE3EF] dark:border-[#243652] bg-[#F7F8FC] dark:bg-[#060A14] px-1.5 py-0.5 font-mono text-[10px] text-[#64748B] dark:text-slate-400"
            >
              Ctrl K
            </kbd>
          </motion.button>

          <a
            href={PROFILE.cvHref}
            download="Aya-Hossam-CV.pdf"
            className="cta-shimmer hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0A192F] to-[#0F354A] dark:from-[#F1F5F9] dark:to-[#E2E8F0] px-3.5 py-2 text-xs font-semibold text-[#FFFFFF] dark:text-[#060A14] whitespace-nowrap shrink-0 shadow-xs transition-transform duration-150 hover:-translate-y-0.5"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.downloadCv}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF]/90 dark:bg-[#0D1526] text-[#0F172A] dark:text-[#F1F5F9] cursor-pointer"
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

      {/* Animated Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label={t.mobileNavLabel}
            className="lg:hidden overflow-hidden border-t border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] px-4 py-4 sm:px-6"
          >
            <div className="flex flex-col space-y-1">
              {ALL_NAV_PATHS.map((path) => {
                const active = currentPath === path;
                return (
                  <a
                    key={path}
                    href={path === '/' ? '#/' : `#${path}`}
                    aria-current={active ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, path)}
                    className={`rounded-lg px-3 py-2.5 text-sm font-medium ${
                      active
                        ? 'bg-[#EEF2F8] dark:bg-[#0D1526] text-[#0D9488] dark:text-[#2DD4BF] font-semibold'
                        : 'text-[#475569] dark:text-slate-400'
                    }`}
                  >
                    {getLabel(path)}
                  </a>
                );
              })}

              <a
                href={PROFILE.cvHref}
                download="Aya-Hossam-CV.pdf"
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A192F] dark:bg-[#2DD4BF] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] dark:text-[#060A14]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.downloadCvFull}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
