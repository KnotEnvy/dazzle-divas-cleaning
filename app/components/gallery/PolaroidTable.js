'use client';

import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'framer-motion';
import { GALLERY_ITEMS } from './galleryData';
import { PolaroidFront } from './Polaroid';
import PolaroidModal from './PolaroidModal';
import PolaroidStack from './PolaroidStack';
import { getPolaroidScatter, getTabletopHeights } from './scatter';

const emptySubscribe = () => () => {};

/**
 * SSR- and hydration-safe reduced-motion hook.
 * Framer Motion's useReducedMotion() reads matchMedia synchronously on the client
 * while returning null on the server, which can trigger a hydration mismatch when
 * prefers-reduced-motion: reduce is active. useSyncExternalStore guarantees server
 * and initial hydration renders match, then switches immediately on the client.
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

// Warm light-oak / coastal linen tabletop surface (pure CSS, zero external image weight)
const TABLE_SURFACE_STYLE = {
  backgroundColor: '#ebe0ce',
  backgroundImage: [
    // Soft directional daylight pool from upper-left
    'radial-gradient(ellipse 72% 62% at 26% 18%, rgba(255, 252, 245, 0.72) 0%, rgba(255, 250, 240, 0.18) 52%, transparent 72%)',
    // Warm perimeter vignette for tabletop depth
    'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 54%, rgba(108, 82, 54, 0.24) 100%)',
    // Subtle light-oak horizontal grain bands
    'repeating-linear-gradient(180deg, rgba(138, 108, 76, 0.032) 0px, rgba(138, 108, 76, 0.032) 2px, transparent 2px, transparent 14px)',
    'repeating-linear-gradient(180deg, rgba(255, 251, 244, 0.06) 0px, rgba(255, 251, 244, 0.06) 1px, transparent 1px, transparent 7px)',
    // Subtle linen cross-weave
    'repeating-linear-gradient(90deg, rgba(138, 108, 76, 0.022) 0px, rgba(138, 108, 76, 0.022) 1px, transparent 1px, transparent 18px)',
  ].join(', '),
};

// Lightweight inline SVG turbulence noise for tactile paper/oak grain (zero network request)
const TABLE_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

function buildItemDescription(item) {
  const parts = [];
  if (item.note?.room) parts.push(item.note.room);
  if (item.note?.city) parts.push(item.note.city);
  if (item.note?.duration) parts.push(item.note.duration);
  const noteSummary = parts.length > 0 ? `${parts.join(', ')}. ` : '';
  const hasBefore = Boolean(item.before && item.before.src);
  return `${noteSummary}Pick up print to inspect${
    hasBefore ? ' and flip for before photo' : ' and flip for job note'
  }.`;
}

/**
 * Interactive Polaroid Table gallery for Dazzle Divas Cleaning.
 *
 * - Desktop & tablet (>=768px): deterministically scattered, overlapping Polaroid prints
 *   on a warm sunlit light-oak/linen tabletop. Picking up a print lifts, straightens, and
 *   grows it via shared-layout transition into an accessible modal dialog.
 * - Mobile (<768px): tactile swipe/flick card stack with tap-to-flip in place.
 *
 * @param {object} props
 * @param {Array} [props.items] - Gallery items matching galleryData.js shape
 * @param {boolean} [props.showHint=true] - Show single quiet hint line below the table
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
  const instanceId = useId();
  const [activeIndex, setActiveIndex] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [modalAnnouncement, setModalAnnouncement] = useState('');
  const [tableAnnouncement, setTableAnnouncement] = useState('');

  const isOpenRef = useRef(false);
  const wasOpenRef = useRef(false);
  const originalTriggerRef = useRef(null);

  const isModalOpen = activeIndex !== null;

  const scatteredItems = useMemo(
    () =>
      items.map((item, index) => ({
        item,
        index,
        scatter: getPolaroidScatter(item.id, index),
      })),
    [items]
  );

  const tabletopHeights = useMemo(
    () => getTabletopHeights(items.length),
    [items.length]
  );

  // Restore focus to the original trigger cleanly once modal closes and inert is cleared.
  useEffect(() => {
    if (wasOpenRef.current && !isModalOpen) {
      const target = originalTriggerRef.current;
      if (target && typeof target.focus === 'function' && target.offsetParent !== null) {
        target.focus();
      }
      originalTriggerRef.current = null;
    }
    wasOpenRef.current = isModalOpen;
  }, [isModalOpen]);

  const openPolaroid = useCallback(
    (index, triggerEl = null) => {
      if (index < 0 || index >= items.length) return;
      originalTriggerRef.current = triggerEl || document.activeElement;
      isOpenRef.current = true;
      setIsFlipped(false);
      setActiveIndex(index);
      const picked = items[index];
      setModalAnnouncement(
        `Picked up ${picked.caption}, photo ${index + 1} of ${items.length}.`
      );
    },
    [items]
  );

  const closePolaroid = useCallback(() => {
    if (!isOpenRef.current) return;
    isOpenRef.current = false;
    const closingItem = activeIndex !== null ? items[activeIndex] : null;
    setActiveIndex(null);
    setIsFlipped(false);
    setModalAnnouncement('');
    if (closingItem) {
      setTableAnnouncement(`Put down ${closingItem.caption}.`);
    }
  }, [activeIndex, items]);

  const handleNext = useCallback(() => {
    if (!isOpenRef.current || items.length <= 1) return;
    setIsFlipped(false);
    setActiveIndex((prev) => {
      if (prev === null) return null;
      const nextIdx = (prev + 1) % items.length;
      setModalAnnouncement(
        `Photo ${nextIdx + 1} of ${items.length}: ${items[nextIdx].caption}.`
      );
      return nextIdx;
    });
  }, [items]);

  const handlePrev = useCallback(() => {
    if (!isOpenRef.current || items.length <= 1) return;
    setIsFlipped(false);
    setActiveIndex((prev) => {
      if (prev === null) return null;
      const prevIdx = (prev - 1 + items.length) % items.length;
      setModalAnnouncement(
        `Photo ${prevIdx + 1} of ${items.length}: ${items[prevIdx].caption}.`
      );
      return prevIdx;
    });
  }, [items]);

  const handleToggleFlip = useCallback(() => {
    if (!isOpenRef.current) return;
    setIsFlipped((prev) => {
      const next = !prev;
      const current = activeIndex !== null ? items[activeIndex] : null;
      if (current) {
        const hasBefore = Boolean(current.before && current.before.src);
        setModalAnnouncement(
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
    <LayoutGroup id={instanceId}>
      <div
        role="region"
        aria-labelledby={headingId || undefined}
        aria-label={
          headingId ? undefined : 'Polaroid photo gallery of completed cleanings'
        }
        className={['w-full', className].join(' ')}
      >
        {/* Background tabletop + hint becomes inert while the picked-up modal is open */}
        <div
          inert={isModalOpen}
          data-testid="polaroid-table-background"
        >
          {/* Screen-reader live region for put-down and mobile stack feedback */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {tableAnnouncement}
          </div>

          {/* Warm sunlit light-oak / coastal linen tabletop surface */}
          <div
            style={TABLE_SURFACE_STYLE}
            className="relative w-full overflow-hidden rounded-[28px] border border-[#d6c4ab] px-4 py-7 shadow-[0_28px_60px_-28px_rgba(8,47,73,0.22),inset_0_2px_0_rgba(255,255,255,0.68),inset_0_-12px_30px_rgba(118,90,58,0.12)] md:p-0"
          >
            {/* Tactile fine grain overlay */}
            <span
              aria-hidden="true"
              style={{ backgroundImage: TABLE_GRAIN_SVG }}
              className="pointer-events-none absolute inset-0 opacity-[0.06] mix-blend-multiply"
            />

            {/* Mobile (<768px): tactile swipeable Polaroid stack */}
            <div className="relative z-10 md:hidden">
              <PolaroidStack
                items={items}
                reducedMotion={prefersReducedMotion}
                onAnnounce={setTableAnnouncement}
              />
            </div>

            {/* Tablet & Desktop (>=768px): organic overlapping scattered tabletop */}
            <ul
              data-testid="polaroid-table-grid"
              style={{
                '--table-h-md': `${tabletopHeights.tablet}px`,
                '--table-h-lg': `${tabletopHeights.desktop}px`,
              }}
              className="relative hidden w-full list-none md:block md:h-[var(--table-h-md)] lg:h-[var(--table-h-lg)]"
            >
              {scatteredItems.map(({ item, index, scatter }) => {
                const isPickedUp = activeIndex === index;
                const captionId = `${instanceId}-cap-${item.id}`;
                const descId = `${instanceId}-desc-${item.id}`;

                return (
                  <li
                    key={item.id}
                    style={{
                      '--p-left-md': `${scatter.tablet.left}%`,
                      '--p-top-md': `${scatter.tablet.top}%`,
                      '--p-z-md': scatter.tablet.zIndex,
                      '--p-left-lg': `${scatter.desktop.left}%`,
                      '--p-top-lg': `${scatter.desktop.top}%`,
                      '--p-z-lg': scatter.desktop.zIndex,
                    }}
                    className="absolute left-[var(--p-left-md)] top-[var(--p-top-md)] z-[var(--p-z-md)] w-[200px] transition-[z-index] hover:z-30 focus-within:z-30 lg:left-[var(--p-left-lg)] lg:top-[var(--p-top-lg)] lg:z-[var(--p-z-lg)] lg:w-[238px] xl:w-[252px]"
                  >
                    <p id={descId} className="sr-only">
                      {buildItemDescription(item)}
                    </p>

                    <button
                      type="button"
                      onClick={(event) => openPolaroid(index, event.currentTarget)}
                      aria-describedby={descId}
                      aria-haspopup="dialog"
                      data-polaroid-id={item.id}
                      data-rotation={scatter.rotation}
                      className="group relative block w-full cursor-pointer rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-diva-pink-500 focus-visible:ring-offset-4 focus-visible:ring-offset-[#ebe0ce]"
                    >
                      {isPickedUp ? (
                        /* Soft resting imprint left on the table while the print is lifted */
                        <div
                          style={{ transform: `rotate(${scatter.rotation}deg)` }}
                          className="w-full rounded-[3px] border border-dashed border-[#8c7355]/45 bg-[#dfd1bc]/45 opacity-60"
                        >
                          <div className="invisible">
                            <PolaroidFront
                              item={item}
                              variant="table"
                              captionId={captionId}
                            />
                          </div>
                        </div>
                      ) : (
                        <motion.div
                          layoutId={
                            prefersReducedMotion
                              ? undefined
                              : `polaroid-frame-${item.id}`
                          }
                          initial={false}
                          animate={{ rotate: scatter.rotation }}
                          whileHover={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  y: -12,
                                  rotate: scatter.rotation * 0.45,
                                  scale: 1.035,
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? { duration: 0.14 }
                              : { type: 'spring', stiffness: 260, damping: 24 }
                          }
                          className="w-full rounded-[3px] shadow-[0_3px_6px_rgba(45,32,18,0.12),0_14px_28px_-6px_rgba(32,24,16,0.24)] transition-shadow duration-200 group-hover:shadow-[0_22px_42px_-8px_rgba(24,18,12,0.34),0_8px_16px_-4px_rgba(24,18,12,0.16)]"
                        >
                          <PolaroidFront
                            item={item}
                            variant="table"
                            captionId={captionId}
                          />
                        </motion.div>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Single quiet hint line below the tabletop */}
          {showHint && (
            <p className="mt-3 text-center text-xs font-medium tracking-wide text-[#2c4459]">
              <span className="hidden md:inline">
                Click any print to pick it up &middot; Flip for before photos &amp; job notes
              </span>
              <span className="md:hidden">
                Swipe the stack or tap a print to flip
              </span>
            </p>
          )}
        </div>

        {/* Backdrop fade (separated from modal unmount so layoutId hands off cleanly to table prints) */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              key="polaroid-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.22 }}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[60] bg-[#041827]/90 backdrop-blur-md"
            />
          )}
        </AnimatePresence>

        {/* Picked-up Polaroid Modal Dialog (unmounts immediately on close so layoutId flies back to table) */}
        {activeEntry && (
          <PolaroidModal
            item={activeEntry.item}
            index={activeEntry.index}
            total={items.length}
            isFlipped={isFlipped}
            reducedMotion={prefersReducedMotion}
            announcement={modalAnnouncement}
            onClose={closePolaroid}
            onNext={handleNext}
            onPrev={handlePrev}
            onToggleFlip={handleToggleFlip}
          />
        )}
      </div>
    </LayoutGroup>
  );
}
