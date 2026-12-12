'use client';

import { useEffect, useId, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw, X } from 'lucide-react';
import Polaroid from './Polaroid';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function PolaroidModal({
  item,
  index,
  total,
  direction,
  initialRotation = 0,
  isFlipped,
  reducedMotion,
  onClose,
  onNext,
  onPrev,
  onToggleFlip,
}) {
  const titleId = useId();
  const descId = useId();
  const dialogRef = useRef(null);
  const flipCardRef = useRef(null);

  // Move focus into the dialog when opened and lock background scroll.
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

  // Keyboard navigation + focus trap inside modal dialog.
  useEffect(() => {
    const handleKeyDown = (event) => {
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
    ? 'Flip to After Photo'
    : hasBefore
      ? 'Flip for Before & Note'
      : 'Flip for Job Note';

  const cardMotion = reducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: { duration: 0.16, ease: 'easeOut' },
      }
    : {
        initial: {
          opacity: 0,
          x: direction === 0 ? 0 : direction * 52,
          y: direction === 0 ? 28 : 0,
          scale: direction === 0 ? 0.88 : 0.96,
          rotate: direction === 0 ? initialRotation : direction * 3,
        },
        animate: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
        },
        exit: {
          opacity: 0,
          x: direction === 0 ? 0 : direction * -44,
          y: direction === 0 ? 18 : 0,
          scale: 0.94,
          rotate: direction === 0 ? initialRotation : direction * -2.5,
        },
        transition: {
          type: 'spring',
          stiffness: 270,
          damping: 26,
          mass: 0.88,
        },
      };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0.15 : 0.22 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-diva-navy-950/75 p-4 backdrop-blur-sm sm:p-6"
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
        className="relative flex w-full max-w-[580px] flex-col items-center outline-none"
      >
        <h3 id={titleId} className="sr-only">
          {item.caption} — photo {index + 1} of {total}
        </h3>
        <p id={descId} className="sr-only">
          {isFlipped
            ? hasBefore
              ? 'Showing the before photo and job note on the back of this polaroid.'
              : 'Showing the job note on the back of this polaroid.'
            : 'Showing the after photo on the front of this polaroid.'}{' '}
          Press F to flip, Left or Right arrow for previous or next photo, or Escape to put back down.
        </p>

        {/* Top bar: counter + put down button */}
        <div className="mb-3 flex w-full max-w-[430px] items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-white ring-1 ring-white/20">
            {index + 1} / {total}
          </span>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] items-center gap-1.5 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-diva-navy-950 shadow-lg transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
          >
            <span>Put back down</span>
            <X className="h-4 w-4 text-diva-pink-600" aria-hidden="true" />
          </button>
        </div>

        {/* Center stage: Previous arrow + Lifted Polaroid + Next arrow */}
        <div className="relative flex w-full items-center justify-center gap-3 sm:gap-5">
          {total > 1 && (
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photo"
              className="hidden min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full bg-white/95 text-diva-navy-950 shadow-xl transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 sm:inline-flex"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>
          )}

          <div className="w-full max-w-[min(88vw,400px)] sm:max-w-[min(420px,55vh)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={item.id}
                initial={cardMotion.initial}
                animate={cardMotion.animate}
                exit={cardMotion.exit}
                transition={cardMotion.transition}
                className="w-full"
              >
                <button
                  ref={flipCardRef}
                  type="button"
                  onClick={onToggleFlip}
                  aria-pressed={isFlipped}
                  aria-label={`${flipActionLabel} for ${item.caption}`}
                  className="group block w-full cursor-pointer rounded-[6px] text-left shadow-[0_32px_70px_-14px_rgba(8,47,73,0.55),0_14px_28px_-10px_rgba(8,47,73,0.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 focus-visible:ring-offset-4 focus-visible:ring-offset-diva-navy-950"
                >
                  <Polaroid
                    item={item}
                    isFlipped={isFlipped}
                    variant="modal"
                    reducedMotion={reducedMotion}
                    showFlipCue={true}
                  />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {total > 1 && (
            <button
              type="button"
              onClick={onNext}
              aria-label="Next photo"
              className="hidden min-h-[48px] min-w-[48px] shrink-0 items-center justify-center rounded-full bg-white/95 text-diva-navy-950 shadow-xl transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 sm:inline-flex"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Bottom controls: mobile prev/next + prominent Flip CTA + keyboard legend */}
        <div className="mt-4 flex w-full max-w-[430px] flex-col items-center gap-3">
          <div className="flex w-full items-center justify-center gap-2.5">
            {total > 1 && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous photo"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/95 text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 sm:hidden"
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
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white/95 text-diva-navy-950 shadow-lg transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400 sm:hidden"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            )}
          </div>

          <p className="hidden text-xs font-medium tracking-wide text-white/75 sm:block">
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-sans text-[11px] text-white">
              F
            </kbd>{' '}
            to flip &nbsp;&middot;&nbsp;{' '}
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-sans text-[11px] text-white">
              &larr;
            </kbd>{' '}
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-sans text-[11px] text-white">
              &rarr;
            </kbd>{' '}
            next / previous &nbsp;&middot;&nbsp;{' '}
            <kbd className="rounded bg-white/15 px-1.5 py-0.5 font-sans text-[11px] text-white">
              Esc
            </kbd>{' '}
            put down
          </p>
        </div>
      </div>
    </motion.div>
  );
}
