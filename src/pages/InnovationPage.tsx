import { ArrowUpRight, Play } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { EditorialBentoGallery } from '../components/MediaLightbox';
import { RevealSection } from '../components/RevealSection';
import { SpotlightCard } from '../components/SpotlightCard';
import { PHOTO_GALLERIES, type MediaPhoto } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface InnovationPageProps {
  lang: Language;
  onOpenGallery: (photos: MediaPhoto[], index: number) => void;
}

export function InnovationPage({ lang, onOpenGallery }: InnovationPageProps) {
  const t = TRANSLATIONS[lang].innovation;
  const localizedPhotos: MediaPhoto[] = PHOTO_GALLERIES.innovation.map((photo, idx) => ({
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

      {/* Hairline 4-Column CISU Impact Ledger */}
      <section aria-label={t.kicker}>
        <div className="border-t border-b border-[#DCE3EF] dark:border-[#1B2A42]">
          <div className="grid grid-cols-1 divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x rtl:lg:divide-x-reverse">
            {t.metrics.map((item) => (
              <div key={item.label} className="px-4 py-6 sm:px-6">
                <div className="font-editorial text-gradient-signature text-[2.65rem] leading-none font-semibold tabular-nums">
                  <AnimatedCounter value={item.value} />
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-3 text-xs text-[#64748B] dark:text-slate-500">{t.metricsSource}</p>
      </section>

      {/* International Competition Podiums */}
      <RevealSection>
      <section>
        <div className="border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-4">
          <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {t.podiumsHeading}
          </h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {t.podiums.map((result) => (
            <SpotlightCard
              key={result.project}
              as="article"
              className="rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 hover:border-[#0D9488]/70 dark:hover:border-[#2DD4BF]/60"
            >
              <p className="font-mono-data text-xs font-semibold text-[#B8863B] dark:text-[#E5C17B]">
                {result.rank}
              </p>
              <h3 className="font-editorial mt-2 text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {result.project}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                {result.detail}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>
      </RevealSection>

      {/* Asymmetric Editorial Bento Spread */}
      <section className="border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-12">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {t.galleryHeading}
          </h2>
          <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
            {t.galleryHint}
          </span>
        </div>
        <EditorialBentoGallery
          photos={localizedPhotos}
          lang={lang}
          onOpenGallery={onOpenGallery}
        />
      </section>

      {/* Flagship Institutional Events */}
      <section className="border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-12">
        <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
          {t.eventsHeading}
        </h2>
        <div className="mt-6 divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] border-t border-b border-[#DCE3EF] dark:border-[#1B2A42]">
          {t.events.map((ev) => (
            <div
              key={ev.name}
              className="grid grid-cols-1 gap-2 py-5 md:grid-cols-12 md:items-baseline"
            >
              <div className="md:col-span-3 font-mono-data text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                {ev.date}
              </div>
              <div className="md:col-span-4 font-editorial text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {ev.name}
              </div>
              <p className="md:col-span-5 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                {ev.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Student Prototype Films in Warm Limestone Archival Band */}
      <section className="archival-plate rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/80 dark:bg-[#0D1526] p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {t.filmsHeading}
          </h2>
          <a
            href="https://drive.google.com/file/d/1XfKZj80T_Ya1BFZmiJYDRGTR6CNq-3Vc/view"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>{t.watchFullFilm}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          {t.films.map((film) => (
            <a
              key={film.title}
              href={film.href}
              target="_blank"
              rel="noreferrer"
              className="group flex flex-col justify-between rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14]/80 p-5 transition-colors hover:border-[#0D9488] dark:hover:border-[#2DD4BF]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#0A192F] dark:text-[#2DD4BF]">
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span>{t.videoDemoLabel}</span>
                  </span>
                  <span dir="ltr" className="font-mono-data">
                    {film.duration}
                  </span>
                </div>
                <h3 className="font-editorial mt-2.5 text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#0A192F] dark:group-hover:text-[#2DD4BF] transition-colors">
                  {film.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                  {film.description}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF]">
                <span>{t.openDrive}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
