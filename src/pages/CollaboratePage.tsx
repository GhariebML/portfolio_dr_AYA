import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, Download, Mail, Send } from 'lucide-react';
import { LUXURY_SPRING } from '../components/MotionPrimitives';
import { RevealSection } from '../components/RevealSection';
import { useToast } from '../components/ToastProvider';
import { getLocalizedProfiles, SPEAKER_BIOS_BY_LANG } from '../data/localizedRecords';
import { PROFILE } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface CollaboratePageProps {
  lang: Language;
}

export function CollaboratePage({ lang }: CollaboratePageProps) {
  const t = TRANSLATIONS[lang].collaborate;
  const composer = TRANSLATIONS[lang].enhancements.inquiryComposer;
  const toasts = TRANSLATIONS[lang].enhancements.toasts;
  const bios = SPEAKER_BIOS_BY_LANG[lang];
  const profiles = getLocalizedProfiles(lang);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedTrack, setSelectedTrack] = useState<number>(0);
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [senderNotes, setSenderNotes] = useState('');
  const { showToast } = useToast();
  const DirArrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const activePathway = t.pathways[selectedTrack] ?? t.pathways[0];

  const composedDraft = useMemo(() => {
    const introParts = [
      senderName.trim() ? `${composer.senderPrefix} ${senderName.trim()}` : '',
      senderOrg.trim() ? `${composer.fromPrefix} ${senderOrg.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' ');

    const lines = [
      composer.greeting,
      '',
      introParts ? `${introParts}.` : '',
      `${composer.regardingPrefix} ${activePathway.title}`,
      senderNotes.trim() ? `\n${senderNotes.trim()}` : '',
      '',
      composer.closing,
      senderName.trim(),
      senderOrg.trim(),
    ].filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''));

    return lines.join('\n').trim();
  }, [activePathway.title, composer, senderName, senderNotes, senderOrg]);

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    activePathway.subject
  )}&body=${encodeURIComponent(composedDraft)}`;

  const handleCopy = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedKey(key);
    if (key === 'email') {
      showToast(toasts.emailCopied);
    } else if (key === 'draft') {
      showToast(composer.copiedDraftToast);
    } else {
      showToast(toasts.bioCopied);
    }
    window.setTimeout(() => {
      setCopiedKey((cur) => (cur === key ? null : cur));
    }, 2000);
  };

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

      {/* Three Structured Inquiry Pathways */}
      <section aria-labelledby="pathways-heading">
        <h2
          id="pathways-heading"
          className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
        >
          {t.pathwaysHeading}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.pathways.map((path, idx) => (
            <a
              key={path.title}
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(path.subject)}`}
              className="card-elevated group flex flex-col justify-between rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 hover:border-[#0D9488] dark:hover:border-[#2DD4BF]"
            >
              <div>
                <span className="font-mono-data text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#0A192F] dark:group-hover:text-[#2DD4BF] transition-colors">
                  {path.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  {path.description}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
                  {path.promptHint}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF]">
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.composeEmail}</span>
                <DirArrow className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Interactive Collaboration Inquiry Composer */}
      <RevealSection>
        <section
          aria-labelledby="composer-heading"
          className="no-print archival-plate rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 sm:p-8"
        >
          <div className="border-b border-[#E8EEF7] dark:border-[#1B2A42] pb-5">
            <h2
              id="composer-heading"
              className="font-editorial text-2xl sm:text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
            >
              {composer.heading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
              {composer.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Inputs */}
            <div className="space-y-4 lg:col-span-6">
              <div>
                <span className="block text-xs font-semibold text-[#334155] dark:text-slate-300">
                  {composer.trackLabel}
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {t.pathways.map((path, idx) => {
                    const active = selectedTrack === idx;
                    return (
                      <button
                        key={path.title}
                        type="button"
                        onClick={() => setSelectedTrack(idx)}
                        className={`relative z-10 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#0A192F] dark:border-[#2DD4BF] text-white dark:text-[#060A14]'
                            : 'border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] text-[#475569] dark:text-slate-300 hover:border-[#0D9488]'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="composer-pathway-pill"
                            transition={LUXURY_SPRING}
                            className="absolute inset-0 -z-10 rounded-lg bg-[#0A192F] dark:bg-[#2DD4BF]"
                          />
                        )}
                        <span>{path.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-xs font-semibold text-[#334155] dark:text-slate-300">
                    {composer.nameLabel}
                  </span>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={composer.namePlaceholder}
                    className="mt-1.5 w-full rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] px-3 py-2 text-base sm:text-xs text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#64748B] focus:border-[#0A192F] dark:focus:border-[#2DD4BF] focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-semibold text-[#334155] dark:text-slate-300">
                    {composer.orgLabel}
                  </span>
                  <input
                    type="text"
                    value={senderOrg}
                    onChange={(e) => setSenderOrg(e.target.value)}
                    placeholder={composer.orgPlaceholder}
                    className="mt-1.5 w-full rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] px-3 py-2 text-base sm:text-xs text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#64748B] focus:border-[#0A192F] dark:focus:border-[#2DD4BF] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="text-xs font-semibold text-[#334155] dark:text-slate-300">
                  {composer.notesLabel}
                </span>
                <textarea
                  rows={3}
                  value={senderNotes}
                  onChange={(e) => setSenderNotes(e.target.value)}
                  placeholder={composer.notesPlaceholder}
                  className="mt-1.5 w-full resize-none rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] px-3 py-2 text-base sm:text-xs leading-relaxed text-[#0F172A] dark:text-[#F1F5F9] placeholder:text-[#64748B] focus:border-[#0A192F] dark:focus:border-[#2DD4BF] focus:outline-none"
                />
              </label>
            </div>

            {/* Live Preview */}
            <div className="flex flex-col justify-between rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] p-4 sm:p-5 lg:col-span-6">
              <div>
                <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                  {composer.previewLabel}
                </p>
                <pre className="mt-3 max-h-48 overflow-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#1E293B] dark:text-slate-200">
                  {composedDraft}
                </pre>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#E8EEF7] dark:border-[#1B2A42] pt-4">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#0A192F] dark:bg-[#2DD4BF] px-4 py-2 text-xs font-semibold text-white dark:text-[#060A14] hover:bg-[#061021] dark:hover:bg-[#5EEAD4] transition-colors"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{composer.openMailBtn}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(composedDraft, 'draft')}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] dark:border-[#243652] bg-[#FFFFFF] dark:bg-[#0D1526] px-3.5 py-2 text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9] hover:border-[#0D9488] dark:hover:border-[#2DD4BF] transition-colors cursor-pointer"
                >
                  {copiedKey === 'draft' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#0F766E] dark:text-emerald-400" aria-hidden="true" />
                      <span>{t.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{composer.copyDraftBtn}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* Conference Speaker & Press Kit — Strictly Active Language Only */}
      <section
        aria-labelledby="speaker-kit-heading"
        className="archival-plate rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/80 dark:bg-[#0D1526] p-6 sm:p-9"
      >
        <div className="flex flex-col gap-4 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
              {t.kitKicker}
            </p>
            <h2
              id="speaker-kit-heading"
              className="font-editorial mt-1.5 text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
            >
              {t.kitHeading}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
              {t.kitLead}
            </p>
          </div>
          <div className="no-print flex flex-wrap items-center gap-2.5">
            <a
              href={PROFILE.headshotSrc}
              download="Assoc-Prof-Aya-Hossam-Headshot.jpg"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] dark:border-[#243652] bg-[#FFFFFF] dark:bg-[#060A14] px-3.5 py-2 text-xs font-medium text-[#0F172A] dark:text-[#F1F5F9] hover:border-[#0A192F] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.headshotBtn}</span>
            </a>
            <a
              href={PROFILE.cvHref}
              download="Aya-Hossam-CV.pdf"
              className="inline-flex items-center gap-1.5 rounded-md bg-[#0A192F] dark:bg-[#F1F5F9] px-3.5 py-2 text-xs font-medium text-[#FFFFFF] dark:text-[#060A14] hover:bg-[#061021] dark:hover:bg-[#E2E8F0] transition-colors whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.cvBtn}</span>
            </a>
          </div>
        </div>

        {/* Official Executive Summary in Active Language */}
        <div className="mt-6 rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14]/80 p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-editorial text-xl font-bold text-[#0A192F] dark:text-[#F1F5F9]">
              {t.officialBioTitle}
            </h3>
            <span className="text-xs text-[#0D9488] dark:text-[#2DD4BF]">
              {t.officialBioHint}
            </span>
          </div>
          <p className="mt-3 text-sm leading-[1.9] text-[#334155] dark:text-slate-300">
            {bios.officialCardBio}
          </p>
          <div className="no-print mt-4 pt-3 border-t border-[#E8EEF7] dark:border-[#1B2A42]">
            <button
              type="button"
              onClick={() => handleCopy(bios.officialCardBio, 'bioOfficial')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 cursor-pointer"
            >
              {copiedKey === 'bioOfficial' ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[#0F766E] dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{t.copiedOfficial}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.copyOfficial}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Short & Full Program Biographies in Active Language */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14]/80 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {t.shortBioTitle}
                </h3>
                <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
                  {t.shortBioCount}
                </span>
              </div>
              <p className="mt-3 text-sm leading-[1.85] text-[#334155] dark:text-slate-300">
                {bios.shortBio}
              </p>
            </div>
            <div className="no-print mt-4 pt-3 border-t border-[#E8EEF7] dark:border-[#1B2A42]">
              <button
                type="button"
                onClick={() => handleCopy(bios.shortBio, 'bioShort')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 cursor-pointer"
              >
                {copiedKey === 'bioShort' ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#0F766E] dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{t.copiedShort}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.copyShort}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14]/80 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {t.fullBioTitle}
                </h3>
                <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
                  {t.fullBioCount}
                </span>
              </div>
              <p className="mt-3 text-sm leading-[1.85] text-[#334155] dark:text-slate-300">
                {bios.fullBio}
              </p>
            </div>
            <div className="no-print mt-4 pt-3 border-t border-[#E8EEF7] dark:border-[#1B2A42]">
              <button
                type="button"
                onClick={() => handleCopy(bios.fullBio, 'bioFull')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 cursor-pointer"
              >
                {copiedKey === 'bioFull' ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#0F766E] dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{t.copiedFull}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.copyFull}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Suggested Keynote Topics */}
        <div className="mt-6 rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14]/80 p-6">
          <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {t.keynotesHeading}
          </h3>
          <ol className="mt-4 divide-y divide-[#E8EEF7] dark:divide-[#1B2A42]">
            {t.keynoteTopics.map((topic, idx) => (
              <li key={topic.title} className="py-4 first:pt-0 last:pb-0">
                <div className="flex gap-3">
                  <span className="font-mono-data text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF] pt-0.5">
                    0{idx + 1}.
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {topic.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                      {topic.abstract}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Institutional Contact & 7 Verified Scholarly Identifiers */}
      <section className="grid grid-cols-1 gap-8 border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 flex flex-col justify-between">
          <div>
            <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
              {t.contactKicker}
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
              {t.contactTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
              {t.department}
              <br />
              {t.institution}
              <br />
              {t.location}
            </p>
            <p
              dir="ltr"
              className="mt-4 inline-block font-mono-data text-sm font-semibold text-[#0A192F] dark:text-[#2DD4BF]"
            >
              <a href={`mailto:${PROFILE.email}`} className="hover:underline underline-offset-4">
                {PROFILE.email}
              </a>
            </p>
          </div>
          <div className="no-print mt-6 flex flex-wrap gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 rounded-md bg-[#0A192F] dark:bg-[#F1F5F9] px-4 py-2 text-xs font-medium text-[#FFFFFF] dark:text-[#060A14] hover:bg-[#061021] dark:hover:bg-[#E2E8F0] transition-colors"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.writeEmail}</span>
            </a>
            <button
              type="button"
              onClick={() => handleCopy(PROFILE.email, 'email')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#F7F8FC] dark:bg-[#060A14] px-3.5 py-2 text-xs font-medium text-[#334155] dark:text-slate-300 hover:border-[#0A192F] dark:hover:border-[#2DD4BF] cursor-pointer"
            >
              {copiedKey === 'email' ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[#0F766E] dark:text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.copyEmail}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] border-t border-b border-[#DCE3EF] dark:border-[#1B2A42]">
          {profiles.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 py-3.5 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                  <span className="font-editorial text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#0A192F] dark:group-hover:text-[#2DD4BF] transition-colors">
                    {item.name}
                  </span>
                  <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
                    {item.handle}
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-[#475569] dark:text-slate-400">
                  {item.description}
                </p>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#64748B] group-hover:text-[#0A192F] dark:group-hover:text-[#2DD4BF] transition-colors"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
