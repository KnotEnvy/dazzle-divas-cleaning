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
import { Layers } from 'lucide-react';
import { GALLERY_ITEMS } from './galleryData';
import { PolaroidFront, isPortraitItem } from './Polaroid';
import PolaroidModal from './PolaroidModal';
import PolaroidStack from './PolaroidStack';
import {
  buildGalleryHands,
  getPolaroidScatter,
  getTabletopHeights,
} from './scatter';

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

const TABLET_OR_DESKTOP_MQ = '(min-width: 768px)';
const DESKTOP_FINE_POINTER_MQ =
  '(min-width: 1024px) and (hover: hover) and (pointer: fine)';

function createMediaQueryHook(query) {
  function subscribe(callback) {
    if (typeof window === 'undefined' || !window.matchMedia) return () => {};
    const mq = window.matchMedia(query);
    mq.addEventListener('change', callback);
    return () => mq.removeEventListener('change', callback);
  }
  function getSnapshot() {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  }
  return function useMediaQuery() {
    // null keeps the server markup for the first hydration pass only.
    return useSyncExternalStore(subscribe, getSnapshot, () => null);
  };
}

/**
 * True only at tablet/desktop viewports (>=768px) after hydration.
 * Prevents mobile devices from hydrating ~20 hidden Framer Motion layout/drag
 * nodes inside the `hidden md:block` tabletop while preserving SSR HTML & 0 CLS.
 */
const useTabletOrDesktop = createMediaQueryHook(TABLET_OR_DESKTOP_MQ);

/**
 * True only on desktop viewports (>=1024px) with a fine pointer (mouse/trackpad).
 * Keeps drag disabled on touch devices and tablets.
 */
const useDesktopFinePointer = createMediaQueryHook(DESKTOP_FINE_POINTER_MQ);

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
  if (item.note?.city) {
    parts.push(item.note.city);
  } else if (item.note?.context) {
    parts.push(item.note.context);
  }
  if (item.note?.duration) parts.push(item.note.duration);
  const noteSummary = parts.length > 0 ? `${parts.join(', ')}. ` : '';
  const hasBefore = Boolean(item.before && item.before.src);
  return `${noteSummary}Pick up print to inspect${
    hasBefore ? ' and flip for before photo' : ' and flip for turnover checklist'
  }.`;
}

/**
 * Lightweight print for SSR and the matching hydration pass. Once the viewport
 * is known, phones keep only the stack and larger screens get interactive prints.
 */
function StaticTablePrint({ item, globalIndex, slotIndex, scatter, instanceId, onOpen }) {
  const captionId = `${instanceId}-cap-${item.id}`;
  const descId = `${instanceId}-desc-${item.id}`;
  const portrait = isPortraitItem(item);
  const widthClass = portrait
    ? 'w-[174px] lg:w-[184px] xl:w-[212px]'
    : 'w-[196px] lg:w-[206px] xl:w-[238px]';

  return (
    <li
      style={{
        '--p-left-md': `${scatter.tablet.left}%`,
        '--p-top-md': `${scatter.tablet.top}%`,
        '--p-z-md': scatter.tablet.zIndex,
        '--p-left-lg': `${scatter.desktop.left}%`,
        '--p-top-lg': `${scatter.desktop.top}%`,
        '--p-z-lg': scatter.desktop.zIndex,
      }}
      data-polaroid-item={item.id}
      data-polaroid-slot={slotIndex}
      data-z-layer={scatter.desktop.zIndex}
      className={[
        'absolute left-[var(--p-left-md)] top-[var(--p-top-md)] z-[var(--p-z-md)] hover:z-[45] focus-within:z-[48] lg:left-[var(--p-left-lg)] lg:top-[var(--p-top-lg)] lg:z-[var(--p-z-lg)]',
        widthClass,
      ].join(' ')}
    >
      <p id={descId} className="sr-only">
        {buildItemDescription(item)}
      </p>
      <button
        type="button"
        draggable={false}
        onClick={(event) => onOpen(globalIndex, event.currentTarget)}
        aria-describedby={descId}
        aria-haspopup="dialog"
        data-polaroid-id={item.id}
        data-rotation={scatter.rotation}
        className="group relative block w-full cursor-pointer rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900"
      >
        <div
          style={{ transform: `rotate(${scatter.rotation}deg)` }}
          className="w-full rounded-[3px] shadow-[0_6px_14px_rgba(0,0,0,0.34),0_18px_36px_-8px_rgba(0,0,0,0.52)]"
        >
          <PolaroidFront item={item} variant="table" captionId={captionId} />
        </div>
      </button>
    </li>
  );
}

function TablePrint({
  item,
  globalIndex,
  slotIndex,
  scatter,
  instanceId,
  dealGeneration,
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
  const portrait = isPortraitItem(item);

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
    if (canDrag && event.detail !== 0) {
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
    onOpen(globalIndex, event.currentTarget);
  };

  const widthClass = portrait
    ? 'w-[174px] lg:w-[184px] xl:w-[212px]'
    : 'w-[196px] lg:w-[206px] xl:w-[238px]';

  const shouldAnimateDealIn = dealGeneration > 0;
  const itemStyle = {
    '--p-left-md': `${scatter.tablet.left}%`,
    '--p-top-md': `${scatter.tablet.top}%`,
    '--p-z-md': zOverride ?? scatter.tablet.zIndex,
    '--p-left-lg': `${scatter.desktop.left}%`,
    '--p-top-lg': `${scatter.desktop.top}%`,
    '--p-z-lg': zOverride ?? scatter.desktop.zIndex,
  };
  const itemClassName = [
    'absolute left-[var(--p-left-md)] top-[var(--p-top-md)] z-[var(--p-z-md)] hover:z-[45] focus-within:z-[48] lg:left-[var(--p-left-lg)] lg:top-[var(--p-top-lg)] lg:z-[var(--p-z-lg)]',
    widthClass,
    canDrag && !isPickedUp ? 'cursor-grab active:cursor-grabbing' : '',
  ].join(' ');

  const cardButton = (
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
  );

  const innerContent = (
    <>
      <p id={descId} className="sr-only">
        {buildItemDescription(item)}
      </p>
      {shouldAnimateDealIn ? (
        <motion.div
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 24, scale: 0.93 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.14, ease: 'easeOut' }
              : {
                  type: 'spring',
                  stiffness: 280,
                  damping: 25,
                  delay: slotIndex * 0.032,
                }
          }
        >
          {cardButton}
        </motion.div>
      ) : (
        cardButton
      )}
    </>
  );

  if (!canDrag) {
    return (
      <li
        style={itemStyle}
        data-polaroid-item={item.id}
        data-polaroid-slot={slotIndex}
        data-z-layer={zOverride ?? scatter.desktop.zIndex}
        className={itemClassName}
      >
        {innerContent}
      </li>
    );
  }

  return (
    <motion.li
      drag={!isPickedUp}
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
      style={itemStyle}
      data-polaroid-item={item.id}
      data-polaroid-slot={slotIndex}
      data-z-layer={zOverride ?? scatter.desktop.zIndex}
      className={itemClassName}
    >
      {innerContent}
    </motion.li>
  );
}

/**
 * Interactive Polaroid Table gallery for Dazzle Divas Cleaning.
 *
 * - Desktop & tablet (>=768px): deals one balanced "hand" of 8–9 prints at a time onto
 *   a dark navy (slate-900) linen tabletop so only the current hand's thumbnails load.
 *   "Deal another hand" cycles smoothly through all hands and wraps around. Clicking any
 *   print lifts it into a modal that browses the entire collection with ±1 prefetching.
 * - Mobile (<768px): frameless fanned swipe/flick Polaroid stack mounting only the top
 *   3 prints in the DOM, with tap-to-flip in place across all photos.
 */
export default function PolaroidTable({
  items = GALLERY_ITEMS,
  showHint = true,
  headingId,
  className = '',
  initialAction = null,
}) {
  const prefersReducedMotion = useSafeReducedMotion();
  const isTabletOrDesktop = useTabletOrDesktop();
  const canDragOnDesktop = useDesktopFinePointer();
  const instanceId = useId();
  const handStatusId = `${instanceId}-hand-status`;
  const tableRef = useRef(null);
  const stackCardRef = useRef(null);
  const dealRef = useRef(null);

  const initialOpenIndex =
    initialAction?.type === 'open' &&
    initialAction.index >= 0 &&
    initialAction.index < items.length
      ? initialAction.index
      : null;

  const [handIndex, setHandIndex] = useState(() =>
    initialAction?.type === 'deal' ? 1 : 0
  );
  const [dealGeneration, setDealGeneration] = useState(() =>
    initialAction?.type === 'deal' ? 1 : 0
  );
  const [activeIndex, setActiveIndex] = useState(initialOpenIndex);
  const [isFlipped, setIsFlipped] = useState(false);
  const [modalAnnouncement, setModalAnnouncement] = useState(() =>
    initialOpenIndex !== null
      ? `Picked up ${items[initialOpenIndex].caption}, photo ${initialOpenIndex + 1} of ${items.length}.`
      : ''
  );
  const [tableAnnouncement, setTableAnnouncement] = useState('');
  const [zOverrides, setZOverrides] = useState({});

  const topZRef = useRef(18);
  const isOpenRef = useRef(initialOpenIndex !== null);
  const wasOpenRef = useRef(initialOpenIndex !== null);
  const originalTriggerRef = useRef(null);
  const originalTriggerIdRef = useRef(
    initialOpenIndex !== null ? items[initialOpenIndex].id : null
  );

  const isModalOpen = activeIndex !== null;

  const hands = useMemo(() => buildGalleryHands(items, 9), [items]);
  const safeHandIndex = hands.length > 0 ? handIndex % hands.length : 0;
  const currentHand = useMemo(
    () => hands[safeHandIndex] || [],
    [hands, safeHandIndex]
  );

  const maxHandSize = useMemo(
    () => hands.reduce((max, hand) => Math.max(max, hand.length), 0),
    [hands]
  );

  const tabletopHeights = useMemo(
    () => getTabletopHeights(maxHandSize),
    [maxHandSize]
  );

  // Restore focus to the original trigger cleanly once modal closes and inert is cleared.
  useEffect(() => {
    if (wasOpenRef.current && !isModalOpen) {
      const target = originalTriggerRef.current;
      const targetId = target?.dataset?.polaroidId || originalTriggerIdRef.current;
      // Crossing a breakpoint can replace the trigger or switch to the mobile stack.
      const print = Array.from(tableRef.current.querySelectorAll('[data-polaroid-id]'))
        .find((button) => button.dataset.polaroidId === targetId);
      if (stackCardRef.current?.offsetParent) {
        stackCardRef.current.focus();
      } else {
        (print || dealRef.current)?.focus();
      }
      originalTriggerRef.current = null;
      originalTriggerIdRef.current = null;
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
        topZRef.current = 20;
        return { [id]: 20 };
      }
      return { ...prev, [id]: nextZ };
    });
  }, []);

  const handleDealNextHand = useCallback(() => {
    if (hands.length <= 1) return;
    const nextHand = (safeHandIndex + 1) % hands.length;
    setHandIndex(nextHand);
    setDealGeneration((prev) => prev + 1);
    setZOverrides({});
    topZRef.current = 18;
    const nextCount = hands[nextHand].length;
    setTableAnnouncement(
      nextHand === 0
        ? `Dealt hand 1 of ${hands.length}: back to the first ${nextCount} turnover photos.`
        : `Dealt hand ${nextHand + 1} of ${hands.length}: ${nextCount} turnover photos on the table.`
    );
  }, [hands, safeHandIndex]);

  const openPolaroid = useCallback(
    (index, triggerEl = null) => {
      if (index < 0 || index >= items.length) return;
      originalTriggerRef.current = triggerEl || document.activeElement;
      originalTriggerIdRef.current = items[index].id;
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

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const activeHandEntry =
    activeIndex !== null
      ? currentHand.find((entry) => entry.globalIndex === activeIndex) || null
      : null;
  const activeModalRotation = activeItem
    ? activeHandEntry
      ? activeHandEntry.scatter.modalRotation
      : getPolaroidScatter(activeItem.id, activeIndex % 9, 9).modalRotation
    : 1.25;

  const prevModalItem =
    activeIndex !== null && items.length > 1
      ? items[(activeIndex - 1 + items.length) % items.length]
      : null;
  const nextModalItem =
    activeIndex !== null && items.length > 1
      ? items[(activeIndex + 1) % items.length]
      : null;

  const galleryContent = (
    <div
      role="region"
      aria-labelledby={headingId || undefined}
      aria-label={
        headingId ? undefined : 'Polaroid photo gallery of completed cleanings'
      }
      className={['w-full', className].join(' ')}
    >
      {/* Background tabletop + controls become inert while the picked-up modal is open */}
      <div inert={isModalOpen} data-testid="polaroid-table-background">
        {/* Screen-reader live region for hand deals, put-down, and mobile stack feedback */}
        <div
          className="sr-only"
          aria-live="polite"
          aria-atomic="true"
          data-testid="polaroid-table-live"
        >
          {tableAnnouncement}
        </div>

        {/* Mobile (<768px): frameless fanned swipeable stack directly on the section surface */}
        <div className="md:hidden">
          {!isTabletOrDesktop && (
            <PolaroidStack
              cardRef={stackCardRef}
              items={items}
              reducedMotion={prefersReducedMotion}
              onAnnounce={setTableAnnouncement}
              initialAction={initialAction}
            />
          )}
        </div>

        {/* Tablet & Desktop (>=768px): dark navy linen tabletop surface */}
        <div
          ref={tableRef}
          style={DARK_TABLE_SURFACE_STYLE}
          data-testid="polaroid-table-surface"
          data-hand-index={safeHandIndex}
          className="relative hidden w-full overflow-hidden rounded-[28px] border border-slate-800/90 md:block"
        >
          {/* Tactile fine linen noise overlay */}
          <span
            aria-hidden="true"
            style={{ backgroundImage: TABLE_GRAIN_SVG }}
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
          />

          {/* Organic overlapping scattered tabletop (only current hand mounted) */}
          <div
            style={{
              '--table-h-md': `${tabletopHeights.tablet}px`,
              '--table-h-lg': `${tabletopHeights.desktop}px`,
            }}
            className="relative w-full md:h-[var(--table-h-md)] lg:h-[var(--table-h-lg)]"
          >
            {isTabletOrDesktop ? (
              // Replace the hand immediately. Waiting for exiting shared-layout frames
              // can strand the old hand at opacity 0 after a pickup. TablePrint animates entry.
              <ul
                key={safeHandIndex}
                data-testid="polaroid-table-grid"
                className="relative h-full w-full list-none"
              >
                {currentHand.map(({ item, globalIndex, slotIndex, scatter }) => (
                  <TablePrint
                    key={item.id}
                    item={item}
                    globalIndex={globalIndex}
                    slotIndex={slotIndex}
                    scatter={scatter}
                    instanceId={instanceId}
                    dealGeneration={dealGeneration}
                    isPickedUp={activeIndex === globalIndex}
                    canDrag={canDragOnDesktop}
                    prefersReducedMotion={prefersReducedMotion}
                    tableRef={tableRef}
                    zOverride={zOverrides[item.id]}
                    onBringToFront={bringToFront}
                    onOpen={openPolaroid}
                  />
                ))}
              </ul>
            ) : isTabletOrDesktop === null ? (
              <ul
                data-testid="polaroid-table-grid"
                className="relative h-full w-full list-none"
              >
                {currentHand.map(({ item, globalIndex, slotIndex, scatter }) => (
                  <StaticTablePrint
                    key={item.id}
                    item={item}
                    globalIndex={globalIndex}
                    slotIndex={slotIndex}
                    scatter={scatter}
                    instanceId={instanceId}
                    onOpen={openPolaroid}
                  />
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        {/* Desktop & tablet hand controls */}
        {hands.length > 1 && (
          <div className="mt-5 hidden flex-wrap items-center justify-between gap-4 px-1 md:flex">
            <p
              id={handStatusId}
              data-testid="polaroid-hand-status"
              className="text-sm font-medium tabular-nums text-slate-700"
            >
              <span className="font-semibold text-slate-900">
                Hand {safeHandIndex + 1} of {hands.length}
              </span>
              <span aria-hidden="true" className="mx-2 text-slate-400">
                &middot;
              </span>
              <span>
                {currentHand.length} of {items.length} turnovers on the table
              </span>
            </p>

            <button
              type="button"
              ref={dealRef}
              onClick={handleDealNextHand}
              aria-describedby={handStatusId}
              data-testid="polaroid-deal-button"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 focus-visible:ring-offset-diva-sand-50"
            >
              <Layers className="h-4 w-4 text-diva-pink-400" aria-hidden="true" />
              <span>Deal another hand</span>
            </button>
          </div>
        )}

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

      {/* Picked-up Polaroid Modal Dialog (browses all items; images load on pickup) */}
      {activeItem && (
        <PolaroidModal
          item={activeItem}
          prevItem={prevModalItem}
          nextItem={nextModalItem}
          index={activeIndex}
          total={items.length}
          isInCurrentHand={Boolean(activeHandEntry)}
          modalRotation={activeModalRotation}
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
  );

  return <LayoutGroup id={instanceId}>{galleryContent}</LayoutGroup>;
}
