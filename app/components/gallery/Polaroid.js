'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { Check, Clock, MapPin, RotateCw, Sparkles } from 'lucide-react';
import { polaroidHandwriting } from './fonts';
import { getPolaroidScatter } from './scatter';

// Subtract the paper padding and 1px borders from the frame. Modal sizes mirror
// cardStageWidthClass, including the height limit and space for the side arrows.
const IMAGE_SIZES = {
  table: '(max-width: 1023px) 174px, (max-width: 1279px) 180px, 212px',
  tablePortrait: '(max-width: 1023px) 152px, (max-width: 1279px) 158px, 186px',
  stack: 'min(calc(100vw - 70px), 284px)',
  modal: [
    '(max-height: 500px) min(210px, calc(42vw - 18px), calc(88dvh - 56px))',
    '(max-width: 639px) min(calc(86vw - 26px), 494px, calc(74dvh - 110px))',
    'min(486px, calc(74dvh - 118px), calc(100vw - 202px))',
  ].join(', '),
  modalPortrait: [
    '(max-height: 500px) min(172px, calc(36vw - 18px), calc(66dvh - 66px))',
    '(max-width: 639px) min(calc(78vw - 26px), 374px, calc(55.5dvh - 98px))',
    'min(366px, calc(55.5dvh - 106px))',
  ].join(', '),
};

export function isPortraitItem(item) {
  return item?.orientation === 'portrait';
}

export function getPolaroidImageSizes(variant, item) {
  const portrait = isPortraitItem(item);
  if (variant === 'table') {
    return portrait ? IMAGE_SIZES.tablePortrait : IMAGE_SIZES.table;
  }
  if (variant === 'modal') {
    return portrait ? IMAGE_SIZES.modalPortrait : IMAGE_SIZES.modal;
  }
  return IMAGE_SIZES[variant] || IMAGE_SIZES.table;
}

// Crisp bright Polaroid photo paper (#fdfcf9) so prints pop cleanly against the dark navy table
const PAPER_SURFACE_STYLE = {
  backgroundColor: '#fdfcf9',
  backgroundImage:
    'linear-gradient(155deg, rgba(255,255,255,0.98) 0%, rgba(253,252,249,0.96) 60%, rgba(248,245,239,0.98) 100%)',
};

const BACK_CARDSTOCK_STYLE = {
  backgroundColor: '#faf7f1',
  backgroundImage:
    'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.85) 0%, transparent 55%), linear-gradient(165deg, #fdfcf9 0%, #f5efe5 100%)',
};

// Faint repeating diagonal "DAZZLE DIVAS · EST. 2018" watermark in slate-900 at 5% opacity
const WATERMARK_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='110' viewBox='0 0 220 110'%3E%3Cg transform='rotate(-22 110 55)'%3E%3Ctext x='10' y='52' font-family='ui-sans-serif, system-ui, sans-serif' font-size='10' font-weight='700' letter-spacing='2.2' fill='rgba(15,23,42,0.05)'%3EDAZZLE DIVAS %C2%B7 EST. 2018%3C/text%3E%3C/g%3E%3C/svg%3E")`;

const DEFAULT_CHECKLIST = [
  'Surfaces dusted & sanitized',
  'Glass & mirrors wiped streak-free',
  'Linens & towels neatly staged',
  'Floors vacuumed & checked',
];

function getOptionalMetaNotes(note) {
  if (!note) return [];
  const entries = [];
  if (note.city) {
    entries.push({ key: 'city', label: 'City', value: note.city, Icon: MapPin });
  }
  if (note.duration) {
    entries.push({ key: 'duration', label: 'Time', value: note.duration, Icon: Clock });
  }
  return entries;
}

function getPhotoAspectClass(variant, portrait) {
  if (!portrait) return 'aspect-square';
  if (variant === 'modal') return 'aspect-[3/4]';
  if (variant === 'table') return 'aspect-[4/5]';
  // Mobile stack keeps a uniform 1:1 aperture across the 3 fanned prints while objectPosition frames the portrait cleanly
  return 'aspect-square';
}

/**
 * Front face of a tactile Polaroid print ("after" photo + cleaner's handwritten caption).
 * Uses a fixed two-line caption block so card height never shifts when captions wrap,
 * with deterministic per-print handwriting tilt (±1.5deg) and size variation (±2px).
 */
export function PolaroidFront({
  item,
  variant = 'table',
  captionId,
  className = '',
}) {
  const isModal = variant === 'modal';
  const portrait = isPortraitItem(item);
  const hasBefore = Boolean(item.before && item.before.src);
  const { captionRotation, captionSizeDelta } = getPolaroidScatter(item.id);

  const baseSizePx = isModal ? 28 : variant === 'stack' ? 21 : 19;
  const computedFontSize = `${baseSizePx + captionSizeDelta}px`;
  const aspectClass = getPhotoAspectClass(variant, portrait);

  return (
    <div
      style={PAPER_SURFACE_STYLE}
      data-polaroid-orientation={portrait ? 'portrait' : 'landscape'}
      className={[
        'relative w-full select-none overflow-hidden rounded-[3px] border border-[#eae5dc] text-left',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.98),inset_0_-1px_0_rgba(100,90,76,0.12)]',
        isModal
          ? 'p-3 pb-3.5 sm:p-4 sm:pb-5 [@media(max-height:500px)]:p-2 [@media(max-height:500px)]:pb-2.5'
          : 'p-2.5 pb-3 lg:p-3 lg:pb-3.5',
        className,
      ].join(' ')}
    >
      {/* Subtle photographic paper sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[3px] bg-[radial-gradient(circle_at_15%_10%,rgba(255,255,255,0.5),transparent_52%)]"
      />

      {/* Recessed instant-film photo window */}
      <div
        className={[
          'relative w-full overflow-hidden rounded-[2px] bg-[#e6dfd4] shadow-[inset_0_1px_4px_rgba(8,47,73,0.18)] ring-1 ring-black/10',
          aspectClass,
        ].join(' ')}
      >
        <Image
          src={item.after.src}
          alt={item.after.alt}
          fill
          loading={isModal ? 'eager' : 'lazy'}
          quality={isModal ? 75 : 70}
          draggable={false}
          sizes={getPolaroidImageSizes(variant, item)}
          style={{ objectPosition: item.after.objectPosition || '50% 50%' }}
          className="object-cover"
        />

        {/* Subtle photographic gloss */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14)_0%,transparent_38%,rgba(8,47,73,0.06)_100%)]"
        />
      </div>

      {/* Fixed two-line handwritten caption chin (prevents vertical shift across 1-line/2-line captions) */}
      <div
        className={[
          'relative flex items-start justify-between gap-2',
          isModal
            ? 'mt-3 h-[58px] px-1 sm:mt-4 sm:h-[64px] [@media(max-height:500px)]:mt-1.5 [@media(max-height:500px)]:h-[44px]'
            : 'mt-2.5 h-[50px] px-0.5',
        ].join(' ')}
      >
        <p
          id={captionId}
          data-polaroid-caption="true"
          style={{
            transform: `rotate(${captionRotation}deg)`,
            fontSize: computedFontSize,
          }}
          className={[
            polaroidHandwriting.className,
            'line-clamp-2 origin-left pr-1.5 font-semibold leading-[1.12] text-diva-navy-950',
            isModal ? '[@media(max-height:500px)]:!text-lg' : '',
          ].join(' ')}
        >
          {item.caption}
        </p>

        {/* Tasteful single corner stamp on prints with a real before/after pair */}
        {hasBefore && (
          <span
            aria-hidden="true"
            className="mt-0.5 inline-flex shrink-0 items-center gap-1 self-end pb-0.5 text-[11px] font-semibold tracking-wide text-diva-pink-700"
          >
            <span>before</span>
            <RotateCw className="h-3 w-3" />
          </span>
        )}
      </div>

      {/* Subtle folded paper ear at bottom-right corner on paired prints */}
      {hasBefore && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 bg-[linear-gradient(135deg,#ede6da_50%,#dad0c0_50%)] shadow-[-1px_-1px_2px_rgba(8,47,73,0.14)]"
        />
      )}
    </div>
  );
}

/**
 * Back face of a Polaroid print:
 * - Paired prints: registered square object-cover "before" comparison matching front framing.
 * - Single prints: tactile "Turnover checklist" card with room-appropriate standard tasks,
 *   rotated GUEST-READY rubber stamp, and faint diagonal DAZZLE DIVAS · EST. 2018 watermark.
 */
export function PolaroidBack({ item, variant = 'modal', className = '' }) {
  const isModal = variant === 'modal';
  const portrait = isPortraitItem(item);
  const hasBefore = Boolean(item.before && item.before.src);
  const optionalNotes = getOptionalMetaNotes(item.note);
  const checklist =
    Array.isArray(item.checklist) && item.checklist.length > 0
      ? item.checklist
      : DEFAULT_CHECKLIST;
  const turnoverContext = item.note?.context || 'Volusia County turnover';

  if (hasBefore) {
    // Registered comparison matching PolaroidFront's exact padding & aperture
    return (
      <div
        style={PAPER_SURFACE_STYLE}
        className={[
          'relative flex h-full w-full select-none flex-col justify-between overflow-hidden rounded-[3px] border border-[#eae5dc] text-left',
          'shadow-[inset_0_1px_0_rgba(255,255,255,0.98),inset_0_-1px_0_rgba(100,90,76,0.12)]',
          isModal
            ? 'p-3 pb-3.5 sm:p-4 sm:pb-5 [@media(max-height:500px)]:p-2 [@media(max-height:500px)]:pb-2.5'
            : 'p-2.5 pb-3 lg:p-3 lg:pb-3.5',
          className,
        ].join(' ')}
      >
        {/* Registered "Before" photo window (identical aspect & framing to front "After") */}
        <div
          className={[
            'relative w-full overflow-hidden rounded-[2px] bg-[#e6dfd4] shadow-[inset_0_1px_4px_rgba(8,47,73,0.18)] ring-1 ring-black/10',
            getPhotoAspectClass(variant, portrait),
          ].join(' ')}
        >
          <Image
            src={item.before.src}
            alt={item.before.alt}
            fill
            loading="lazy"
            draggable={false}
            sizes={getPolaroidImageSizes(variant, item)}
            style={{ objectPosition: item.before.objectPosition || '50% 50%' }}
            className="object-cover"
          />
          <span className="absolute left-2.5 top-2.5 rounded-full bg-slate-900/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm">
            Before
          </span>
        </div>

        {/* Registered bottom chin matching front chin height */}
        <div
          className={[
            'relative flex items-center justify-between gap-2',
            isModal
              ? 'mt-3 h-[58px] px-1 sm:mt-4 sm:h-[64px] [@media(max-height:500px)]:mt-1.5 [@media(max-height:500px)]:h-[44px]'
              : 'mt-2.5 h-[50px] px-0.5',
          ].join(' ')}
        >
          <div className="min-w-0">
            <p
              className={[
                polaroidHandwriting.className,
                'truncate pr-1.5 font-semibold leading-tight text-diva-navy-950',
                isModal
                  ? 'text-2xl sm:text-[26px] [@media(max-height:500px)]:text-base'
                  : 'text-xl',
              ].join(' ')}
            >
              Before &mdash; {item.note?.room || item.caption}
            </p>
            {optionalNotes.length > 0 && (
              <dl className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5">
                {optionalNotes.map(({ key, label, value, Icon }) => (
                  <div key={key} className="inline-flex items-center gap-1">
                    <Icon className="h-3 w-3 text-diva-pink-700" aria-hidden="true" />
                    <dt className="sr-only">{label}</dt>
                    <dd className="text-xs font-medium text-[#2c4459]">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center gap-1 self-end pb-0.5 text-[11px] font-semibold text-diva-pink-700"
          >
            <RotateCw className="h-3 w-3" />
            <span>after</span>
          </span>
        </div>
      </div>
    );
  }

  // No-before back: standard room-type Turnover checklist card with watermark & GUEST-READY stamp
  return (
    <div
      style={BACK_CARDSTOCK_STYLE}
      className={[
        'relative flex h-full w-full select-none flex-col justify-between overflow-hidden [container-type:inline-size] rounded-[3px] border border-[#e3dbce] text-left',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.92),inset_0_-1px_0_rgba(120,103,84,0.14)]',
        isModal
          ? 'p-4 sm:p-5 [@media(max-height:500px)]:p-2.5'
          : 'p-3.5',
        className,
      ].join(' ')}
    >
      {/* Faint repeating diagonal studio watermark in slate-900/5 */}
      <span
        aria-hidden="true"
        style={{ backgroundImage: WATERMARK_SVG }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Top checklist header */}
      <div className="relative z-10 flex shrink-0 items-center justify-between gap-2 border-b border-slate-900/15 pb-2 [@media(max-height:500px)]:pb-1">
        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2c4459]">
          Turnover checklist
        </span>
        {item.note?.room && (
          <span className="rounded-full bg-slate-900/10 px-2.5 py-0.5 text-[11px] font-semibold text-slate-900">
            {item.note.room}
          </span>
        )}
      </div>

      {/* Checklist body */}
      <div className="relative z-10 my-2.5 flex min-h-0 flex-1 flex-col justify-center [@media(max-height:500px)]:my-1">
        {optionalNotes.length > 0 && (
          <dl className="mb-2 flex flex-wrap gap-x-4 gap-y-1">
            {optionalNotes.map(({ key, label, value, Icon }) => (
              <div key={key} className="inline-flex items-center gap-1.5">
                <Icon className="h-3.5 w-3.5 text-diva-pink-700" aria-hidden="true" />
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#2c4459]">
                  {label}:
                </dt>
                <dd
                  className={[
                    polaroidHandwriting.className,
                    'text-lg font-semibold text-diva-navy-950',
                  ].join(' ')}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        <ul className="space-y-2 sm:space-y-2.5 [@container(max-width:250px)]:space-y-1 [@media(max-height:500px)]:space-y-0.5">
          {checklist.map((task) => (
            <li
              key={task}
              className="flex items-start gap-2 border-b border-slate-900/10 pb-1.5 last:border-b-0 [@media(max-height:500px)]:pb-0.5"
            >
              <Check
                className="mt-1 h-4 w-4 shrink-0 text-diva-pink-700 [@media(max-height:500px)]:mt-0.5 [@media(max-height:500px)]:h-3 [@media(max-height:500px)]:w-3"
                strokeWidth={2.75}
                aria-hidden="true"
              />
              <span
                className={[
                  polaroidHandwriting.className,
                  'pr-1 font-semibold leading-[1.15] text-diva-navy-950',
                  isModal
                    ? 'text-[clamp(15px,7.25cqw,25px)] [@media(max-height:500px)]:text-[15px]'
                    : 'text-[min(7.25cqw,20px)]',
                ].join(' ')}
              >
                {task}
              </span>
            </li>
          ))}
        </ul>

        {/* Tilted -8deg GUEST-READY rubber stamp (diva-pink-700 at 85% opacity) */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-2 flex justify-end pr-1 [@container(max-width:250px)]:hidden [@media(max-height:500px)]:hidden"
        >
          <span
            style={{ transform: 'rotate(-8deg) skewX(-2deg)' }}
            className="inline-block rounded-[3px] border-2 border-diva-pink-700/85 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-diva-pink-700/85 shadow-[inset_0_0_0_1px_rgba(190,24,93,0.28)]"
          >
            Guest-Ready
          </span>
        </div>
      </div>

      {/* Bottom studio footer */}
      <div className="relative z-10 flex shrink-0 items-center justify-between border-t border-slate-900/15 pt-2 text-xs text-[#2c4459] [@media(max-height:500px)]:pt-1">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Sparkles
            className="h-3.5 w-3.5 text-diva-pink-700"
            aria-hidden="true"
          />
          {turnoverContext}
        </span>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1 font-semibold text-diva-pink-700"
        >
          <RotateCw className="h-3 w-3" />
          after
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive 3D-flippable Polaroid card with mid-flip lift (scale 1.035 + deeper shadow).
 * Falls back to a smooth opacity crossfade when `reducedMotion` is enabled.
 */
export default function Polaroid({
  item,
  isFlipped = false,
  variant = 'modal',
  reducedMotion = false,
  captionId,
  className = '',
}) {
  const prevFlippedRef = useRef(isFlipped);
  const liftProgress = useMotionValue(0);
  const liftScale = useTransform(liftProgress, [0, 1], [1, 1.035]);
  const liftY = useTransform(liftProgress, [0, 1], [0, -10]);
  const liftShadow = useTransform(
    liftProgress,
    [0, 1],
    [
      '0 28px 64px -16px rgba(2, 6, 23, 0.55), 0 12px 24px -10px rgba(2, 6, 23, 0.35)',
      '0 48px 98px -12px rgba(2, 6, 23, 0.78), 0 22px 40px -10px rgba(2, 6, 23, 0.5)',
    ]
  );

  // Mid-flip lift impulse whenever the card flips (skipped on mount and under reduced motion)
  useEffect(() => {
    if (prevFlippedRef.current === isFlipped) return;
    prevFlippedRef.current = isFlipped;
    if (reducedMotion) {
      liftProgress.set(0);
      return;
    }
    const controls = animate(liftProgress, [0, 1, 0], {
      duration: 0.48,
      times: [0, 0.45, 1],
      ease: 'easeInOut',
    });
    return () => controls.stop();
  }, [isFlipped, reducedMotion, liftProgress]);

  if (reducedMotion) {
    return (
      <div className={['relative w-full', className].join(' ')}>
        {/* Keep front in normal flow so height never shifts on crossfade */}
        <motion.div
          animate={{ opacity: isFlipped ? 0 : 1 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          aria-hidden={isFlipped}
          className={isFlipped ? 'pointer-events-none' : ''}
        >
          <PolaroidFront
            item={item}
            variant={variant}
            captionId={captionId}
          />
        </motion.div>

        <motion.div
          initial={false}
          animate={{ opacity: isFlipped ? 1 : 0 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          aria-hidden={!isFlipped}
          className={[
            'absolute inset-0',
            isFlipped ? '' : 'pointer-events-none',
          ].join(' ')}
        >
          <PolaroidBack item={item} variant={variant} />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      style={{ perspective: '1400px' }}
      className={['relative w-full', className].join(' ')}
    >
      <motion.div
        style={{
          scale: liftScale,
          y: liftY,
          boxShadow: variant === 'modal' ? liftShadow : undefined,
        }}
        className="w-full rounded-[3px]"
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{
            type: 'spring',
            stiffness: 210,
            damping: 24,
            mass: 0.9,
          }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative w-full"
        >
          {/* Front Face */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}
            aria-hidden={isFlipped}
          >
            <PolaroidFront
              item={item}
              variant={variant}
              captionId={captionId}
            />
          </div>

          {/* Back Face */}
          <div
            style={{
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            aria-hidden={!isFlipped}
            className="absolute inset-0"
          >
            <PolaroidBack item={item} variant={variant} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
