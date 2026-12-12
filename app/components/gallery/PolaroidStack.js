'use client';

import { useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import Polaroid, { PolaroidFront } from './Polaroid';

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
 * Mobile (<768px) frameless fanned Polaroid stack with swipe/flick & tap-to-flip.
 *
 * - Sits directly on the light section background (no outer card frame).
 * - Two prints behind fan out at ±4deg with an 8px horizontal offset so it reads clearly as a stack.
 * - Outer card button stays mounted across navigation so focus never falls to BODY.
 * - Uses AnimatePresence `custom` so exit direction always matches swipe/button direction.
 * - Short/cancelled drags snap back smoothly; reduced-motion keeps swipe active with crossfade.
 */
export default function PolaroidStack({
  items,
  reducedMotion,
  onAnnounce,
  cardRef,
  initialAction = null,
}) {
  const [currentIndex, setCurrentIndex] = useState(() => {
    if (items.length <= 1) return 0;
    if (initialAction?.type === 'stack-next') return 1;
    if (initialAction?.type === 'stack-prev') return items.length - 1;
    return 0;
  });
  const [isFlipped, setIsFlipped] = useState(
    () => initialAction?.type === 'stack-flip'
  );
  const [exitDirection, setExitDirection] = useState(() =>
    initialAction?.type === 'stack-prev' ? 1 : -1
  );

  // Keep the same three photo fronts in SSR. Build the flip animation and
  // checklist only as the stack approaches the viewport or is activated.
  const stackRef = useRef(null);
  const nearViewport = useInView(stackRef, { once: true, margin: '600px' });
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
            ? `Flipped ${currentItem.caption} to before photo.`
            : `Flipped ${currentItem.caption} to turnover checklist.`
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
      ? `Photo ${currentIndex + 1} of ${total}. Showing before photo. Tap or press Enter to flip back to after photo.`
      : `Photo ${currentIndex + 1} of ${total}. Showing turnover checklist. Tap or press Enter to flip back to after photo.`
    : hasBefore
      ? `Photo ${currentIndex + 1} of ${total}. Includes before photo. Swipe to browse or tap to flip.`
      : `Photo ${currentIndex + 1} of ${total}. Swipe to browse or tap to flip for turnover checklist.`;

  const customPayload = { dir: exitDirection, reducedMotion };

  return (
    <div
      className={[
        'flex flex-col items-center overflow-x-clip py-2',
        // Avoid fetching the handwriting font for visitors who never reach the stack.
        nearViewport ? '' : '[@media(scripting:enabled)]:[&_[data-polaroid-caption]]:font-sans',
      ].join(' ')}
      ref={stackRef}
      onKeyDown={handleKeyDown}
      data-testid="polaroid-mobile-stack"
      data-exit-dir={exitDirection}
    >
      <p id={cardDescId} className="sr-only">
        {cardDescription}
      </p>

      {/* Frameless fanned Polaroid stack stage */}
      <div className="relative mx-auto w-full max-w-[306px] pb-7 pt-3">
        {/* Third print fanned -4deg, -8px offset */}
        {thirdItem && (
          <div
            aria-hidden="true"
            style={{
              transform: 'translate3d(-8px, 12px, 0) scale(0.95) rotate(-4deg)',
            }}
            className="pointer-events-none absolute inset-x-0 top-3 opacity-90 shadow-[0_10px_24px_-8px_rgba(15,23,42,0.18)]"
          >
            <PolaroidFront item={thirdItem} variant="stack" />
          </div>
        )}

        {/* Second print fanned +4deg, +8px offset */}
        {nextItem && (
          <div
            aria-hidden="true"
            style={{
              transform: 'translate3d(8px, 6px, 0) scale(0.98) rotate(4deg)',
            }}
            className="pointer-events-none absolute inset-x-0 top-3 opacity-95 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.22)]"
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
            ref={cardRef}
            onClick={handleCardTap}
            aria-pressed={isFlipped}
            aria-describedby={cardDescId}
            data-testid="polaroid-stack-card-button"
            className="relative block w-full rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diva-navy-950 focus-visible:ring-offset-4 focus-visible:ring-offset-diva-sand-50"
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
                className="w-full rounded-[4px] shadow-[0_18px_38px_-12px_rgba(15,23,42,0.26),0_4px_12px_-4px_rgba(15,23,42,0.12)]"
              >
                {nearViewport || isFlipped ? (
                  <Polaroid
                    item={currentItem}
                    isFlipped={isFlipped}
                    variant="stack"
                    reducedMotion={reducedMotion}
                    captionId={captionId}
                  />
                ) : (
                  <PolaroidFront item={currentItem} variant="stack" captionId={captionId} />
                )}
              </motion.div>
            </AnimatePresence>
          </button>
        </motion.div>
      </div>

      {/* Single compact control bar: Previous · Flip · Next (all >=44x44px) */}
      <div className="mt-1 flex w-full max-w-[306px] items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photo"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-slate-300 bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diva-navy-950 focus-visible:ring-offset-2"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={toggleFlip}
          aria-pressed={isFlipped}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-diva-pink-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diva-navy-950 focus-visible:ring-offset-2"
        >
          <RotateCw className="h-4 w-4" aria-hidden="true" />
          <span>{flipButtonLabel}</span>
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photo"
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-slate-300 bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diva-navy-950 focus-visible:ring-offset-2"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Single quiet counter line */}
      <p className="mt-2.5 text-xs font-semibold tabular-nums text-[#2c4459]">
        <span data-testid="polaroid-stack-counter">
          {currentIndex + 1} / {total}
        </span>
      </p>
    </div>
  );
}
