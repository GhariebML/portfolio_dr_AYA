import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { MediaPhoto } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

export interface LightboxState {
  photos: MediaPhoto[];
  index: number;
}

const KNOWN_ORIENTATIONS: Record<string, 'portrait' | 'landscape' | 'square'> = {
  '/media/podium-arab-league.jpg': 'portrait',
  '/media/best-teacher.jpg': 'portrait',
  '/media/digilians-badge.jpg': 'portrait',
  '/media/digilians-ict.jpg': 'portrait',
  '/media/headshot.jpg': 'portrait',
  '/media/expo-plaque.jpg': 'square',
  '/media/dean-certificate.jpg': 'landscape',
  '/media/digilians-forum.jpg': 'landscape',
  '/media/expo-winners.jpg': 'landscape',
  '/media/ibc-committee.jpg': 'landscape',
  '/media/mepcon-group.jpg': 'landscape',
  '/media/phd-defense.jpg': 'landscape',
  '/media/thesis-defense.jpg': 'landscape',
};

export function resolvePhotoOrientation(
  photo: Pick<MediaPhoto, 'src' | 'orientation'>
): 'portrait' | 'landscape' | 'square' {
  return photo.orientation ?? KNOWN_ORIENTATIONS[photo.src] ?? 'landscape';
}

interface SmartImageCanvasProps {
  src: string;
  alt: string;
  aspectClass?: string;
  priority?: boolean;
  onClick?: () => void;
}

export function SmartImageCanvas({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  priority = false,
  onClick,
}: SmartImageCanvasProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group/img relative block w-full overflow-hidden rounded-[8px] border border-[#DCE3EF] dark:border-[#1E2C40] bg-[#0A192F]/5 dark:bg-[#060A14] text-start cursor-zoom-in ${aspectClass}`}
    >
      {!failed ? (
        <>
          {/* Layer 1: Luminous Ambient Frosted Backdrop (prevents letterbox bars while preserving 100% of foreground image) */}
          <img
            src={src}
            alt=""
            aria-hidden="true"
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover blur-2xl saturate-125 opacity-45 dark:opacity-35"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A192F]/18 via-transparent to-[#FFFFFF]/10 dark:from-[#060A14]/45 dark:to-transparent"
          />
          {/* Layer 2: Crisp Zero-Crop Full Frame */}
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="relative z-10 h-full w-full object-contain p-1.5 transition-transform duration-300 ease-out group-hover/img:scale-[1.022] drop-shadow-[0_10px_22px_rgba(10,25,47,0.22)]"
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-xs text-[#475569] dark:text-slate-400">
          <span className="font-editorial text-base font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
            {alt}
          </span>
        </div>
      )}
      <span
        aria-hidden="true"
        className="no-print absolute z-20 end-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-[#0A192F]/85 text-[#F7F8FC] shadow-md opacity-85 transition-all duration-200 group-hover/img:opacity-100 group-hover/img:scale-105"
      >
        <Maximize2 className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

interface EditorialFigureProps {
  photo: MediaPhoto;
  figureNumber?: string;
  aspectClass?: string;
  priority?: boolean;
  onClick: () => void;
}

export function EditorialFigure({
  photo,
  figureNumber,
  aspectClass,
  priority = false,
  onClick,
}: EditorialFigureProps) {
  const orientation = resolvePhotoOrientation(photo);
  const resolvedAspect =
    aspectClass ??
    (orientation === 'portrait'
      ? 'aspect-[4/5]'
      : orientation === 'square'
        ? 'aspect-square'
        : 'aspect-[16/10]');

  return (
    <figure className="group m-0 flex h-full flex-col justify-between rounded-2xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#FFFFFF] dark:bg-[#0D1526] p-3 archival-plate transition-colors duration-200 hover:border-[#0D9488]/70 dark:hover:border-[#2DD4BF]/60">
      <SmartImageCanvas
        src={photo.src}
        alt={photo.alt}
        aspectClass={resolvedAspect}
        priority={priority}
        onClick={onClick}
      />
      <figcaption className="mt-3 px-1 text-xs leading-relaxed text-[#334155] dark:text-slate-300">
        {figureNumber && (
          <span className="inline-flex items-center rounded bg-[#EEF2F8] dark:bg-[#111C33] px-1.5 py-0.5 font-mono-data text-[10.5px] font-semibold text-[#0D9488] dark:text-[#2DD4BF] me-2">
            {figureNumber}
          </span>
        )}
        <span>{photo.caption}</span>
      </figcaption>
    </figure>
  );
}

interface EditorialBentoGalleryProps {
  photos: MediaPhoto[];
  lang?: Language;
  onOpenGallery: (photos: MediaPhoto[], index: number) => void;
}

export function EditorialBentoGallery({
  photos,
  lang = 'en',
  onOpenGallery,
}: EditorialBentoGalleryProps) {
  if (photos.length === 0) return null;
  const figPrefix = lang === 'ar' ? 'لوحة' : 'Fig.';

  if (photos.length === 2) {
    const firstOrientation = resolvePhotoOrientation(photos[0]);
    const secondOrientation = resolvePhotoOrientation(photos[1]);
    const firstIsPortrait = firstOrientation === 'portrait';

    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-stretch">
        <div className={firstIsPortrait ? 'md:col-span-5' : 'md:col-span-6'}>
          <EditorialFigure
            photo={photos[0]}
            figureNumber={`${figPrefix} 01`}
            aspectClass={firstIsPortrait ? 'aspect-[4/5]' : 'aspect-[16/10]'}
            priority
            onClick={() => onOpenGallery(photos, 0)}
          />
        </div>
        <div className={firstIsPortrait ? 'md:col-span-7' : 'md:col-span-6'}>
          <EditorialFigure
            photo={photos[1]}
            figureNumber={`${figPrefix} 02`}
            aspectClass={secondOrientation === 'portrait' ? 'aspect-[4/5]' : 'aspect-[16/11]'}
            priority
            onClick={() => onOpenGallery(photos, 1)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
      {photos.map((photo, idx) => {
        const allLandscape = photos.every((p) => resolvePhotoOrientation(p) === 'landscape');
        return (
          <EditorialFigure
            key={photo.src}
            photo={photo}
            figureNumber={`${figPrefix} 0${idx + 1}`}
            aspectClass={allLandscape ? 'aspect-[16/10]' : 'aspect-[4/4]'}
            priority={idx < 3}
            onClick={() => onOpenGallery(photos, idx)}
          />
        );
      })}
    </div>
  );
}

interface LightboxModalProps {
  lang: Language;
  state: LightboxState | null;
  onChangeIndex: (nextIndex: number) => void;
  onClose: () => void;
}

export function LightboxModal({ lang, state, onChangeIndex, onClose }: LightboxModalProps) {
  const t = TRANSLATIONS[lang].lightbox;
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (!state) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (state.photos.length > 1) {
        if (e.key === 'ArrowRight') {
          onChangeIndex(
            lang === 'ar'
              ? (state.index - 1 + state.photos.length) % state.photos.length
              : (state.index + 1) % state.photos.length
          );
        } else if (e.key === 'ArrowLeft') {
          onChangeIndex(
            lang === 'ar'
              ? (state.index + 1) % state.photos.length
              : (state.index - 1 + state.photos.length) % state.photos.length
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lang, state, onChangeIndex, onClose]);

  if (!state) return null;
  const photo = state.photos[state.index];
  if (!photo) return null;

  const total = state.photos.length;
  const hasMultiple = total > 1;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 42) return;

    if (deltaX < 0) {
      onChangeIndex(lang === 'ar' ? (state.index - 1 + total) % total : (state.index + 1) % total);
    } else {
      onChangeIndex(lang === 'ar' ? (state.index + 1) % total : (state.index - 1 + total) % total);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#060B12]/92 p-3 sm:p-8 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="animate-monograph-enter relative max-h-[90dvh] max-w-5xl w-full overflow-hidden rounded-xl border border-[#1B2A42] bg-[#060A14] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[#1B2A42] px-5 py-3 text-xs text-slate-400">
          <span className="font-mono-data text-[#2DD4BF]">
            {hasMultiple
              ? `${t.plateLabel} ${String(state.index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`
              : t.singlePlate}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-300 hover:bg-[#192536] hover:text-white transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex items-center justify-center bg-[#04070E] p-2 sm:p-4">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="max-h-[70dvh] sm:max-h-[74dvh] w-full object-contain select-none"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((state.index - 1 + total) % total)}
                aria-label={t.prev}
                className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1B2A42] bg-[#060A14]/85 text-white hover:bg-[#0A192F] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? (
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((state.index + 1) % total)}
                aria-label={t.next}
                className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#1B2A42] bg-[#060A14]/85 text-white hover:bg-[#0A192F] transition-colors cursor-pointer"
              >
                {lang === 'ar' ? (
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </>
          )}
        </div>

        <div className="border-t border-[#1B2A42] px-5 py-4 text-xs leading-relaxed text-slate-200">
          {photo.caption}
        </div>
      </div>
    </div>
  );
}
