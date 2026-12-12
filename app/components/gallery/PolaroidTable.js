'use client';

import { useCallback, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Hand, RotateCw } from 'lucide-react';
import { GALLERY_ITEMS } from './galleryData';
import { PolaroidFront } from './Polaroid';
import PolaroidModal from './PolaroidModal';
import PolaroidStack from './PolaroidStack';
import { getPolaroidScatter } from './scatter';

const emptySubscribe = () => () => {};

/**
 * SSR- and hydration-safe reduced-motion hook.
 * Framer Motion's useReducedMotion() reads matchMedia synchronously on the client
 * while returning null on the server, which can trigger a hydration mismatch when
 * prefers-reduced-motion: reduce is active. useSyncExternalStore guarantees server
 * and initial hydration render match, then immediately switches on the client.
 */
function useSafeReducedMotion() {
  const fmReduced = useReducedMotion();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  return isClient ? Boolean(fmReduced) : false;
}

const TABLE_SURFACE_STYLE = {
  backgroundColor: '#f3ece0',
  backgroundImage: [
    'radial-gradient(ellipse at 50% 0%, rgba(255, 252, 246, 0.85) 0%, rgba(243, 236, 224, 0.4) 55%, rgba(226, 214, 196, 0.65) 100%)',
    'repeating-linear-gradient(90deg, rgba(140, 118, 92, 0.028) 0px, rgba(140, 118, 92, 0.028) 1px, transparent 1px, transparent 22px)',
    'repeating-linear-gradient(0deg, rgba(140, 118, 92, 0.02) 0px, rgba(140, 118, 92, 0.02) 1px, transparent 1px, transparent 22px)',
  ].join(', '),
};

/**
 * Interactive Polaroid Table gallery for Dazzle Divas Cleaning.
 *
 * - Desktop & tablet (>=768px): deterministically scattered Polaroid prints on a
 *   warm sand tabletop. Pick up any print to straighten, enlarge, flip for the
 *   before photo & handwritten note, browse next/previous, and put back down.
 * - Mobile (<768px): tactile swipe/flick card stack with tap-to-flip in place.
 *
 * @param {object} props
 * @param {Array} [props.items] - Gallery items matching galleryData.js shape
 * @param {boolean} [props.showHint=true] - Show subtle tabletop interaction bar
 * @param {string} [props.headingId] - Optional parent heading ID for aria-labelledby
 * @param {string} [props.className] - Optional extra wrapper classes
 */
export default function PolaroidTable({
  items = GALLERY_ITEMS,
  showHint = true,
  headingId,
  className = '',
}) {
  const prefersReducedMotion = useSafeReducedMotion();
  const [activeIndex, setActiveIndex] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [direction, setDirection] = useState(0);
  const [announcement, setAnnouncement] = useState('');

  // Store trigger button refs keyed by item.id so closing restores focus reliably.
  const triggerRefs = useRef(new Map());
  const lastTriggerRef = useRef(null);

  const scatteredItems = useMemo(
    () =>
      items.map((item, index) => ({
        item,
        index,
        scatter: getPolaroidScatter(item.id, index),
      })),
    [items]
  );

  const beforeAfterCount = useMemo(
    () => items.filter((item) => Boolean(item.before && item.before.src)).length,
    [items]
  );

  const openPolaroid = useCallback(
    (index, triggerEl = null) => {
      if (index < 0 || index >= items.length) return;
      lastTriggerRef.current = triggerEl || document.activeElement;
      setDirection(0);
      setIsFlipped(false);
      setActiveIndex(index);
      const picked = items[index];
      setAnnouncement(
        `Picked up ${picked.caption}, photo ${index + 1} of ${items.length}.`
      );
    },
    [items]
  );

  const closePolaroid = useCallback(() => {
    const closingItem = activeIndex !== null ? items[activeIndex] : null;
    setActiveIndex(null);
    setIsFlipped(false);
    setDirection(0);
    if (closingItem) {
      setAnnouncement(`Put down ${closingItem.caption}.`);
    }

    // Restore keyboard focus to the matching polaroid on the table (or original trigger).
    window.requestAnimationFrame(() => {
      const targetButton = closingItem
        ? triggerRefs.current.get(closingItem.id)
        : null;
      if (targetButton && targetButton.offsetParent !== null) {
        targetButton.focus();
      } else if (
        lastTriggerRef.current &&
        typeof lastTriggerRef.current.focus === 'function'
      ) {
        lastTriggerRef.current.focus();
      }
    });
  }, [activeIndex, items]);

  const handleNext = useCallback(() => {
    if (items.length <= 1) return;
    setDirection(1);
    setIsFlipped(false);
    setActiveIndex((prev) => {
      const nextIdx = prev === null ? 0 : (prev + 1) % items.length;
      setAnnouncement(
        `Photo ${nextIdx + 1} of ${items.length}: ${items[nextIdx].caption}.`
      );
      return nextIdx;
    });
  }, [items]);

  const handlePrev = useCallback(() => {
    if (items.length <= 1) return;
    setDirection(-1);
    setIsFlipped(false);
    setActiveIndex((prev) => {
      const prevIdx =
        prev === null ? 0 : (prev - 1 + items.length) % items.length;
      setAnnouncement(
        `Photo ${prevIdx + 1} of ${items.length}: ${items[prevIdx].caption}.`
      );
      return prevIdx;
    });
  }, [items]);

  const handleToggleFlip = useCallback(() => {
    setIsFlipped((prev) => {
      const next = !prev;
      const current = activeIndex !== null ? items[activeIndex] : null;
      if (current) {
        const hasBefore = Boolean(current.before && current.before.src);
        setAnnouncement(
          next
            ? hasBefore
              ? `Flipped ${current.caption} to before photo and job note.`
              : `Flipped ${current.caption} to job note.`
            : `Flipped ${current.caption} to after photo.`
        );
      }
      return next;
    });
  }, [activeIndex, items]);

  const activeEntry = activeIndex !== null ? scatteredItems[activeIndex] : null;

  return (
    <div
      role="region"
      aria-labelledby={headingId || undefined}
      aria-label={headingId ? undefined : 'Polaroid photo gallery of completed cleanings'}
      className={['w-full', className].join(' ')}
    >
      {/* Screen-reader live region for pick-up, flip, and browse feedback */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Warm sunlit coastal tabletop surface */}
      <div
        style={TABLE_SURFACE_STYLE}
        className="relative w-full overflow-x-clip rounded-[28px] border border-[#e3d7c5] px-4 py-6 shadow-[0_24px_56px_-26px_rgba(8,47,73,0.18),inset_0_1px_0_rgba(255,255,255,0.75)] sm:px-7 sm:py-9 lg:px-10 lg:py-12"
      >
        {/* Subtle tabletop top edge sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/80"
        />

        {/* Subtle interaction header strip */}
        {showHint && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-diva-navy-950/10 pb-4 sm:mb-8">
            <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-diva-navy-950/75 sm:text-sm">
              <Hand className="h-4 w-4 text-diva-pink-600" aria-hidden="true" />
              <span className="hidden md:inline">
                Pick up any Polaroid to inspect &middot; Flip for before photos &amp; notes
              </span>
              <span className="md:hidden">
                Flick through the stack &middot; Tap a print to flip
              </span>
            </p>

            <div className="flex items-center gap-3 text-xs font-medium text-diva-navy-950/65">
              {beforeAfterCount > 0 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-diva-pink-700 ring-1 ring-diva-pink-200/80">
                  <RotateCw className="h-3 w-3" aria-hidden="true" />
                  Before &amp; After inside
                </span>
              )}
              <span className="hidden sm:inline">{items.length} prints</span>
            </div>
          </div>
        )}

        {/* Mobile (<768px): tactile swipeable Polaroid stack */}
        <div className="md:hidden">
          <PolaroidStack
            items={items}
            reducedMotion={prefersReducedMotion}
            onOpenModal={(idx) => openPolaroid(idx)}
            onAnnounce={setAnnouncement}
          />
        </div>

        {/* Tablet & Desktop (>=768px): deterministically scattered Polaroid table */}
        <ul
          className="hidden md:grid md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-12"
          data-testid="polaroid-table-grid"
        >
          {scatteredItems.map(({ item, index, scatter }) => {
            const isPickedUp = activeIndex === index;
            const hasBefore = Boolean(item.before && item.before.src);

            return (
              <li
                key={item.id}
                className="relative flex items-center justify-center py-2"
              >
                <motion.button
                  ref={(node) => {
                    if (node) {
                      triggerRefs.current.set(item.id, node);
                    } else {
                      triggerRefs.current.delete(item.id);
                    }
                  }}
                  type="button"
                  onClick={(event) => openPolaroid(index, event.currentTarget)}
                  aria-label={`Pick up polaroid: ${item.caption}${
                    hasBefore ? ' (includes before and after)' : ''
                  }`}
                  aria-haspopup="dialog"
                  initial={false}
                  animate={
                    prefersReducedMotion
                      ? {
                          rotate: scatter.rotation,
                          x: scatter.offsetX,
                          y: scatter.offsetY,
                          opacity: isPickedUp ? 0.25 : 1,
                        }
                      : {
                          rotate: scatter.rotation,
                          x: scatter.offsetX,
                          y: scatter.offsetY,
                          scale: isPickedUp ? 0.96 : 1,
                          opacity: isPickedUp ? 0.22 : 1,
                        }
                  }
                  whileHover={
                    prefersReducedMotion || isPickedUp
                      ? undefined
                      : {
                          y: scatter.offsetY - 10,
                          rotate: scatter.rotation * 0.45,
                          scale: 1.03,
                          zIndex: 20,
                        }
                  }
                  whileTap={
                    prefersReducedMotion
                      ? undefined
                      : { scale: 0.99 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : { type: 'spring', stiffness: 280, damping: 24 }
                  }
                  className={[
                    'group relative block w-full max-w-[270px] cursor-pointer rounded-[5px] text-left',
                    'shadow-[0_2px_4px_rgba(8,47,73,0.08),0_12px_26px_-6px_rgba(8,47,73,0.18)]',
                    'transition-shadow duration-200 hover:shadow-[0_18px_36px_-8px_rgba(8,47,73,0.26),0_6px_14px_-4px_rgba(8,47,73,0.12)]',
                    'focus-visible:z-30 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f3ece0]',
                  ].join(' ')}
                >
                  <PolaroidFront
                    item={item}
                    variant="table"
                    showFlipCue={false}
                  />
                </motion.button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Picked-up Polaroid Modal Dialog */}
      <AnimatePresence>
        {activeEntry && (
          <PolaroidModal
            item={activeEntry.item}
            index={activeEntry.index}
            total={items.length}
            direction={direction}
            initialRotation={activeEntry.scatter.rotation}
            isFlipped={isFlipped}
            reducedMotion={prefersReducedMotion}
            onClose={closePolaroid}
            onNext={handleNext}
            onPrev={handlePrev}
            onToggleFlip={handleToggleFlip}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
