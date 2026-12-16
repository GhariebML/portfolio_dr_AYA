import { useCallback, useEffect, useState } from 'react';
import { Globe, Moon, Printer, Sun } from 'lucide-react';
import { BackToTop } from './components/BackToTop';
import { CommandPalette } from './components/CommandPalette';
import { GlobalFooter } from './components/GlobalFooter';
import { LightboxModal, type LightboxState } from './components/MediaLightbox';
import { PortfolioChatbot } from './components/PortfolioChatbot';
import { ToastProvider } from './components/ToastProvider';
import { TopNav } from './components/TopNav';
import { type MediaPhoto, type RoutePath } from './data/portfolioData';
import { TRANSLATIONS, type Language } from './data/translations';
import { CollaboratePage } from './pages/CollaboratePage';
import { HomePage } from './pages/HomePage';
import { InnovationPage } from './pages/InnovationPage';
import { RecognitionPage } from './pages/RecognitionPage';
import { ResearchPage } from './pages/ResearchPage';
import { TeachingPage } from './pages/TeachingPage';

const VALID_ROUTES: RoutePath[] = [
  '/',
  '/research',
  '/innovation',
  '/teaching',
  '/recognition',
  '/collaborate',
];

function parseRouteFromHash(): string {
  const raw = window.location.hash.replace(/^#/, '').split('?')[0];
  if (!raw || raw === '/') return '/';
  return raw.startsWith('/') ? raw : `/${raw}`;
}

function isValidRoute(path: string): path is RoutePath {
  return (VALID_ROUTES as string[]).includes(path);
}

export default function App() {
  const [rawPath, setRawPath] = useState<string>(() => parseRouteFromHash());
  const [lightboxState, setLightboxState] = useState<LightboxState | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem('aya-portfolio-lang');
      return saved === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('aya-portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });

  // Sync light/dark theme class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('aya-portfolio-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark]);

  // Sync language & RTL/LTR direction on <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      window.localStorage.setItem('aya-portfolio-lang', lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang]);

  useEffect(() => {
    const onHashChange = () => {
      setRawPath(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const updateScroll = () => {
      const top = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? top / max : 0);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [rawPath, lang]);

  useEffect(() => {
    const titles = TRANSLATIONS[lang].routeTitles;
    if (isValidRoute(rawPath)) {
      document.title = titles[rawPath];
    } else {
      document.title =
        lang === 'ar'
          ? 'الصفحة غير موجودة · أ.م.د. آية حسام'
          : 'Page Not Found · Assoc. Prof. Aya Hossam';
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', TRANSLATIONS[lang].metaDescription);
    }
  }, [rawPath, lang]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((nextPath: RoutePath) => {
    window.location.hash = nextPath === '/' ? '/' : nextPath;
    setRawPath(nextPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenGallery = useCallback((photos: MediaPhoto[], index: number) => {
    setLightboxState({ photos, index });
  }, []);

  const handleLightboxIndexChange = useCallback((nextIndex: number) => {
    setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null));
  }, []);

  const currentValidRoute: RoutePath = isValidRoute(rawPath) ? rawPath : '/';
  const ui = TRANSLATIONS[lang];

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-[#F7F8FC] dark:bg-[#060A14] text-[#0F172A] dark:text-[#F1F5F9] transition-colors">
        <a href="#main-content" className="skip-link no-print">
          {ui.nav.skipToMain}
        </a>

        <TopNav
          lang={lang}
          currentPath={currentValidRoute}
          scrollProgress={scrollProgress}
          onNavigate={navigate}
          onChangeLang={setLang}
          onOpenSearch={() => setCommandOpen(true)}
        />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-[1160px] flex-1 px-5 pt-6 pb-12 md:px-8 md:pt-8 md:pb-16 focus:outline-none"
      >
        {/* Architectural Monograph Edition Bar (Institutional Masthead + Instant Bilingual Switch) */}
        <div className="no-print mb-10 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-4">
          <div className="oxford-double-rule mb-3.5" aria-hidden="true" />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#64748B] dark:text-slate-400">
              <span className="font-medium text-[#0F172A] dark:text-[#F1F5F9]">
                {ui.editionBar.facultyLine}
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#243652]">
                ·
              </span>
              <span className="font-mono-data text-[11px] text-[#0D9488] dark:text-[#2DD4BF]">
                {ui.editionBar.editionLabel}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {/* Instant Bilingual Segmented Toggle (EN / AR) */}
              <div
                role="group"
                aria-label={ui.editionBar.langSwitchLabel}
                className="inline-flex items-center rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8] dark:bg-[#0D1526] p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setLang('en')}
                  aria-pressed={lang === 'en'}
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    lang === 'en'
                      ? 'bg-[#0A192F] dark:bg-[#2DD4BF] text-[#FFFFFF] dark:text-[#060A14]'
                      : 'text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  <Globe className="h-3 w-3 opacity-80" aria-hidden="true" />
                  <span>{ui.editionBar.enBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLang('ar')}
                  aria-pressed={lang === 'ar'}
                  className={`rounded px-3 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    lang === 'ar'
                      ? 'bg-[#0A192F] dark:bg-[#2DD4BF] text-[#FFFFFF] dark:text-[#060A14]'
                      : 'text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                  }`}
                >
                  {ui.editionBar.arBtn}
                </button>
              </div>

              <button
                type="button"
                onClick={() => setIsDark((v) => !v)}
                aria-label={isDark ? ui.footer.lightTheme : ui.footer.darkTheme}
                title={isDark ? ui.footer.lightTheme : ui.footer.darkTheme}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] text-[#334155] dark:text-slate-300 hover:border-[#0A192F] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
              >
                {isDark ? (
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                aria-label={ui.footer.printDossier}
                title={ui.footer.printDossier}
                className="hidden sm:inline-flex h-8 items-center gap-1.5 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-2.5 text-xs font-medium text-[#334155] dark:text-slate-300 hover:border-[#0A192F] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.editionBar.printLabel}</span>
              </button>
            </div>
          </div>
        </div>

        <div key={`${rawPath}-${lang}`} className="animate-monograph-enter">
          {rawPath === '/' && (
            <HomePage lang={lang} onNavigate={navigate} onOpenGallery={handleOpenGallery} />
          )}
          {rawPath === '/research' && (
            <ResearchPage lang={lang} onOpenGallery={handleOpenGallery} />
          )}
          {rawPath === '/innovation' && (
            <InnovationPage lang={lang} onOpenGallery={handleOpenGallery} />
          )}
          {rawPath === '/teaching' && (
            <TeachingPage lang={lang} onOpenGallery={handleOpenGallery} />
          )}
          {rawPath === '/recognition' && (
            <RecognitionPage lang={lang} onOpenGallery={handleOpenGallery} />
          )}
          {rawPath === '/collaborate' && <CollaboratePage lang={lang} />}
          {!isValidRoute(rawPath) && (
            <section className="mx-auto max-w-xl py-16 text-center">
              <p className="font-mono-data text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                {ui.notFound.code}
              </p>
              <h1 className="font-editorial mt-3 text-4xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {ui.notFound.title}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
                {ui.notFound.body}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="rounded-md bg-[#0A192F] dark:bg-[#F1F5F9] px-4 py-2 text-xs font-medium text-[#FFFFFF] dark:text-[#060A14] cursor-pointer"
                >
                  {ui.notFound.homeBtn}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/research')}
                  className="rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] px-4 py-2 text-xs font-medium text-[#0F172A] dark:text-[#F1F5F9] cursor-pointer"
                >
                  {ui.notFound.researchBtn}
                </button>
              </div>
            </section>
          )}
        </div>
      </main>

      <GlobalFooter
        lang={lang}
        isDark={isDark}
        onToggleTheme={() => setIsDark((v) => !v)}
        onChangeLang={setLang}
        onNavigate={navigate}
      />

        <LightboxModal
          lang={lang}
          state={lightboxState}
          onChangeIndex={handleLightboxIndexChange}
          onClose={() => setLightboxState(null)}
        />

        <CommandPalette
          isOpen={commandOpen}
          lang={lang}
          isDark={isDark}
          onClose={() => setCommandOpen(false)}
          onNavigate={navigate}
          onToggleTheme={() => setIsDark((v) => !v)}
          onChangeLang={setLang}
        />

        <BackToTop
          scrollProgress={scrollProgress}
          label={ui.enhancements.backToTop}
        />

        <PortfolioChatbot
          lang={lang}
          currentPath={currentValidRoute}
          onNavigate={navigate}
        />
      </div>
    </ToastProvider>
  );
}
