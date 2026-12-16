import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { MediaPhoto } from '../data/portfolioData';
import { TRANSLATIONS, type Language } from '../data/translations';

export interface LightboxState {
  photos: MediaPhoto[];
  index: number;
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
  aspectClass = 'aspect-[4/3]',
  priority = false,
  onClick,
}: EditorialFigureProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className="group m-0 flex flex-col">
      <div className="archival-plate rounded-xl border border-[#DCE3EF] dark:border-[#1B2A42] bg-[#EEF2F8] dark:bg-[#0D1526] p-2.5 transition-colors duration-200 group-hover:border-[#0D9488]/70 dark:group-hover:border-[#2DD4BF]/60">
        <button
          type="button"
          onClick={onClick}
          className={`relative block w-full overflow-hidden rounded-[6px] border border-[#E2E8F0] dark:border-[#1E2C40] bg-[#E2E8F0] dark:bg-[#060A14] text-start cursor-zoom-in ${aspectClass}`}
        >
          {!failed ? (
            <img
              src={photo.src}
              alt={photo.alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.025]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-xs text-[#475569] dark:text-slate-400">
              <span className="font-editorial text-base font-semibold text-[#0F172A] dark:text-[#F1F5F9]">
                {photo.alt}
              </span>
            </div>
          )}
          <span
            aria-hidden="true"
            className="no-print absolute end-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-md bg-[#0A192F]/85 text-[#F7F8FC] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </button>
      </div>
      <figcaption className="mt-2.5 text-xs leading-relaxed text-[#475569] dark:text-slate-400">
        {figureNumber && (
          <span className="font-editorial italic font-semibold text-sm text-[#0D9488] dark:text-[#2DD4BF] me-1.5">
            {figureNumber} —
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
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
        <div className="md:col-span-7">
          <EditorialFigure
            photo={photos[0]}
            figureNumber={`${figPrefix} 01`}
            aspectClass="aspect-[16/10]"
            onClick={() => onOpenGallery(photos, 0)}
          />
        </div>
        <div className="md:col-span-5">
          <EditorialFigure
            photo={photos[1]}
            figureNumber={`${figPrefix} 02`}
            aspectClass="aspect-[4/3]"
            onClick={() => onOpenGallery(photos, 1)}
          />
        </div>
      </div>
    );
  }

  if (photos.length === 3) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
        <div className="md:col-span-7">
          <EditorialFigure
            photo={photos[0]}
            figureNumber={`${figPrefix} 01`}
            aspectClass="aspect-[16/11]"
            onClick={() => onOpenGallery(photos, 0)}
          />
        </div>
        <div className="md:col-span-5 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-1">
          <EditorialFigure
            photo={photos[1]}
            figureNumber={`${figPrefix} 02`}
            aspectClass="aspect-[16/9]"
            onClick={() => onOpenGallery(photos, 1)}
          />
          <EditorialFigure
            photo={photos[2]}
            figureNumber={`${figPrefix} 03`}
            aspectClass="aspect-[16/9]"
            onClick={() => onOpenGallery(photos, 2)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {photos.map((photo, idx) => (
        <EditorialFigure
          key={photo.src}
          photo={photo}
          figureNumber={`${figPrefix} 0${idx + 1}`}
          aspectClass="aspect-[4/3]"
          onClick={() => onOpenGallery(photos, idx)}
        />
      ))}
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt}
      onClick={onClose}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#060B12]/90 p-4 sm:p-8 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-monograph-enter relative max-h-[92vh] max-w-5xl w-full overflow-hidden rounded-lg border border-[#1B2A42] bg-[#060A14]"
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

        <div className="relative flex items-center justify-center bg-black">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="max-h-[72vh] w-full object-contain"
          />

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={() => onChangeIndex((state.index - 1 + total) % total)}
                aria-label={t.prev}
                className="absolute start-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1B2A42] bg-[#060A14]/80 text-white hover:bg-[#0A192F] transition-colors cursor-pointer"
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
                className="absolute end-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#1B2A42] bg-[#060A14]/80 text-white hover:bg-[#0A192F] transition-colors cursor-pointer"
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

        <div className="border-t border-[#1B2A42] px-5 py-4 text-xs leading-relaxed text-slate-300">
          {photo.caption}
        </div>
      </div>
    </div>
  );
}
