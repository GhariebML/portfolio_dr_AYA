import { useState, type MouseEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Database,
  Download,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { EditorialFigure, SmartImageCanvas } from '../components/MediaLightbox';
import {
  FloatingChip,
  MagneticButton,
  StaggerContainer,
  StaggerItem,
} from '../components/MotionPrimitives';
import { RevealSection } from '../components/RevealSection';
import { SpotlightCard } from '../components/SpotlightCard';
import { useToast } from '../components/ToastProvider';
import { getLocalizedProfiles } from '../data/localizedRecords';
import { PHOTO_GALLERIES, PROFILE, RESEARCH_DATASETS, type MediaPhoto, type RoutePath } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

interface HomePageProps {
  lang: Language;
  onNavigate: (path: RoutePath) => void;
  onOpenGallery: (photos: MediaPhoto[], index: number) => void;
}

export function HomePage({ lang, onNavigate, onOpenGallery }: HomePageProps) {
  const [bioExpanded, setBioExpanded] = useState(true);
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [cardCopied, setCardCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { showToast } = useToast();

  const t = TRANSLATIONS[lang].home;
  const enh = TRANSLATIONS[lang].enhancements;
  const profiles = getLocalizedProfiles(lang);
  const isRtl = lang === 'ar';
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

  const handlePortraitLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  const newsPhotos: MediaPhoto[] = t.news
    .filter((n) => n.image)
    .map((n) => ({
      src: n.image!,
      alt: n.imageAlt ?? n.title,
      caption: `${n.title} — ${n.date}`,
    }));

  const trAll = TRANSLATIONS[lang];
  const featuredPhotos: MediaPhoto[] = [
    {
      ...PHOTO_GALLERIES.research[0],
      alt: trAll.research.galleryCaptions[0] ?? PHOTO_GALLERIES.research[0].alt,
      caption: trAll.research.galleryCaptions[0] ?? PHOTO_GALLERIES.research[0].caption,
    },
    {
      ...PHOTO_GALLERIES.innovation[0],
      alt: trAll.innovation.galleryCaptions[0] ?? PHOTO_GALLERIES.innovation[0].alt,
      caption: trAll.innovation.galleryCaptions[0] ?? PHOTO_GALLERIES.innovation[0].caption,
    },
    {
      ...PHOTO_GALLERIES.teaching[1],
      alt: trAll.teaching.galleryCaptions[1] ?? PHOTO_GALLERIES.teaching[1].alt,
      caption: trAll.teaching.galleryCaptions[1] ?? PHOTO_GALLERIES.teaching[1].caption,
    },
    {
      ...PHOTO_GALLERIES.recognition[1],
      alt: trAll.recognition.galleryCaptions[1] ?? PHOTO_GALLERIES.recognition[1].alt,
      caption: trAll.recognition.galleryCaptions[1] ?? PHOTO_GALLERIES.recognition[1].caption,
    },
  ];

  const handleCopyCredentialBio = async () => {
    const text = t.credentialCard.copyText;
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
    setCardCopied(true);
    showToast(enh.toasts.bioCopied);
    window.setTimeout(() => setCardCopied(false), 2000);
  };

  return (
    <div className="space-y-12 sm:space-y-16 lg:space-y-20">
      {/* Architectural Split-Screen Monograph Hero */}
      <section aria-labelledby="hero-heading" className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-4 -inset-y-6 -z-10 rounded-3xl aurora-hero-mesh architectural-grid-bg opacity-90 [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_96%)]"
        />
        <StaggerContainer className="grid grid-cols-1 gap-9 lg:gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left/Start Column: High-Authority Editorial Typography */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <StaggerItem>
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#0D9488]/25 dark:border-[#2DD4BF]/30 bg-[#FFFFFF]/90 dark:bg-[#0D1526]/90 px-3.5 py-1.5 text-[11.5px] font-semibold text-[#0F172A] dark:text-slate-200 shadow-xs backdrop-blur-md">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[#0D9488] dark:bg-[#2DD4BF] pulse-gold-dot"
                />
                <span>{enh.heroStatus}</span>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold tracking-wide text-[#0D9488] dark:text-[#2DD4BF]">
                {t.kickerItems.map((item, idx) => (
                  <span key={item} className="inline-flex items-center gap-2.5">
                    {idx > 0 && <span aria-hidden="true" className="text-[#B8863B] dark:text-[#E5C17B]">·</span>}
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </StaggerItem>

            <StaggerItem>
              <h1
                id="hero-heading"
                className={`font-editorial text-gradient-signature text-balance mt-4 pb-1 font-semibold tracking-tight ${
                  isRtl
                    ? 'text-[clamp(1.85rem,3.35vw,2.85rem)] leading-[1.46]'
                    : 'text-[clamp(2.4rem,4.5vw,3.65rem)] leading-[1.1]'
                }`}
              >
                {t.headline}
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-5 max-w-[60ch] text-[15.5px] leading-[1.85] text-[#334155] dark:text-slate-300">
                {t.subheadline}
              </p>
            </StaggerItem>

            <div className="mt-6 border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-5 space-y-2.5 text-sm">
              <p className="font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {t.fullName}{' '}
                <span className="font-normal text-[#64748B] dark:text-slate-400">
                  · {t.since}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {t.secondaryRoles.map((role) => (
                  <span
                    key={role}
                    className="inline-flex items-center rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF]/85 dark:bg-[#0D1526]/85 px-3 py-1 text-xs font-medium text-[#334155] dark:text-slate-200"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>

            {/* Complete Verified Academic Identifiers Bar — Touch-Swipe Rail on Mobile, Wrapped Grid on sm+ */}
            <div className="mt-4 -mx-1 px-1 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible sm:pb-0 text-xs">
              <a
                href={`mailto:${PROFILE.email}`}
                dir="ltr"
                className="inline-flex shrink-0 items-center rounded-md border border-[#0D9488]/30 dark:border-[#2DD4BF]/35 bg-[#0D9488]/8 dark:bg-[#2DD4BF]/10 px-2.5 py-1.5 sm:py-1 font-mono-data font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:bg-[#0D9488] hover:text-white dark:hover:bg-[#2DD4BF] dark:hover:text-[#060A14] transition-colors"
              >
                {PROFILE.email}
              </a>
              {profiles.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF]/80 dark:bg-[#0D1526]/80 px-2.5 py-1.5 sm:py-1 font-medium text-[#334155] dark:text-slate-300 hover:border-[#0D9488] hover:text-[#0A192F] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] transition-colors"
                >
                  <span>{item.name}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" aria-hidden="true" />
                </a>
              ))}
            </div>

            {/* Focused 2-CTA Hierarchy with Magnetic Physics & Mobile Full-Touch Width */}
            <StaggerItem className="no-print mt-7 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <MagneticButton
                onClick={() => onNavigate('/research')}
                className="cta-shimmer group inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0A192F] to-[#0F354A] dark:from-[#2DD4BF] dark:to-[#5EEAD4] px-6 py-3 text-sm font-semibold text-[#FFFFFF] dark:text-[#060A14] whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(10,25,47,0.5)] dark:shadow-[0_12px_28px_-10px_rgba(45,212,191,0.35)] cursor-pointer"
              >
                <span>{t.primaryCta}</span>
                <DirectionalArrow
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                  }`}
                  aria-hidden="true"
                />
              </MagneticButton>
              <MagneticButton
                onClick={() => onNavigate('/collaborate')}
                strength={0.16}
                className="inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#CBD5E1] dark:border-[#243652] glass-surface px-6 py-3 text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] whitespace-nowrap transition-colors duration-150 hover:border-[#0D9488] hover:text-[#0D9488] dark:hover:border-[#2DD4BF] dark:hover:text-[#2DD4BF] cursor-pointer"
              >
                <span>{t.secondaryCta}</span>
              </MagneticButton>
            </StaggerItem>
          </div>

          {/* Right/End Column: Double-Matted Museum Portrait Plate with Aurora Halo & 3D Specular Depth */}
          <StaggerItem className="lg:col-span-5 flex flex-col justify-center">
            <figure className="relative m-0 mx-auto w-full max-w-[355px] lg:max-w-[390px]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-[#0D9488]/20 via-transparent to-[#E5C17B]/25 blur-2xl dark:from-[#2DD4BF]/20 dark:to-[#E5C17B]/20"
              />
              <div
                onMouseMove={handlePortraitMove}
                onMouseLeave={handlePortraitLeave}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
                className="relative archival-plate glass-surface rounded-2xl border border-[#DCE3EF] dark:border-[#1B2A42] p-3.5 transition-[transform,border-color] duration-200 ease-out hover:border-[#0D9488]/75 dark:hover:border-[#2DD4BF]/65 will-change-transform"
              >
                <div className="rounded-[10px] border border-[#B8863B]/30 dark:border-[#E5C17B]/25 p-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenGallery(
                        [
                          {
                            src: PROFILE.headshotSrc,
                            alt: t.fullName,
                            caption: `${t.fullName} — ${t.since}`,
                          },
                        ],
                        0
                      )
                    }
                    className="relative block w-full overflow-hidden rounded-[7px] bg-[#E2E8F0] dark:bg-[#060A14] aspect-[10/11] cursor-zoom-in"
                  >
                    {!portraitFailed ? (
                      <img
                        src={PROFILE.headshotSrc}
                        alt={t.fullName}
                        width={390}
                        height={428}
                        fetchPriority="high"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitFailed(true)}
                        className="h-full w-full object-cover object-center transition-transform duration-300 ease-out hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center p-6 text-center font-editorial text-xl text-[#475569]">
                        {t.fullName}
                      </div>
                    )}
                  </button>
                </div>

                {/* Floating Verified Academic Credential Pill (Zero Truncation + Gentle Levitation) */}
                <FloatingChip
                  phase={1}
                  className="no-print pointer-events-none absolute -bottom-4 inset-x-4 flex items-center gap-2.5 rounded-xl border border-[#E5C17B]/45 bg-[#0A192F]/95 dark:bg-[#09101E]/95 px-3.5 py-2.5 text-[#F7F8FC] shadow-[0_18px_36px_-12px_rgba(6,16,33,0.75)] backdrop-blur-md"
                >
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-gradient-to-tr from-[#0D9488]/30 to-[#E5C17B]/30 text-[#E5C17B] ring-1 ring-[#E5C17B]/35">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11.5px] font-semibold leading-snug text-[#F7F8FC]">
                      {enh.portraitBadgeTitle}
                    </div>
                    <div className="text-[10.5px] leading-snug text-[#CBD5E1]">
                      {enh.portraitBadgeSub}
                    </div>
                  </div>
                </FloatingChip>
              </div>
              <figcaption className="mt-7 flex items-center justify-between gap-2 text-xs text-[#64748B] dark:text-slate-400">
                <span>
                  <span className="font-editorial font-semibold text-sm text-[#B8863B] dark:text-[#E5C17B]">
                    {t.plateLabel}
                  </span>{' '}
                  · {t.location}
                </span>
                <span className="font-mono-data text-[11px]">
                  {t.idPrefix}{' '}
                  <span dir="ltr" className="inline-block">
                    {PROFILE.orcid}
                  </span>
                </span>
              </figcaption>
            </figure>
          </StaggerItem>
        </StaggerContainer>

        {/* 4 Glass Bento Quantitative Proof Cards */}
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.metrics.map((metric, idx) => {
            const MetricIcons = [BookOpen, TrendingUp, ShieldCheck, Award];
            const MetricIcon = MetricIcons[idx % MetricIcons.length];

            const inner = (
              <SpotlightCard className="group relative flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EF] dark:border-[#1B2A42] glass-surface p-5 sm:p-6 hover:border-[#0D9488]/70 dark:hover:border-[#2DD4BF]/60">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-[2.5px] rounded-b-full bg-gradient-to-r from-[#0D9488] via-[#2DD4BF] to-[#E5C17B] opacity-70 transition-opacity duration-200 group-hover:opacity-100"
                />
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#0D9488]/20 dark:border-[#2DD4BF]/25 bg-[#0D9488]/10 dark:bg-[#2DD4BF]/12 text-[#0D9488] dark:text-[#2DD4BF]">
                      <MetricIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {metric.href ? (
                      <ArrowUpRight className="h-4 w-4 text-[#64748B] opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0D9488] dark:group-hover:text-[#2DD4BF] group-hover:opacity-100" />
                    ) : (
                      <DirectionalArrow className="h-4 w-4 text-[#64748B] opacity-55 transition-transform duration-200 group-hover:text-[#0D9488] dark:group-hover:text-[#2DD4BF] group-hover:opacity-100" />
                    )}
                  </div>
                  <div className="mt-4 font-editorial text-gradient-signature text-[2.5rem] leading-none font-semibold tabular-nums">
                    <AnimatedCounter value={metric.value} />
                  </div>
                  <div className="mt-2.5 text-sm font-semibold text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#0D9488] dark:group-hover:text-[#2DD4BF] transition-colors">
                    {metric.label}
                  </div>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#64748B] dark:text-slate-400">
                  {metric.detail}
                </p>
              </SpotlightCard>
            );

            if (metric.href) {
              return (
                <a
                  key={metric.label}
                  href={metric.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block h-full"
                >
                  {inner}
                </a>
              );
            }

            return (
              <button
                key={metric.label}
                type="button"
                onClick={() => metric.route && onNavigate(metric.route)}
                className="block h-full w-full text-start cursor-pointer"
              >
                {inner}
              </button>
            );
          })}
        </div>

        {/* Dedicated Separate Research Dataset Line (Not Counted Inside the 33 Publications) */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF]/80 dark:bg-[#0D1526]/80 px-4 py-3 text-xs">
          <div className="flex items-center gap-2.5 text-[#334155] dark:text-slate-200">
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0D9488]/12 dark:bg-[#2DD4BF]/15 text-[#0D9488] dark:text-[#2DD4BF]">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-medium leading-relaxed">{t.datasetLine}</span>
          </div>
          <a
            href={RESEARCH_DATASETS[0].url}
            target="_blank"
            rel="noreferrer"
            dir="ltr"
            className="inline-flex items-center gap-1 font-mono-data text-[11px] font-semibold text-[#0D9488] dark:text-[#2DD4BF] hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>DOI {RESEARCH_DATASETS[0].doi}</span>
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Signature Aurora Sapphire-to-Teal Institutional Pillar Band */}
      <RevealSection variant="scale">
        <section
          aria-labelledby="pillars-band-heading"
          className="relative overflow-hidden archival-plate aurora-executive-band rounded-2xl border border-[#1E3A5F] px-6 py-9 text-[#F7F8FC] sm:px-10 sm:py-11"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -end-24 h-80 w-80 rounded-full bg-[#2DD4BF]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -start-20 h-72 w-72 rounded-full bg-[#E5C17B]/12 blur-3xl"
          />
        <div className="relative flex flex-col gap-4 border-b border-[#2DD4BF]/20 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#E5C17B]">
              {t.executiveBand.eyebrow}
            </p>
            <h2
              id="pillars-band-heading"
              className="font-editorial text-balance mt-2 text-3xl font-semibold leading-tight text-[#F7F8FC] sm:text-[2.15rem]"
            >
              {t.executiveBand.title}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
              {t.executiveBand.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/research')}
            className="no-print group inline-flex items-center gap-2 self-start rounded-lg border border-[#E5C17B]/45 bg-[#E5C17B]/10 px-4 py-2 text-xs font-semibold text-[#F1F5F9] hover:bg-[#E5C17B] hover:text-[#060A14] transition-colors whitespace-nowrap cursor-pointer lg:self-auto"
          >
            <span>{t.executiveBand.ctaLabel}</span>
            <DirectionalArrow
              className={`h-3.5 w-3.5 transition-transform duration-150 ${
                isRtl ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="relative mt-7 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6">
          {t.executiveBand.pillars.map((pillar) => (
            <div
              key={pillar.num}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors duration-200 hover:border-[#2DD4BF]/40 hover:bg-white/[0.07]"
            >
              <span className="inline-flex items-center rounded-md bg-[#E5C17B]/15 px-2.5 py-0.5 font-editorial text-xl font-semibold text-[#E5C17B]">
                {pillar.num}
              </span>
              <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#F7F8FC]">
                {pillar.title}
              </h3>
              <p className="mt-2 text-xs leading-[1.8] text-[#CBD5E1]">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </section>
      </RevealSection>

      {/* Signature Documented Visual Archive Showcase (Uncropped Museum Framing) */}
      <RevealSection>
        <section aria-labelledby="visual-showcase-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-4">
            <div>
              <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                {enh.visualShowcaseKicker}
              </p>
              <h2
                id="visual-showcase-heading"
                className="font-editorial mt-1.5 text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
              >
                {enh.visualShowcaseHeading}
              </h2>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPhotos.map((photo, idx) => (
              <EditorialFigure
                key={photo.src}
                photo={photo}
                figureNumber={lang === 'ar' ? `صورة 0${idx + 1}` : `Fig. 0${idx + 1}`}
                aspectClass="aspect-[4/4]"
                priority={idx < 2}
                onClick={() => onOpenGallery(featuredPhotos, idx)}
              />
            ))}
          </div>
        </section>
      </RevealSection>

      {/* Tonal Warm Limestone Band: Academic Biography + Same-Language Official Credential Card */}
      <RevealSection>
      <section
        aria-labelledby="about-heading"
        className="rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8]/80 dark:bg-[#0D1526]/90 p-7 sm:p-10"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Primary Biography Column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="font-mono-data text-[11px] font-semibold tracking-wider text-[#0D9488] dark:text-[#2DD4BF]">
                {t.bioKicker}
              </p>
              <h2
                id="about-heading"
                className="font-editorial mt-2 text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9] sm:text-[2.15rem]"
              >
                {t.bioTitle}
              </h2>
              <p className="mt-1.5 text-xs text-[#64748B] dark:text-slate-400">
                {t.bioSubtitle}
              </p>

              <div className="mt-5 max-w-prose space-y-4 text-[15.5px] leading-[1.9] text-[#1E293B] dark:text-slate-300">
                <p className={isRtl ? 'leading-[1.95]' : 'editorial-dropcap'}>
                  {t.shortBio}
                </p>
                {bioExpanded && t.longBio.map((para, idx) => <p key={idx}>{para}</p>)}
              </div>
            </div>

            <div className="no-print mt-6 flex flex-wrap items-center gap-4 border-t border-[#DCE3EF] dark:border-[#1B2A42] pt-5">
              <button
                type="button"
                onClick={() => setBioExpanded((v) => !v)}
                aria-expanded={bioExpanded}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>{bioExpanded ? t.collapseBio : t.expandBio}</span>
                {bioExpanded ? (
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#243652]">
                ·
              </span>

              <a
                href={PROFILE.cvHref}
                download="Aya-Hossam-CV.pdf"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] dark:text-[#F1F5F9] hover:text-[#0D9488] dark:hover:text-[#2DD4BF] transition-colors"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.downloadFullCv}</span>
              </a>
            </div>
          </div>

          {/* Official Academic Credential Card — Strictly Active Language Only */}
          <aside className="lg:col-span-5 flex flex-col justify-between rounded-lg border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#060A14] p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[#E8EEF7] dark:border-[#1B2A42] pb-3">
                <span className="font-mono-data text-[11px] font-semibold tracking-wide text-[#0D9488] dark:text-[#2DD4BF]">
                  {t.credentialCard.eyebrow}
                </span>
                <span className="font-mono-data text-[11px] text-[#64748B] dark:text-slate-400">
                  {t.idPrefix}{' '}
                  <span dir="ltr" className="inline-block">
                    {PROFILE.orcid}
                  </span>
                </span>
              </div>

              <h3 className="font-editorial mt-4 text-2xl font-bold leading-snug text-[#0A192F] dark:text-[#F1F5F9]">
                {t.credentialCard.name}
              </h3>

              <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#334155] dark:text-slate-200">
                {t.credentialCard.rank}
              </p>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-slate-400">
                {t.credentialCard.institution}
              </p>

              <ul className="mt-4 space-y-2.5 border-t border-[#E8EEF7] dark:border-[#1B2A42] pt-4 text-xs leading-relaxed text-[#334155] dark:text-slate-300">
                {t.credentialCard.roles.map((role) => (
                  <li key={role} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-0.5 text-[#0D9488] dark:text-[#2DD4BF] shrink-0"
                    >
                      —
                    </span>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="no-print mt-5 flex items-center justify-between gap-3 border-t border-[#E8EEF7] dark:border-[#1B2A42] pt-4">
              <button
                type="button"
                onClick={handleCopyCredentialBio}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4 cursor-pointer"
              >
                {cardCopied ? (
                  <>
                    <Check
                      className="h-3.5 w-3.5 text-[#0F766E] dark:text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{t.credentialCard.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.credentialCard.copyBtn}</span>
                  </>
                )}
              </button>
              <span className="text-xs text-[#64748B] dark:text-slate-500">
                {t.credentialCard.copyHint}
              </span>
            </div>
          </aside>
        </div>
      </section>
      </RevealSection>

      {/* Monograph Dossier Directory */}
      <RevealSection>
      <section aria-labelledby="chapters-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-4">
          <h2
            id="chapters-heading"
            className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
          >
            {t.chaptersHeading}
          </h2>
          <span dir="ltr" className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
            {t.chaptersRange}
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {t.chapters.map((chap) => (
            <SpotlightCard
              key={chap.path}
              as="button"
              onClick={() => onNavigate(chap.path)}
              className="group flex flex-col justify-between rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-5 text-start hover:border-[#0D9488] dark:hover:border-[#2DD4BF] cursor-pointer"
            >
              <div>
                <span className="inline-flex items-center rounded-md bg-[#EEF2F8] dark:bg-[#111C33] px-2 py-0.5 font-mono-data text-xs font-semibold text-[#B8863B] dark:text-[#E5C17B]">
                  {chap.num}
                </span>
                <h3 className="font-editorial mt-3 text-xl font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9] group-hover:text-[#0D9488] dark:group-hover:text-[#2DD4BF] transition-colors">
                  {chap.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
                  {chap.summary}
                </p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] dark:text-[#2DD4BF]">
                <span>{t.chaptersEnter}</span>
                <DirectionalArrow
                  className={`h-3 w-3 transition-transform duration-150 ${
                    isRtl ? 'group-hover:-translate-x-0.5' : 'group-hover:translate-x-0.5'
                  }`}
                  aria-hidden="true"
                />
              </span>
            </SpotlightCard>
          ))}
        </div>
      </section>
      </RevealSection>

      {/* Editorial Activity Ledger */}
      <RevealSection>
      <section aria-labelledby="news-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#DCE3EF] dark:border-[#1B2A42] pb-4">
          <h2
            id="news-heading"
            className="font-editorial text-3xl font-semibold text-[#0F172A] dark:text-[#F1F5F9]"
          >
            {t.newsHeading}
          </h2>
          <span className="font-mono-data text-xs text-[#64748B] dark:text-slate-400">
            {t.updatedLabel}
          </span>
        </div>

        <div className="divide-y divide-[#DCE3EF] dark:divide-[#1B2A42] border-b border-[#DCE3EF] dark:border-[#1B2A42]">
          {t.news.map((item) => {
            const galleryIdx = item.image
              ? newsPhotos.findIndex((p) => p.src === item.image)
              : -1;
            return (
              <article
                key={item.title}
                className="grid grid-cols-1 gap-6 py-7 md:grid-cols-12 md:items-start"
              >
                <div className="md:col-span-3">
                  <div className="font-mono-data text-xs font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                    {item.date}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#0D9488] dark:text-[#2DD4BF]">
                    {item.category}
                  </div>
                </div>

                <div className={item.image ? 'md:col-span-6' : 'md:col-span-9'}>
                  <h3 className="font-editorial text-2xl font-semibold leading-snug text-[#0F172A] dark:text-[#F1F5F9]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-slate-300">
                    {item.summary}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0A192F] dark:text-[#2DD4BF] hover:underline underline-offset-4"
                    >
                      <span>{t.linkedinAction}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {item.image && galleryIdx >= 0 && (
                  <div className="md:col-span-3">
                    <div className="rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-1.5 shadow-xs">
                      <SmartImageCanvas
                        src={item.image}
                        alt={item.imageAlt ?? item.title}
                        aspectClass="aspect-[4/3]"
                        onClick={() => onOpenGallery(newsPhotos, galleryIdx)}
                      />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>
      </RevealSection>
    </div>
  );
}
