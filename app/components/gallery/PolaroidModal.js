'use client';

import { useEffect, useId, useRef } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw, X } from 'lucide-react';
import Polaroid, { getPolaroidImageSizes, isPortraitItem } from './Polaroid';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SWIPE_THRESHOLD_PX = 55;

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
  prevItem = null,
  nextItem = null,
  index,
  total,
  isInCurrentHand = true,
  modalRotation = 1.25,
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
  const touchStartRef = useRef(null);
  const suppressTapFlipUntilRef = useRef(0);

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

  const handleTouchStart = (event) => {
    if (event.touches.length !== 1) {
      touchStartRef.current = null;
      return;
    }
    const touch = event.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || total <= 1 || event.changedTouches.length === 0) return;

    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX && Math.abs(dx) > Math.abs(dy) * 1.25) {
      suppressTapFlipUntilRef.current = performance.now() + 250;
      if (dx < 0) {
        onNext();
      } else {
        onPrev();
      }
    }
  };

  const handleCardButtonClick = () => {
    if (performance.now() < suppressTapFlipUntilRef.current) return;
    onToggleFlip();
  };

  const portrait = isPortraitItem(item);
  const hasBefore = Boolean(item.before && item.before.src);
  const flipActionLabel = isFlipped
    ? 'Show After Photo'
    : hasBefore
      ? 'Flip for Before'
      : 'Flip for Checklist';

  const cardStatusText = isFlipped
    ? hasBefore
      ? 'Showing before photo on the back. Activate or press F to flip to the after photo.'
      : 'Showing turnover checklist on the back. Activate or press F to flip to the after photo.'
    : hasBefore
      ? 'Showing after photo. Activate or press F to flip for the before photo.'
      : 'Showing after photo. Activate or press F to flip for the turnover checklist.';

  const heldTilt = reducedMotion ? 0 : modalRotation;

  // Prefetch only the ±1 modal neighbors using exact modal `sizes` so stepping is instant
  const prefetchNeighbors = [];
  if (prevItem && prevItem.id !== item.id) {
    prefetchNeighbors.push(prevItem);
  }
  if (
    nextItem &&
    nextItem.id !== item.id &&
    nextItem.id !== prevItem?.id
  ) {
    prefetchNeighbors.push(nextItem);
  }

  const cardStageWidthClass = portrait
    ? 'w-[min(78vw,400px,calc((74dvh-96px)*0.75))] [@media(max-height:500px)]:w-[min(190px,36vw,calc((88dvh-64px)*0.75))]'
    : 'w-[min(86vw,520px,calc(74dvh-84px))] [@media(max-height:500px)]:w-[min(228px,42vw,calc(88dvh-38px))]';

  return (
    <div
      className="fixed inset-0 z-[70] h-[100dvh] w-full overflow-y-auto overscroll-contain"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      {/* Hidden ±1 neighbor prefetch mounted only while modal is open */}
      {prefetchNeighbors.length > 0 && (
        <div
          aria-hidden="true"
          data-testid="polaroid-modal-prefetch"
          className="pointer-events-none fixed left-0 top-0 h-px w-px overflow-hidden opacity-0"
        >
          {prefetchNeighbors.map((neighbor) => (
            <div key={neighbor.id} className="relative h-px w-px">
              <Image
                src={neighbor.after.src}
                alt=""
                fill
                loading="eager"
                fetchPriority="low"
                sizes={getPolaroidImageSizes('modal', neighbor)}
              />
            </div>
          ))}
        </div>
      )}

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
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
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

          {/* Portrait / Desktop top bar (borderless counter pill + Put back down) */}
          <div className="mb-4 flex w-full max-w-[min(86vw,520px,calc(74dvh-84px))] items-center justify-between gap-3 [@media(max-height:500px)]:hidden">
            <span
              data-testid="polaroid-modal-counter"
              className="inline-flex items-center rounded-full bg-[#082f49]/90 px-3.5 py-1.5 text-xs font-semibold tabular-nums tracking-wider text-white"
            >
              {index + 1} / {total}
            </span>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-[#faf6ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#041827]"
            >
              <span>Put back down</span>
              <X className="h-4 w-4 text-diva-pink-700" aria-hidden="true" />
            </button>
          </div>

          {/* Center stage: flanking arrows (desktop tall) + lifted Polaroid held at ~1-1.5deg tilt */}
          <div className="relative flex w-full items-center justify-center gap-4 [@media(max-height:500px)]:w-auto">
            {total > 1 && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="hidden min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full bg-white text-diva-navy-950 shadow-xl transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#041827] sm:inline-flex [@media(max-height:500px)]:hidden"
              >
                <ChevronLeft className="h-6 w-6" aria-hidden="true" />
              </button>
            )}

            {/* Outer button stays mounted across Next/Prev so keyboard focus never drops to BODY */}
            <div className={cardStageWidthClass}>
              <button
                ref={flipCardRef}
                type="button"
                onClick={handleCardButtonClick}
                aria-pressed={isFlipped}
                aria-describedby={cardDescId}
                data-testid="polaroid-modal-card-button"
                data-held-tilt={heldTilt}
                data-orientation={portrait ? 'portrait' : 'landscape'}
                className="group block w-full cursor-pointer rounded-[5px] text-left focus-visible:outline-none"
              >
                <motion.div
                  key={item.id}
                  layoutId={
                    !reducedMotion && isInCurrentHand
                      ? `polaroid-frame-${item.id}`
                      : undefined
                  }
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : isInCurrentHand
                        ? false
                        : { opacity: 0, scale: 0.96 }
                  }
                  animate={{ opacity: 1, scale: 1, rotate: heldTilt }}
                  transition={
                    reducedMotion
                      ? { duration: 0.16, ease: 'easeOut' }
                      : { type: 'spring', stiffness: 250, damping: 26, mass: 0.9 }
                  }
                  className="w-full rounded-[4px] group-focus-visible:ring-2 group-focus-visible:ring-white/80 group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-slate-950"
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
                className="hidden min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full bg-white text-diva-navy-950 shadow-xl transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#041827] sm:inline-flex [@media(max-height:500px)]:hidden"
              >
                <ChevronRight className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Portrait / Desktop bottom bar */}
          <div className="mt-4 flex w-full max-w-[min(86vw,520px,calc(74dvh-84px))] flex-col items-center gap-2.5 [@media(max-height:500px)]:hidden">
            <div className="flex w-full items-center justify-center gap-2.5">
              {total > 1 && (
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label="Previous photo"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:hidden"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={onToggleFlip}
                aria-pressed={isFlipped}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-diva-pink-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#041827] sm:flex-initial sm:px-6"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                <span>{flipActionLabel}</span>
              </button>

              {total > 1 && (
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photo"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 sm:hidden"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Plain subtle keyboard legend */}
            <p className="hidden text-[11px] font-medium tracking-wide text-white/75 sm:block">
              F flip &nbsp;&middot;&nbsp; &larr; &rarr; browse all {total} &nbsp;&middot;&nbsp; Esc put down
            </p>
          </div>

          {/* Compact landscape phone control rail (height <= 500px: 812x375, 568x320) */}
          <div className="hidden w-[220px] shrink-0 flex-col items-stretch gap-3 [@media(max-height:500px)]:flex">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full bg-[#082f49]/90 px-3 py-1 text-xs font-semibold tabular-nums text-white">
                {index + 1} / {total}
              </span>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-[#faf6ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <span>Put down</span>
                <X className="h-4 w-4 text-diva-pink-700" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={onToggleFlip}
              aria-pressed={isFlipped}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-diva-pink-600 px-4 py-2 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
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
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full bg-white px-3 text-xs font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label="Next photo"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full bg-white px-3 text-xs font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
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
