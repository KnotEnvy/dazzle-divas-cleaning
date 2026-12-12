'use client';

import { useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import Polaroid, { PolaroidFront } from './Polaroid';
import { getPolaroidScatter } from './scatter';

const SWIPE_DISTANCE_THRESHOLD = 55;
const SWIPE_VELOCITY_THRESHOLD = 360;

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

const cardMotionVariants = {
  enter: ({ reducedMotion }) =>
    reducedMotion
      ? { opacity: 0 }
      : { opacity: 0, scale: 0.96, y: 8, x: 0, rotate: 0 },
  center: {
    opacity: 1,
    scale: 1,
    x: 0,
    y: 0,
    rotate: 0,
  },
  exit: ({ dir, reducedMotion }) =>
    reducedMotion
      ? { opacity: 0 }
      : {
          opacity: 0,
          x: dir * 240,
          rotate: dir * 14,
          scale: 0.95,
        },
};

/**
 * Mobile (<768px) swipeable Polaroid stack with tap-to-flip in place.
 *
 * - Outer card button stays mounted across navigation so focus never falls to BODY.
 * - Uses AnimatePresence `custom` so exit animation always matches swipe/button direction.
 * - Short/cancelled drags snap back smoothly without advancing.
 * - Under prefers-reduced-motion, swipe gestures remain active and trigger a crossfade.
 */
export default function PolaroidStack({
  items,
  reducedMotion,
  onAnnounce,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [exitDirection, setExitDirection] = useState(-1);

  const dragMovedRef = useRef(false);
  const cardDescId = useId();
  const captionId = useId();

  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-180, 180], [-11, 11]);

  const total = items.length;
  if (total === 0) return null;

  const currentItem = items[currentIndex];
  const nextItem = total > 1 ? items[(currentIndex + 1) % total] : null;
  const thirdItem = total > 2 ? items[(currentIndex + 2) % total] : null;

  const nextScatter = nextItem
    ? getPolaroidScatter(nextItem.id, (currentIndex + 1) % total)
    : null;
  const thirdScatter = thirdItem
    ? getPolaroidScatter(thirdItem.id, (currentIndex + 2) % total)
    : null;

  const goNext = () => {
    setExitDirection(-1);
    setIsFlipped(false);
    dragX.set(0);
    const nextIdx = (currentIndex + 1) % total;
    setCurrentIndex(nextIdx);
    onAnnounce?.(
      `Photo ${nextIdx + 1} of ${total}: ${items[nextIdx].caption}.`
    );
  };

  const goPrev = () => {
    setExitDirection(1);
    setIsFlipped(false);
    dragX.set(0);
    const prevIdx = (currentIndex - 1 + total) % total;
    setCurrentIndex(prevIdx);
    onAnnounce?.(
      `Photo ${prevIdx + 1} of ${total}: ${items[prevIdx].caption}.`
    );
  };

  const toggleFlip = () => {
    setIsFlipped((prev) => {
      const next = !prev;
      const hasBefore = Boolean(currentItem.before && currentItem.before.src);
      onAnnounce?.(
        next
          ? hasBefore
            ? `Flipped ${currentItem.caption} to before photo and job note.`
            : `Flipped ${currentItem.caption} to job note.`
          : `Flipped ${currentItem.caption} to after photo.`
      );
      return next;
    });
  };

  const handlePanStart = () => {
    dragMovedRef.current = false;
  };

  const handlePan = (_event, info) => {
    if (Math.abs(info.offset.x) > 8) {
      dragMovedRef.current = true;
    }
    if (!reducedMotion) {
      dragX.set(info.offset.x);
    }
  };

  const handlePanEnd = (_event, info) => {
    const { offset, velocity } = info;
    if (
      offset.x < -SWIPE_DISTANCE_THRESHOLD ||
      velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      goNext();
    } else if (
      offset.x > SWIPE_DISTANCE_THRESHOLD ||
      velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      goPrev();
    } else if (!reducedMotion) {
      // Short or cancelled drag snaps smoothly back to origin without advancing
      animate(dragX, 0, { type: 'spring', stiffness: 420, damping: 32 });
    }

    window.setTimeout(() => {
      dragMovedRef.current = false;
    }, 60);
  };

  const handleCardTap = () => {
    if (dragMovedRef.current) return;
    toggleFlip();
  };

  const handleKeyDown = (event) => {
    if (isEditableTarget(event.target)) return;

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (
      (event.key === 'f' || event.key === 'F') &&
      !event.metaKey &&
      !event.ctrlKey &&
      !event.altKey
    ) {
      event.preventDefault();
      toggleFlip();
    }
  };

  const hasBefore = Boolean(currentItem.before && currentItem.before.src);
  const flipButtonLabel = isFlipped ? 'Show After' : 'Flip Print';
  const cardDescription = isFlipped
    ? hasBefore
      ? `Photo ${currentIndex + 1} of ${total}. Showing before photo and job note. Tap or press Enter to flip back to after photo.`
      : `Photo ${currentIndex + 1} of ${total}. Showing job note. Tap or press Enter to flip back to after photo.`
    : hasBefore
      ? `Photo ${currentIndex + 1} of ${total}. Includes before photo. Swipe to browse or tap to flip.`
      : `Photo ${currentIndex + 1} of ${total}. Swipe to browse or tap to flip for job note.`;

  const customPayload = { dir: exitDirection, reducedMotion };

  return (
    <div
      className="flex flex-col items-center"
      onKeyDown={handleKeyDown}
      data-testid="polaroid-mobile-stack"
      data-exit-dir={exitDirection}
    >
      <p id={cardDescId} className="sr-only">
        {cardDescription}
      </p>

      {/* Physical deck stage */}
      <div className="relative mx-auto w-full max-w-[308px] pb-6 pt-2">
        {/* Third card peeking at the bottom of the stack */}
        {thirdItem && thirdScatter && (
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${thirdScatter.stackOffsetX}px, 14px, 0) scale(0.92) rotate(${thirdScatter.stackRotation}deg)`,
            }}
            className="pointer-events-none absolute inset-x-0 top-2 opacity-80 shadow-[0_10px_24px_-8px_rgba(8,47,73,0.18)]"
          >
            <PolaroidFront item={thirdItem} variant="stack" />
          </div>
        )}

        {/* Second card peeking just behind the active card */}
        {nextItem && nextScatter && (
          <div
            aria-hidden="true"
            style={{
              transform: `translate3d(${nextScatter.stackOffsetX * -0.7}px, 7px, 0) scale(0.96) rotate(${nextScatter.stackRotation * -0.85}deg)`,
            }}
            className="pointer-events-none absolute inset-x-0 top-2 opacity-95 shadow-[0_14px_30px_-10px_rgba(8,47,73,0.22)]"
          >
            <PolaroidFront item={nextItem} variant="stack" />
          </div>
        )}

        {/* Permanently mounted interactive top card wrapper (preserves keyboard focus) */}
        <motion.div
          onPanStart={handlePanStart}
          onPan={handlePan}
          onPanEnd={handlePanEnd}
          style={reducedMotion ? undefined : { x: dragX, rotate: dragRotate }}
          className="relative z-10 w-full touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <button
            type="button"
            draggable={false}
            onClick={handleCardTap}
            aria-pressed={isFlipped}
            aria-describedby={cardDescId}
            data-testid="polaroid-stack-card-button"
            className="relative block w-full rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#ede3d4]"
          >
            <AnimatePresence
              mode="popLayout"
              custom={customPayload}
              initial={false}
            >
              <motion.div
                key={currentItem.id}
                custom={customPayload}
                variants={cardMotionVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={
                  reducedMotion
                    ? { duration: 0.16, ease: 'easeOut' }
                    : { type: 'spring', stiffness: 300, damping: 28 }
                }
                data-exit-dir={exitDirection}
                className="w-full rounded-[4px] shadow-[0_18px_38px_-12px_rgba(8,47,73,0.28),0_4px_12px_-4px_rgba(8,47,73,0.12)]"
              >
                <Polaroid
                  item={currentItem}
                  isFlipped={isFlipped}
                  variant="stack"
                  reducedMotion={reducedMotion}
                  captionId={captionId}
                />
              </motion.div>
            </AnimatePresence>
          </button>
        </motion.div>
      </div>

      {/* Single compact control bar: Previous · Flip · Next (all >=44x44px) */}
      <div className="mt-1 flex w-full max-w-[308px] items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#d6c6b0] bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={toggleFlip}
          aria-pressed={isFlipped}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-diva-pink-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-300"
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          <span>{flipButtonLabel}</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#d6c6b0] bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Single quiet counter line */}
      <p className="mt-2.5 text-xs font-semibold text-[#2c4459]">
        <span data-testid="polaroid-stack-counter">
          {currentIndex + 1} / {total}
        </span>
      </p>
    </div>
  );
}
