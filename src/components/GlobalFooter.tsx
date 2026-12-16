import { Globe, Moon, Printer, Sun } from 'lucide-react';
import { getLocalizedProfiles } from '../data/localizedRecords';
import { ARABIC_PROFILE, PROFILE, type RoutePath } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface GlobalFooterProps {
  lang: Language;
  isDark: boolean;
  onToggleTheme: () => void;
  onChangeLang: (lang: Language) => void;
  onNavigate: (path: RoutePath) => void;
}

export function GlobalFooter({
  lang,
  isDark,
  onToggleTheme,
  onChangeLang,
  onNavigate,
}: GlobalFooterProps) {
  const t = TRANSLATIONS[lang].footer;
  const profiles = getLocalizedProfiles(lang);

  return (
    <footer className="mt-16 sm:mt-24 border-t border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/80 dark:bg-[#09101E]">
      <div className="mx-auto max-w-[1160px] px-4 py-10 sm:px-6 sm:py-14 md:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Institutional Identity — 100% Active Language */}
          <div className="md:col-span-5">
            <a
              href="#/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              className="font-editorial text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
            >
              {lang === 'ar' ? ARABIC_PROFILE.fullName : PROFILE.fullOfficialName}
            </a>
            <p className="mt-1.5 text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF]">
              {t.departmentLine}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
              {lang === 'ar' ? ARABIC_PROFILE.rank : PROFILE.rank}
              <br />
              {lang === 'ar' ? ARABIC_PROFILE.institution : PROFILE.institution}
            </p>
            <p className="mt-3.5 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                dir="ltr"
                className="font-mono-data text-xs font-medium text-[#0A192F] dark:text-[#2DD4BF] underline decoration-[#0A192F]/35 dark:decoration-[#2DD4BF]/40 underline-offset-4 hover:decoration-[#0A192F]"
              >
                {PROFILE.email}
              </a>
            </p>
          </div>

          {/* Academic Sections */}
          <div className="md:col-span-3">
            <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
              {t.monographIndex}
            </p>
            <ul className="mt-3.5 space-y-2.5 text-xs text-[#475569] dark:text-slate-400">
              {t.chapters.map((item) => (
                <li key={item.path}>
                  <a
                    href={`#${item.path}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.path);
                    }}
                    className="hover:text-[#0A192F] dark:hover:text-[#F1F5F9] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified Researcher IDs — 100% Localized */}
          <div className="md:col-span-4">
            <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
              {t.verifiedIds}
            </p>
            <ul className="mt-3.5 space-y-2 text-xs text-[#475569] dark:text-slate-400">
              {profiles.map((p) => (
                <li key={p.href} className="flex items-center justify-between gap-2">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#0A192F] dark:hover:text-[#2DD4BF] transition-colors"
                  >
                    {p.name}
                  </a>
                  <span className="font-mono-data text-[11px] text-[#64748B] dark:text-slate-500">
                    {p.handle}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Attribution & Reading Utility Row */}
        <div className="mt-12 flex flex-col gap-4 border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-6 text-xs text-[#64748B] dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-mono-data">
              {t.idPrefix}{' '}
              <span dir="ltr" className="inline-block">
                {PROFILE.orcid}
              </span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{t.editionPrefix}</span>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.cvHref}
              download="Aya-Hossam-CV.pdf"
              className="text-[#334155] dark:text-slate-300 underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#0A192F] dark:hover:text-[#2DD4BF]"
            >
              {t.academicCv}
            </a>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeLang(lang === 'en' ? 'ar' : 'en')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-3 py-1.5 text-xs font-medium text-[#334155] dark:text-slate-300 hover:border-[#0A192F] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.switchLangBtn}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-3 py-1.5 text-xs font-medium text-[#334155] dark:text-slate-300 hover:border-[#0A192F] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.printDossier}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? t.lightTheme : t.darkTheme}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-3 py-1.5 text-xs font-medium text-[#334155] dark:text-slate-300 hover:border-[#0A192F] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer whitespace-nowrap"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.lightTheme}</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.darkTheme}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
