import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { EditorialBentoGallery } from '../components/MediaLightbox';
import { RevealSection } from '../components/RevealSection';
import { SpotlightCard } from '../components/SpotlightCard';
import { PHOTO_GALLERIES, type MediaPhoto } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface RecognitionPageProps {
  lang: Language;
  onOpenGallery: (photos: MediaPhoto[], index: number) => void;
}

export function RecognitionPage({ lang, onOpenGallery }: RecognitionPageProps) {
  const timelineRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 30%'],
  });
  const spineProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const t = TRANSLATIONS[lang].recognition;
  const localizedPhotos: MediaPhoto[] = PHOTO_GALLERIES.recognition.map((photo, idx) => ({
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

      {/* Prominent Ceremony & Awards Photo Showcase (Top of Page, Zero-Crop) */}
      <section aria-labelledby="recognition-gallery-heading">
        <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-3">
          <h2
            id="recognition-gallery-heading"
            className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
          >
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

      {/* Architectural Spine Timeline */}
      <RevealSection>
      <section aria-labelledby="milestones-heading">
        <h2
          id="milestones-heading"
          className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
        >
          {t.milestonesHeading}
        </h2>
        <ol
          ref={timelineRef}
          className="relative mt-8 space-y-6 ps-6 sm:ps-8 before:absolute before:inset-y-2 before:start-0 before:w-[2px] before:bg-[#DCE3EF] dark:before:bg-[#1B2A42]"
        >
          {/* Scroll-Linked Luminous Progress Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: spineProgress }}
            className="pointer-events-none absolute inset-y-2 start-0 w-[2.5px] origin-top rounded-full bg-gradient-to-b from-[#0D9488] via-[#2DD4BF] to-[#E5C17B] shadow-[0_0_12px_rgba(45,212,191,0.55)]"
          />
          {t.milestones.map((item, idx) => (
            <li key={item.year} className="relative">
              <span
                aria-hidden="true"
                className="absolute -start-[30px] sm:-start-[38px] top-3 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#0D9488] dark:border-[#2DD4BF] bg-[#F7F8FC] dark:bg-[#060A14] ring-4 ring-[#F7F8FC] dark:ring-[#060A14]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#B8863B] dark:bg-[#E5C17B]" />
              </span>
              <RevealSection delayMs={idx * 45}>
                <SpotlightCard className="rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-5 hover:border-[#0D9488]/70 dark:hover:border-[#2DD4BF]/60">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                      {item.title}
                    </h3>
                    <span className="inline-flex items-center rounded-full border border-[#B8863B]/35 dark:border-[#E5C17B]/35 bg-[#F7F8FC] dark:bg-[#060A14] px-2.5 py-0.5 font-mono-data text-xs font-semibold text-[#B8863B] dark:text-[#E5C17B]">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    {item.detail}
                  </p>
                </SpotlightCard>
              </RevealSection>
            </li>
          ))}
        </ol>
      </section>
      </RevealSection>

      {/* Institutional Honors in Warm Limestone Archival Band */}
      <RevealSection>
      <section className="archival-plate rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/80 dark:bg-[#0D1526] p-6 sm:p-8">
        <h2 className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
          {t.honorsHeading}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {t.honors.map((award) => (
            <SpotlightCard
              key={award.title}
              as="article"
              className="rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14]/85 p-5 hover:border-[#B8863B]/65 dark:hover:border-[#E5C17B]/55"
            >
              <span className="font-mono-data text-xs font-semibold text-[#B8863B] dark:text-[#E5C17B]">
                {award.period}
              </span>
              <h3 className="font-editorial mt-1.5 text-xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {award.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                {award.detail}
              </p>
            </SpotlightCard>
          ))}
        </div>
      </section>
      </RevealSection>
    </div>
  );
}
