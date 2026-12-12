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

const DESKTOP_FINE_POINTER_MQ =
  '(min-width: 1024px) and (hover: hover) and (pointer: fine)';

function subscribeDesktopPointer(callback) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mq = window.matchMedia(DESKTOP_FINE_POINTER_MQ);
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getDesktopPointerSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(DESKTOP_FINE_POINTER_MQ).matches;
}

/**
 * True only on desktop viewports (>=1024px) with a fine pointer (mouse/trackpad).
 * Keeps drag disabled on touch devices and tablets.
 */
function useDesktopFinePointer() {
  return useSyncExternalStore(
    subscribeDesktopPointer,
    getDesktopPointerSnapshot,
    () => false
  );
}

// Dark navy (slate-900) linen tabletop under warm overhead light + ~6% white linen weave
const DARK_TABLE_SURFACE_STYLE = {
  backgroundColor: '#0f172a',
  backgroundImage: [
    // Warm overhead light pool from upper-left
    'radial-gradient(ellipse 72% 62% at 28% 18%, rgba(255, 246, 232, 0.09) 0%, rgba(255, 246, 232, 0.025) 48%, transparent 72%)',
    // Subtle linen weave (~6% white)
    'repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.06) 0px, rgba(255, 255, 255, 0.06) 1px, transparent 1px, transparent 11px)',
    'repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 11px)',
  ].join(', '),
  boxShadow:
    '0 28px 64px -24px rgba(2, 6, 23, 0.5), inset 0 0 80px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
};

// Lightweight inline SVG fine weave grain (zero network request)
const TABLE_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")`;

const DRAG_CLICK_THRESHOLD_PX = 5;

function buildItemDescription(item) {
  const parts = [];
  if (item.note?.room) parts.push(item.note.room);
  if (item.note?.city) parts.push(item.note.city);
  if (item.note?.duration) parts.push(item.note.duration);
  const noteSummary = parts.length > 0 ? `${parts.join(', ')}. ` : '';
  const hasBefore = Boolean(item.before && item.before.src);
  return `${noteSummary}Pick up print to inspect${
    hasBefore ? ' and flip for before photo' : ' and flip for turnover checklist'
  }.`;
}

function TablePrint({
  item,
  index,
  scatter,
  instanceId,
  isPickedUp,
  canDrag,
  prefersReducedMotion,
  tableRef,
  zOverride,
  onBringToFront,
  onOpen,
}) {
  const captionId = `${instanceId}-cap-${item.id}`;
  const descId = `${instanceId}-desc-${item.id}`;

  const downPosRef = useRef(null);
  const draggedRef = useRef(false);
  const suppressClickUntilRef = useRef(0);

  const handlePointerDown = (event) => {
    downPosRef.current = { x: event.clientX, y: event.clientY };
    draggedRef.current = false;
  };

  const handleDragStart = () => {
    onBringToFront(item.id);
  };

  const handleDrag = (_event, info) => {
    if (Math.hypot(info.offset.x, info.offset.y) >= DRAG_CLICK_THRESHOLD_PX) {
      draggedRef.current = true;
    }
  };

  const handleDragEnd = (_event, info) => {
    if (
      draggedRef.current ||
      Math.hypot(info.offset.x, info.offset.y) >= DRAG_CLICK_THRESHOLD_PX
    ) {
      suppressClickUntilRef.current = performance.now() + 300;
    }
    draggedRef.current = false;
  };

  const handleButtonClick = (event) => {
    // Keyboard activation (Enter / Space) has event.detail === 0 and always opens the modal.
    if (event.detail !== 0) {
      if (draggedRef.current || performance.now() < suppressClickUntilRef.current) {
        event.preventDefault();
        return;
      }
      if (downPosRef.current) {
        const dist = Math.hypot(
          event.clientX - downPosRef.current.x,
          event.clientY - downPosRef.current.y
        );
        if (dist >= DRAG_CLICK_THRESHOLD_PX) {
          event.preventDefault();
          return;
        }
      }
    }
    onOpen(index, event.currentTarget);
  };

  return (
    <motion.li
      drag={canDrag && !isPickedUp}
      dragConstraints={tableRef}
      dragElastic={0.08}
      dragMomentum={!prefersReducedMotion}
      dragTransition={{
        power: 0.24,
        timeConstant: 185,
        bounceStiffness: 260,
        bounceDamping: 26,
      }}
      onPointerDown={handlePointerDown}
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      style={{
        '--p-left-md': `${scatter.tablet.left}%`,
        '--p-top-md': `${scatter.tablet.top}%`,
        '--p-z-md': zOverride ?? scatter.tablet.zIndex,
        '--p-left-lg': `${scatter.desktop.left}%`,
        '--p-top-lg': `${scatter.desktop.top}%`,
        '--p-z-lg': zOverride ?? scatter.desktop.zIndex,
      }}
      data-polaroid-item={item.id}
      data-z-layer={zOverride ?? scatter.desktop.zIndex}
      className={[
        'absolute left-[var(--p-left-md)] top-[var(--p-top-md)] z-[var(--p-z-md)] w-[200px] hover:z-[45] focus-within:z-[48] lg:left-[var(--p-left-lg)] lg:top-[var(--p-top-lg)] lg:z-[var(--p-z-lg)] lg:w-[238px] xl:w-[252px]',
        canDrag && !isPickedUp ? 'cursor-grab active:cursor-grabbing' : '',
      ].join(' ')}
    >
      <p id={descId} className="sr-only">
        {buildItemDescription(item)}
      </p>

      <button
        type="button"
        draggable={false}
        onClick={handleButtonClick}
        aria-describedby={descId}
        aria-haspopup="dialog"
        data-polaroid-id={item.id}
        data-rotation={scatter.rotation}
        className={[
          'group relative block w-full rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900',
          canDrag && !isPickedUp ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
        ].join(' ')}
      >
        {isPickedUp ? (
          /* Soft resting imprint left on the dark navy table while the print is lifted */
          <div
            style={{ transform: `rotate(${scatter.rotation}deg)` }}
            className="w-full rounded-[3px] border border-dashed border-white/25 bg-slate-950/35 opacity-60"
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
              prefersReducedMotion ? undefined : `polaroid-frame-${item.id}`
            }
            initial={false}
            animate={{ rotate: scatter.rotation }}
            whileHover={
              prefersReducedMotion
                ? undefined
                : {
                    y: -11,
                    rotate: scatter.rotation * 0.45,
                    scale: 1.035,
                  }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0.14 }
                : { type: 'spring', stiffness: 260, damping: 24 }
            }
            className="w-full rounded-[3px] shadow-[0_6px_14px_rgba(0,0,0,0.34),0_18px_36px_-8px_rgba(0,0,0,0.52)] transition-shadow duration-200 group-hover:shadow-[0_24px_48px_-8px_rgba(0,0,0,0.68),0_10px_20px_-4px_rgba(0,0,0,0.42)]"
          >
            <PolaroidFront
              item={item}
              variant="table"
              captionId={captionId}
            />
          </motion.div>
        )}
      </button>
    </motion.li>
  );
}

/**
 * Interactive Polaroid Table gallery for Dazzle Divas Cleaning.
 *
 * - Desktop & tablet (>=768px): deterministically scattered, overlapping Polaroid prints
 *   on a dark navy (slate-900) linen tabletop under warm overhead light. On desktop
 *   pointers, prints can be pushed around the table with inertia; clicking (<5px drag)
 *   lifts, enlarges, and tilts the print via shared-layout transition into a modal dialog.
 * - Mobile (<768px): frameless fanned swipe/flick Polaroid stack sitting directly on the
 *   section background, with tap-to-flip in place.
 */
export default function PolaroidTable({
  items = GALLERY_ITEMS,
  showHint = true,
  headingId,
  className = '',
}) {
  const prefersReducedMotion = useSafeReducedMotion();
  const canDragOnDesktop = useDesktopFinePointer();
  const instanceId = useId();
  const tableRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [modalAnnouncement, setModalAnnouncement] = useState('');
  const [tableAnnouncement, setTableAnnouncement] = useState('');
  const [zOverrides, setZOverrides] = useState({});

  const topZRef = useRef(14);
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

  const bringToFront = useCallback((id) => {
    topZRef.current = Math.min(40, topZRef.current + 1);
    const nextZ = topZRef.current;
    setZOverrides((prev) => {
      if (prev[id] === nextZ) return prev;
      // If we hit the ceiling, rebase existing dragged layers cleanly while putting id on top
      if (nextZ >= 40) {
        topZRef.current = 18;
        return { [id]: 18 };
      }
      return { ...prev, [id]: nextZ };
    });
  }, []);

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
              ? `Flipped ${current.caption} to before photo.`
              : `Flipped ${current.caption} to turnover checklist.`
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

          {/* Mobile (<768px): frameless fanned swipeable stack directly on the section surface */}
          <div className="md:hidden">
            <PolaroidStack
              items={items}
              reducedMotion={prefersReducedMotion}
              onAnnounce={setTableAnnouncement}
            />
          </div>

          {/* Tablet & Desktop (>=768px): dark navy linen tabletop surface */}
          <div
            ref={tableRef}
            style={DARK_TABLE_SURFACE_STYLE}
            data-testid="polaroid-table-surface"
            className="relative hidden w-full overflow-hidden rounded-[28px] border border-slate-800/90 md:block"
          >
            {/* Tactile fine linen noise overlay */}
            <span
              aria-hidden="true"
              style={{ backgroundImage: TABLE_GRAIN_SVG }}
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
            />

            {/* Organic overlapping scattered tabletop */}
            <ul
              data-testid="polaroid-table-grid"
              style={{
                '--table-h-md': `${tabletopHeights.tablet}px`,
                '--table-h-lg': `${tabletopHeights.desktop}px`,
              }}
              className="relative w-full list-none md:h-[var(--table-h-md)] lg:h-[var(--table-h-lg)]"
            >
              {scatteredItems.map(({ item, index, scatter }) => (
                <TablePrint
                  key={item.id}
                  item={item}
                  index={index}
                  scatter={scatter}
                  instanceId={instanceId}
                  isPickedUp={activeIndex === index}
                  canDrag={canDragOnDesktop}
                  prefersReducedMotion={prefersReducedMotion}
                  tableRef={tableRef}
                  zOverride={zOverrides[item.id]}
                  onBringToFront={bringToFront}
                  onOpen={openPolaroid}
                />
              ))}
            </ul>
          </div>

          {/* Single quiet hint line below the gallery */}
          {showHint && (
            <p className="mt-3 text-center text-xs font-medium tracking-wide text-[#2c4459]">
              <span className="hidden lg:inline">
                Click any print to pick it up &middot; Drag to push around the table &middot; Flip for checklist &amp; before
              </span>
              <span className="hidden md:inline lg:hidden">
                Click any print to pick it up &middot; Flip for checklist &amp; before
              </span>
              <span className="md:hidden">
                Swipe the stack or tap a print to flip
              </span>
            </p>
          )}
        </div>

        {/* Backdrop fade (lightened ~4px blur so the dark navy table stays readable behind) */}
        <AnimatePresence>
          {isModalOpen && (
            <motion.div
              key="polaroid-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.14 : 0.22 }}
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-[60] bg-slate-950/80 backdrop-blur-[4px]"
            />
          )}
        </AnimatePresence>

        {/* Picked-up Polaroid Modal Dialog (unmounts immediately on close so layoutId flies back to table) */}
        {activeEntry && (
          <PolaroidModal
            item={activeEntry.item}
            index={activeEntry.index}
            total={items.length}
            modalRotation={activeEntry.scatter.modalRotation}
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
