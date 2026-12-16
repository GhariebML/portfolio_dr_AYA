import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LUXURY_SPRING } from './MotionPrimitives';
import {
  BookOpen,
  Compass,
  Copy,
  Download,
  Globe,
  Moon,
  Printer,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { getLocalizedPublications } from '../data/localizedRecords';
import { PROFILE, type RoutePath } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';
import { useToast } from './ToastProvider';

interface CommandPaletteProps {
  isOpen: boolean;
  lang: Language;
  isDark: boolean;
  onClose: () => void;
  onNavigate: (path: RoutePath) => void;
  onToggleTheme: () => void;
  onChangeLang: (lang: Language) => void;
}

interface PaletteItem {
  id: string;
  group: 'sections' | 'actions' | 'publications';
  title: string;
  subtitle?: string;
  keywords: string;
  icon: 'section' | 'pub' | 'download' | 'copy' | 'theme' | 'lang' | 'print';
  run: () => void;
}

export function CommandPalette({
  isOpen,
  lang,
  isDark,
  onClose,
  onNavigate,
  onToggleTheme,
  onChangeLang,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const { showToast } = useToast();

  const ui = TRANSLATIONS[lang];
  const t = ui.enhancements.commandPalette;
  const publications = useMemo(() => getLocalizedPublications(lang), [lang]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const sections: PaletteItem[] = [
      {
        id: 'route-home',
        group: 'sections',
        title: ui.nav.overview,
        subtitle: ui.home.headline,
        keywords: `${ui.nav.overview} ${ui.home.headline}`,
        icon: 'section',
        run: () => {
          onNavigate('/');
          onClose();
        },
      },
      ...ui.home.chapters.map((chap) => ({
        id: `route-${chap.path}`,
        group: 'sections' as const,
        title: chap.title,
        subtitle: chap.summary,
        keywords: `${chap.title} ${chap.summary} ${chap.path}`,
        icon: 'section' as const,
        run: () => {
          onNavigate(chap.path);
          onClose();
        },
      })),
    ];

    const actions: PaletteItem[] = [
      {
        id: 'act-cv',
        group: 'actions',
        title: t.actionDownloadCv,
        keywords: `${t.actionDownloadCv} cv pdf`,
        icon: 'download',
        run: () => {
          const a = document.createElement('a');
          a.href = PROFILE.cvHref;
          a.download = 'Aya-Hossam-CV.pdf';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          onClose();
        },
      },
      {
        id: 'act-bio',
        group: 'actions',
        title: t.actionCopyBio,
        keywords: `${t.actionCopyBio} bio`,
        icon: 'copy',
        run: async () => {
          const text = ui.home.credentialCard.copyText;
          try {
            await navigator.clipboard.writeText(text);
          } catch {
            // Fallback ignored
          }
          showToast(ui.enhancements.toasts.bioCopied);
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'actions',
        title: t.actionToggleTheme,
        keywords: `${t.actionToggleTheme} dark light theme`,
        icon: 'theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: 'actions',
        title: t.actionSwitchLang,
        keywords: `${t.actionSwitchLang} language arabic english`,
        icon: 'lang',
        run: () => {
          onChangeLang(lang === 'ar' ? 'en' : 'ar');
          onClose();
        },
      },
      {
        id: 'act-print',
        group: 'actions',
        title: t.actionPrint,
        keywords: `${t.actionPrint} print`,
        icon: 'print',
        run: () => {
          onClose();
          window.setTimeout(() => window.print(), 120);
        },
      },
    ];

    const pubItems: PaletteItem[] = publications.map((pub) => ({
      id: `pub-${pub.id}`,
      group: 'publications',
      title: pub.title,
      subtitle: `${pub.venue} · ${pub.year}`,
      keywords: `${pub.title} ${pub.venue} ${pub.year} ${pub.authors.join(' ')} ${pub.doi ?? ''}`,
      icon: 'pub',
      run: () => {
        onNavigate('/research');
        onClose();
        window.setTimeout(() => {
          const el = document.getElementById('publication-archive');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 180);
      },
    }));

    return [...sections, ...actions, ...pubItems];
  }, [lang, onChangeLang, onClose, onNavigate, onToggleTheme, publications, showToast, t, ui]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return [
        ...allItems.filter((i) => i.group === 'sections'),
        ...allItems.filter((i) => i.group === 'actions'),
        ...allItems.filter((i) => i.group === 'publications').slice(0, 5),
      ];
    }
    return allItems.filter((item) => item.keywords.toLowerCase().includes(q)).slice(0, 18);
  }, [allItems, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered, isOpen, onClose]);

  const renderIcon = (icon: PaletteItem['icon']) => {
    switch (icon) {
      case 'section':
        return <Compass className="h-4 w-4 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" />;
      case 'pub':
        return <BookOpen className="h-4 w-4 shrink-0 text-[#0A192F] dark:text-[#2DD4BF]" />;
      case 'download':
        return <Download className="h-4 w-4 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" />;
      case 'copy':
        return <Copy className="h-4 w-4 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" />;
      case 'theme':
        return isDark ? (
          <Sun className="h-4 w-4 shrink-0 text-[#2DD4BF]" />
        ) : (
          <Moon className="h-4 w-4 shrink-0 text-[#0A192F]" />
        );
      case 'lang':
        return <Globe className="h-4 w-4 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" />;
      case 'print':
        return <Printer className="h-4 w-4 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" />;
    }
  };

  const groups: Array<{ id: PaletteItem['group']; label: string }> = [
    { id: 'sections', label: t.sectionsGroup },
    { id: 'actions', label: t.actionsGroup },
    { id: 'publications', label: t.publicationsGroup },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          role="dialog"
          aria-modal="true"
          aria-label={t.placeholder}
          className="no-print fixed inset-0 z-50 flex items-start justify-center bg-[#061021]/60 px-3 sm:px-4 pt-[6dvh] sm:pt-[10dvh] backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={LUXURY_SPRING}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#09101E] shadow-[0_28px_70px_-18px_rgba(9,24,46,0.7)]"
          >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] px-4 py-3.5">
          <Search className="h-4 w-4 shrink-0 text-[#0D9488] dark:text-[#2DD4BF]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.placeholder}
            className="w-full bg-transparent text-base sm:text-sm text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#64748B] dark:placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[56dvh] overflow-y-auto p-2.5">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-sm text-[#64748B] dark:text-slate-400">
              {t.empty}
            </p>
          ) : (
            groups.map((group) => {
              const groupItems = filtered.filter((item) => item.group === group.id);
              if (groupItems.length === 0) return null;
              return (
                <div key={group.id} className="mb-3 last:mb-0">
                  <div className="px-3 py-1.5 font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                    {group.label}
                  </div>
                  <div className="space-y-0.5">
                    {groupItems.map((item) => {
                      const flatIndex = filtered.findIndex((f) => f.id === item.id);
                      const isActive = flatIndex === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.run}
                          className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-start transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#0A192F] dark:bg-[#1B2B44] text-[#F7F8FC]'
                              : 'text-[#0F172A] dark:text-[#F1F5F9] hover:bg-[#EEF2F8] dark:hover:bg-[#0D1526]'
                          }`}
                        >
                          <span className="mt-0.5">{renderIcon(item.icon)}</span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-medium leading-snug">{item.title}</span>
                            {item.subtitle && (
                              <span
                                className={`mt-0.5 block text-xs leading-relaxed ${
                                  isActive
                                    ? 'text-[#D8DFEA]'
                                    : 'text-[#64748B] dark:text-slate-400'
                                }`}
                              >
                                {item.subtitle}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Keyboard Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/75 dark:bg-[#0D1526] px-4 py-2 text-[11px] text-[#64748B] dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>↑↓ {t.hintNavigate}</span>
            <span>↵ {t.hintSelect}</span>
          </div>
          <span>{t.hintClose}</span>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
