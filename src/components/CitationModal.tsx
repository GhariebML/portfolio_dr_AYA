import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookMarked, Check, Copy, Download, X } from 'lucide-react';
import type { Publication } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';
import { formatPublicationCitation, type CitationFormat } from '../utils/researchLogic';
import { LUXURY_SPRING } from './MotionPrimitives';
import { useToast } from './ToastProvider';

interface CitationModalProps {
  lang: Language;
  publication: Publication | null;
  onClose: () => void;
}

export function CitationModal({ lang, publication, onClose }: CitationModalProps) {
  const [format, setFormat] = useState<CitationFormat>('apa');
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const t = TRANSLATIONS[lang].enhancements.citationModal;
  const toasts = TRANSLATIONS[lang].enhancements.toasts;

  useEffect(() => {
    if (!publication) return;
    setCopied(false);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [publication, onClose]);

  const citationText = publication ? formatPublicationCitation(publication, format, lang) : '';
  const isBibtex = format === 'bibtex';

  const handleCopy = async () => {
    if (!publication) return;
    try {
      await navigator.clipboard.writeText(citationText);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = citationText;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
    showToast(toasts.citationCopied);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadBib = () => {
    if (!publication) return;
    const bibContent = formatPublicationCitation(publication, 'bibtex', 'en');
    const blob = new Blob([bibContent], { type: 'application/x-bibtex;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aya-hossam-${publication.year}-${publication.id}.bib`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(toasts.bibDownloaded);
  };

  return (
    <AnimatePresence>
      {publication && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="citation-modal-title"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#061021]/65 p-4 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={LUXURY_SPRING}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#09101E] shadow-[0_28px_64px_-18px_rgba(9,24,46,0.65)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/80 dark:bg-[#0D1526] px-5 py-4 sm:px-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0A192F] dark:bg-[#2DD4BF]/15 text-[#2DD4BF]">
                  <BookMarked className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="citation-modal-title"
                    className="font-editorial text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
                  >
                    {t.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">{t.subtitle}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label={t.closeLabel}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14] text-[#475569] dark:text-slate-300 hover:border-[#0A192F] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6">
              <p className="text-sm font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9]">
                {publication.title}
              </p>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">
                {publication.venue} · {publication.year}
              </p>

              {/* Spring-Gliding Format Tabs */}
              <div
                role="tablist"
                aria-label={t.title}
                className="mt-4 inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EEF2F8] dark:bg-[#060A14] p-1"
              >
                {(
                  [
                    { id: 'apa', label: t.tabApa },
                    { id: 'ieee', label: t.tabIeee },
                    { id: 'bibtex', label: t.tabBibtex },
                  ] as const
                ).map((tab) => {
                  const active = format === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setFormat(tab.id);
                        setCopied(false);
                      }}
                      className={`relative z-10 rounded-md px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'text-white dark:text-[#060A14]'
                          : 'text-[#475569] dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-[#F1F5F9]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="citation-format-pill"
                          transition={LUXURY_SPRING}
                          className="absolute inset-0 -z-10 rounded-md bg-[#0A192F] dark:bg-[#2DD4BF]"
                        />
                      )}
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Code / Reference Preview */}
              <div className="mt-4 rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14] p-4">
                <pre
                  dir={isBibtex ? 'ltr' : undefined}
                  className={`max-h-56 overflow-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-[#1E293B] dark:text-slate-200 ${
                    isBibtex ? 'font-mono-data text-[11.5px]' : 'font-sans'
                  }`}
                >
                  {citationText}
                </pre>
              </div>

              {/* Actions */}
              <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={handleDownloadBib}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#243652] bg-[#FFFFFF] dark:bg-[#0D1526] px-3.5 py-2 text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.downloadBibBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="cta-shimmer inline-flex items-center gap-1.5 rounded-lg bg-[#0A192F] dark:bg-[#2DD4BF] px-4 py-2 text-xs font-semibold text-white dark:text-[#060A14] hover:bg-[#061021] dark:hover:bg-[#5EEAD4] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.copiedBtn}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.copyBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
