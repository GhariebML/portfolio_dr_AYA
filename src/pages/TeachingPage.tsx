import { EditorialBentoGallery } from '../components/MediaLightbox';
import { RevealSection } from '../components/RevealSection';
import { SpotlightCard } from '../components/SpotlightCard';
import { PHOTO_GALLERIES, type MediaPhoto } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface TeachingPageProps {
  lang: Language;
  onOpenGallery: (photos: MediaPhoto[], index: number) => void;
}

export function TeachingPage({ lang, onOpenGallery }: TeachingPageProps) {
  const t = TRANSLATIONS[lang].teaching;
  const localizedPhotos: MediaPhoto[] = PHOTO_GALLERIES.teaching.map((photo, idx) => ({
    ...photo,
    alt: t.galleryCaptions[idx] ?? photo.alt,
    caption: t.galleryCaptions[idx] ?? photo.caption,
  }));

  return (
    <div className="space-y-18">
      {/* Chapter Header */}
      <header className="border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-8 max-w-3xl">
        <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
          {t.kicker}
        </p>
        <h1 className="font-editorial text-gradient-signature text-balance mt-3 pb-1 text-4xl font-semibold sm:text-5xl leading-[1.14] rtl:text-[clamp(1.9rem,3.3vw,2.8rem)] rtl:leading-[1.46]">
          {t.headline}
        </h1>
        <p className="mt-4 text-[15.5px] leading-[1.85] text-[#334155] dark:text-slate-300">
          {t.lead}
        </p>
      </header>

      {/* MCIT Digilians National Leadership Pillars */}
      <section aria-labelledby="digilians-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-4">
          <h2
            id="digilians-heading"
            className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
          >
            {t.digiliansHeading}
          </h2>
          <span className="font-mono-data text-xs font-semibold text-[#0F766E] dark:text-emerald-400">
            {t.digiliansMeta}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.digiliansRoles.map((role, idx) => (
            <RevealSection key={role.index} delayMs={idx * 60}>
              <SpotlightCard
                as="article"
                className="h-full rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 hover:border-[#0D9488]/70 dark:hover:border-[#2DD4BF]/60"
              >
                <span className="font-mono-data text-xs font-semibold text-[#B8863B] dark:text-[#E5C17B]">
                  {t.rolePrefix} {role.index}
                </span>
                <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {role.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  {role.detail}
                </p>
              </SpotlightCard>
            </RevealSection>
          ))}
        </div>

        {/* Signature Aurora Sapphire-to-Teal Archival Pull Quote */}
        <blockquote className="aurora-executive-band relative overflow-hidden my-12 rounded-2xl border border-[#1E3A5F] px-6 py-11 text-center text-[#F7F8FC] shadow-[0_18px_40px_-18px_rgba(6,16,33,0.65)]">
          <div
            className="mx-auto mb-5 h-px w-20 bg-gradient-to-r from-transparent via-[#E5C17B] to-transparent"
            aria-hidden="true"
          />
          <p className="font-editorial text-3xl italic text-[#F7F8FC] sm:text-4xl leading-snug">
            {t.pullQuote}
          </p>
          <div
            className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-[#2DD4BF] to-transparent"
            aria-hidden="true"
          />
        </blockquote>

        {/* Editorial Bento Gallery */}
        <EditorialBentoGallery
          photos={localizedPhotos}
          lang={lang}
          onOpenGallery={onOpenGallery}
        />
      </section>

      {/* Complete Academic Degrees & Dissertations Ledger */}
      <section
        aria-labelledby="degrees-heading"
        className="border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-12"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-4">
          <div>
            <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
              {t.degreesKicker}
            </p>
            <h2
              id="degrees-heading"
              className="font-editorial mt-1.5 text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
            >
              {t.degreesHeading}
            </h2>
          </div>
          <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
            {t.degreesInstitution}
          </span>
        </div>

        <ol className="divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] border-b border-[#DCE3EF] dark:border-[#1B2A42]">
          {t.degrees.map((deg) => (
            <li
              key={`${deg.year}-${deg.degree}`}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-2 font-mono-data text-sm font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                {deg.year}
              </div>
              <div className="md:col-span-10">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    {deg.degree}
                  </h3>
                  {deg.distinction && (
                    <span className="font-mono-data text-xs font-semibold text-[#0F766E] dark:text-emerald-400">
                      {deg.distinction}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                  {deg.institution}
                </p>
                {deg.thesisTitle && (
                  <p className="mt-2.5 text-sm text-[#0F172A] dark:text-[#F1F5F9]">
                    <span className="font-mono-data text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF]">
                      {deg.thesisLabel}:
                    </span>{' '}
                    <span className="font-editorial italic text-lg">{deg.thesisTitle}</span>
                  </p>
                )}
                {deg.notes && (
                  <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                    {deg.notes}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Engineering, AI & Academic Governance Competency Matrix (Zero-Pill Editorial Columns) */}
      <section
        aria-labelledby="competencies-heading"
        className="archival-plate rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/80 dark:bg-[#0D1526] p-6 sm:p-9"
      >
        <div className="border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-5">
          <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
            {t.stackKicker}
          </p>
          <h2
            id="competencies-heading"
            className="font-editorial mt-1.5 text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
          >
            {t.stackHeading}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-slate-400">
            {t.stackLead}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {t.competencies.map((group) => (
            <article
              key={group.index}
              className="rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14]/80 p-6"
            >
              <span className="font-mono-data text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                {t.pillarPrefix} {group.index}
              </span>
              <h3 className="font-editorial mt-1.5 text-2xl font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9]">
                {group.category}
              </h3>
              <p className="mt-1 text-xs text-[#64748B] dark:text-slate-400">{group.subtitle}</p>
              <ul className="mt-4 divide-y divide-[#E8EEF7] dark:divide-[#1B2A42] border-t border-[#E8EEF7] dark:border-[#1B2A42]">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="py-2 text-xs font-medium text-[#334155] dark:text-slate-300"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Academic Appointments at Benha University */}
      <section className="border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-12">
        <div className="max-w-3xl">
          <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {t.appointmentsHeading}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-400">
            {t.appointmentsLead}
          </p>
        </div>

        <div className="mt-6 divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] border-t border-b border-[#DCE3EF] dark:border-[#1B2A42]">
          {t.careerTimeline.map((step) => (
            <div
              key={step.period}
              className="grid grid-cols-1 gap-3 py-6 md:grid-cols-12 md:items-start"
            >
              <div className="md:col-span-3 font-mono-data text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                {step.period}
              </div>
              <div className="md:col-span-9">
                <h3 className="font-editorial text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                  {step.role}
                </h3>
                <p className="mt-0.5 text-xs font-medium text-[#64748B] dark:text-slate-400">
                  {step.institution}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                  {step.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
