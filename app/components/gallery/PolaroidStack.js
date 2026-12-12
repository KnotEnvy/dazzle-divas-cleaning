'use client';

import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, RotateCw } from 'lucide-react';
import Polaroid, { PolaroidFront } from './Polaroid';
import { getPolaroidScatter } from './scatter';

const SWIPE_DISTANCE_THRESHOLD = 55;
const SWIPE_VELOCITY_THRESHOLD = 350;

function SwipeableTopCard({
  item,
  currentIndex,
  total,
  isFlipped,
  reducedMotion,
  exitDirection,
  onSwipeNext,
  onSwipePrev,
  onToggleFlip,
}) {
  const dragMovedRef = useRef(false);
  const dragX = useMotionValue(0);
  const dragRotate = useTransform(dragX, [-180, 180], [-11, 11]);
  const hasBefore = Boolean(item.before && item.before.src);

  const handleDragStart = () => {
    dragMovedRef.current = true;
  };

  const handleDragEnd = (_event, info) => {
    const { offset, velocity } = info;
    if (
      offset.x < -SWIPE_DISTANCE_THRESHOLD ||
      velocity.x < -SWIPE_VELOCITY_THRESHOLD
    ) {
      onSwipeNext();
    } else if (
      offset.x > SWIPE_DISTANCE_THRESHOLD ||
      velocity.x > SWIPE_VELOCITY_THRESHOLD
    ) {
      onSwipePrev();
    }
    window.setTimeout(() => {
      dragMovedRef.current = false;
    }, 60);
  };

  const handleCardTap = () => {
    if (dragMovedRef.current) return;
    onToggleFlip();
  };

  return (
    <motion.div
      drag={reducedMotion ? false : 'x'}
      dragSnapToOrigin
      dragElastic={0.9}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      style={reducedMotion ? undefined : { x: dragX, rotate: dragRotate }}
      initial={
        reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 8 }
      }
      animate={
        reducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1, x: 0, y: 0 }
      }
      exit={
        reducedMotion
          ? { opacity: 0 }
          : {
              opacity: 0,
              x: exitDirection * 220,
              rotate: exitDirection * 14,
            }
      }
      transition={
        reducedMotion
          ? { duration: 0.16, ease: 'easeOut' }
          : { type: 'spring', stiffness: 300, damping: 28 }
      }
      className={
        reducedMotion
          ? ''
          : 'touch-pan-y cursor-grab active:cursor-grabbing'
      }
    >
      <button
        type="button"
        draggable={false}
        onClick={handleCardTap}
        aria-pressed={isFlipped}
        aria-label={`${item.caption}, photo ${currentIndex + 1} of ${total}. ${
          isFlipped
            ? 'Showing back. Activate to flip to after photo.'
            : hasBefore
              ? 'Showing after photo. Activate to flip for before photo and job note.'
              : 'Showing after photo. Activate to flip for job note.'
        }`}
        className="block w-full rounded-[6px] text-left shadow-[0_18px_38px_-12px_rgba(8,47,73,0.28),0_4px_12px_-4px_rgba(8,47,73,0.12)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f3ece0]"
      >
        <Polaroid
          item={item}
          isFlipped={isFlipped}
          variant="stack"
          reducedMotion={reducedMotion}
          showFlipCue={true}
        />
      </button>
    </motion.div>
  );
}

/**
 * Mobile (<768px) swipeable Polaroid stack with tap-to-flip in place.
 */
export default function PolaroidStack({
  items,
  reducedMotion,
  onOpenModal,
  onAnnounce,
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [exitDirection, setExitDirection] = useState(-1);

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
    const nextIdx = (currentIndex + 1) % total;
    setCurrentIndex(nextIdx);
    onAnnounce?.(
      `Photo ${nextIdx + 1} of ${total}: ${items[nextIdx].caption}`
    );
  };

  const goPrev = () => {
    setExitDirection(1);
    setIsFlipped(false);
    const prevIdx = (currentIndex - 1 + total) % total;
    setCurrentIndex(prevIdx);
    onAnnounce?.(
      `Photo ${prevIdx + 1} of ${total}: ${items[prevIdx].caption}`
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

  const handleKeyDown = (event) => {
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
  const flipLabel = isFlipped
    ? 'Show After'
    : hasBefore
      ? 'Flip · Before'
      : 'Flip · Note';

  return (
    <div
      className="flex flex-col items-center"
      onKeyDown={handleKeyDown}
      data-testid="polaroid-mobile-stack"
    >
      {/* Physical deck stage */}
      <div className="relative mx-auto w-full max-w-[320px] pb-5 pt-2">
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

        {/* Active interactive top card */}
        <div className="relative z-10 w-full">
          <AnimatePresence mode="wait" initial={false}>
            <SwipeableTopCard
              key={currentItem.id}
              item={currentItem}
              currentIndex={currentIndex}
              total={total}
              isFlipped={isFlipped}
              reducedMotion={reducedMotion}
              exitDirection={exitDirection}
              onSwipeNext={goNext}
              onSwipePrev={goPrev}
              onToggleFlip={toggleFlip}
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Progress counter */}
      <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-diva-navy-950/70">
        <span data-testid="polaroid-stack-counter">
          {currentIndex + 1} / {total}
        </span>
        <span aria-hidden="true">&middot;</span>
        <span>Swipe stack or tap to flip</span>
      </div>

      {/* Accessible 44x44+ mobile control bar */}
      <div className="mt-3 flex w-full max-w-[320px] items-center justify-between gap-2">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo in stack"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#ddd1bf] bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={toggleFlip}
          aria-pressed={isFlipped}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-diva-pink-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-300"
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          <span>{flipLabel}</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenModal(currentIndex)}
          aria-label={`Inspect ${currentItem.caption} enlarged`}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#ddd1bf] bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo in stack"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#ddd1bf] bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-400"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
