'use client';

import { useEffect, useId, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw, X } from 'lucide-react';
import Polaroid from './Polaroid';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function isEditableTarget(target) {
  if (!target || typeof target !== 'object') return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    Boolean(target.isContentEditable) ||
    Boolean(target.closest?.('[contenteditable="true"], [contenteditable=""]'))
  );
}

export default function PolaroidModal({
  item,
  index,
  total,
  isFlipped,
  reducedMotion,
  announcement,
  onClose,
  onNext,
  onPrev,
  onToggleFlip,
}) {
  const titleId = useId();
  const descId = useId();
  const cardDescId = useId();
  const captionId = useId();
  const dialogRef = useRef(null);
  const flipCardRef = useRef(null);

  // Move focus into the dialog on mount and lock background scroll while open.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const frame = window.requestAnimationFrame(() => {
      if (flipCardRef.current) {
        flipCardRef.current.focus();
      } else if (dialogRef.current) {
        dialogRef.current.focus();
      }
    });

    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Keyboard navigation + focus trap (removed immediately when modal unmounts on close).
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (isEditableTarget(event.target)) return;

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
        return;
      }

      if (
        (event.key === 'f' || event.key === 'F') &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        event.preventDefault();
        onToggleFlip();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) {
          event.preventDefault();
          return;
        }

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey) {
          if (active === first || !dialogRef.current.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !dialogRef.current.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrev, onToggleFlip]);

  const hasBefore = Boolean(item.before && item.before.src);
  const flipActionLabel = isFlipped
    ? 'Show After Photo'
    : hasBefore
      ? 'Flip for Before & Note'
      : 'Flip for Job Note';

  const cardStatusText = isFlipped
    ? hasBefore
      ? 'Showing before photo and job note on the back. Activate or press F to flip to the after photo.'
      : 'Showing job note on the back. Activate or press F to flip to the after photo.'
    : hasBefore
      ? 'Showing after photo. Activate or press F to flip for the before photo and job note.'
      : 'Showing after photo. Activate or press F to flip for the job note.';

  return (
    <div
      className="fixed inset-0 z-50 h-[100dvh] w-full overflow-y-auto overscroll-contain"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="flex min-h-[100dvh] w-full items-center justify-center p-3 sm:p-5 [@media(max-height:500px)]:p-2.5"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
          tabIndex={-1}
          className="relative flex w-full max-w-[680px] flex-col items-center outline-none [@media(max-height:500px)]:max-w-[640px] [@media(max-height:500px)]:flex-row [@media(max-height:500px)]:items-center [@media(max-height:500px)]:justify-center [@media(max-height:500px)]:gap-5"
        >
          <h2 id={titleId} className="sr-only">
            {item.caption} — photo {index + 1} of {total}
          </h2>
          <p id={descId} className="sr-only">
            {cardStatusText} Use Left or Right arrow for previous or next photo, or Escape to put back down.
          </p>
          <p id={cardDescId} className="sr-only">
            {cardStatusText}
          </p>

          {/* Live region inside dialog so announcements work while background is inert */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {announcement}
          </div>

          {/* Portrait / Desktop top bar (hidden in compact landscape rail where controls sit on the right) */}
          <div className="mb-3 flex w-full max-w-[min(86vw,520px,calc(74dvh-84px))] items-center justify-between gap-3 [@media(max-height:500px)]:hidden">
            <span
              data-testid="polaroid-modal-counter"
              className="inline-flex items-center rounded-full border border-white/25 bg-[#082f49] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white shadow-sm"
            >
              {index + 1} / {total}
            </span>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-[#faf6ef] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
            >
              <span>Put back down</span>
              <X className="h-4 w-4 text-diva-pink-700" aria-hidden="true" />
            </button>
          </div>

          {/* Center stage: flanking arrows (desktop tall) + lifted Polaroid (70-80vh on desktop) */}
          <div className="relative flex w-full items-center justify-center gap-4 [@media(max-height:500px)]:w-auto">
            {total > 1 && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="hidden min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full bg-white text-diva-navy-950 shadow-xl transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 sm:inline-flex [@media(max-height:500px)]:hidden"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}

            {/* Outer button stays mounted across Next/Prev so keyboard focus never drops to BODY */}
            <div className="w-[min(86vw,520px,calc(74dvh-84px))] [@media(max-height:500px)]:w-[min(228px,42vw,calc(88dvh-38px))]">
              <button
                ref={flipCardRef}
                type="button"
                onClick={onToggleFlip}
                aria-pressed={isFlipped}
                aria-describedby={cardDescId}
                data-testid="polaroid-modal-card-button"
                className="group block w-full cursor-pointer rounded-[5px] text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 focus-visible:ring-offset-4 focus-visible:ring-offset-[#041827]"
              >
                <motion.div
                  key={item.id}
                  layoutId={reducedMotion ? undefined : `polaroid-frame-${item.id}`}
                  initial={reducedMotion ? { opacity: 0 } : false}
                  animate={{ opacity: 1, rotate: 0 }}
                  transition={
                    reducedMotion
                      ? { duration: 0.16, ease: 'easeOut' }
                      : { type: 'spring', stiffness: 250, damping: 26, mass: 0.9 }
                  }
                  className="w-full rounded-[4px] shadow-[0_36px_80px_-14px_rgba(0,0,0,0.65),0_16px_32px_-10px_rgba(0,0,0,0.45)]"
                >
                  <Polaroid
                    item={item}
                    isFlipped={isFlipped}
                    variant="modal"
                    reducedMotion={reducedMotion}
                    captionId={captionId}
                  />
                </motion.div>
              </button>
            </div>

            {total > 1 && (
              <button
                type="button"
                onClick={onNext}
                aria-label="Next photo"
                className="hidden min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full bg-white text-diva-navy-950 shadow-xl transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 sm:inline-flex [@media(max-height:500px)]:hidden"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Portrait / Desktop bottom bar */}
          <div className="mt-4 flex w-full max-w-[min(86vw,520px,calc(74dvh-84px))] flex-col items-center gap-3 [@media(max-height:500px)]:hidden">
            <div className="flex w-full items-center justify-center gap-2.5">
              {total > 1 && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photo"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 sm:hidden"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={onToggleFlip}
                aria-pressed={isFlipped}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-diva-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-300 sm:flex-initial sm:px-6"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                <span>{flipActionLabel}</span>
              </button>

              {total > 1 && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photo"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 sm:hidden"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            <p className="hidden rounded-full border border-white/15 bg-[#082f49] px-3.5 py-1.5 text-xs font-medium tracking-wide text-white sm:block">
              <kbd className="rounded bg-white/20 px-1.5 py-0.5 font-sans text-[11px] font-semibold text-white">
                F
              </kbd>{' '}
              flip &nbsp;&middot;&nbsp;{' '}
              <kbd className="rounded bg-white/20 px-1.5 py-0.5 font-sans text-[11px] font-semibold text-white">
                &larr;
              </kbd>{' '}
              <kbd className="rounded bg-white/20 px-1.5 py-0.5 font-sans text-[11px] font-semibold text-white">
                &rarr;
              </kbd>{' '}
              browse &nbsp;&middot;&nbsp;{' '}
              <kbd className="rounded bg-white/20 px-1.5 py-0.5 font-sans text-[11px] font-semibold text-white">
                Esc
              </kbd>{' '}
              put down
            </p>
          </div>

          {/* Compact landscape phone control rail (height <= 500px: 812x375, 568x320) */}
          <div className="hidden w-[220px] shrink-0 flex-col items-stretch gap-3 [@media(max-height:500px)]:flex">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-white/25 bg-[#082f49] px-3 py-1 text-xs font-semibold text-white">
                {index + 1} / {total}
              </span>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-[#faf6ef] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
              >
                <span>Put down</span>
                <X className="h-4 w-4 text-diva-pink-700" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleFlip}
              aria-pressed={isFlipped}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-diva-pink-600 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-300"
            >
              <RotateCw className="h-4 w-4" aria-hidden="true" />
              <span>{flipActionLabel}</span>
            </button>

            {total > 1 && (
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photo"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full bg-white px-3 text-xs font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photo"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full bg-white px-3 text-xs font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
