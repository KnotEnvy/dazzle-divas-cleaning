'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Clock, Home, MapPin, RotateCw, Sparkles } from 'lucide-react';
import { polaroidHandwriting } from './fonts';

// Sized to match actual rendered photo widths after page gutters, tabletop padding,
// and Polaroid paper margins across 375px, 768px, 1024px, and 1366px+.
const IMAGE_SIZES = {
  table: '(max-width: 767px) 277px, (max-width: 1023px) 180px, (max-width: 1279px) 214px, 228px',
  stack: '(max-width: 399px) calc(100vw - 98px), 284px',
  modal: '(max-width: 639px) calc(100vw - 64px), (max-height: 500px) 220px, 480px',
};

const BEFORE_IMAGE_SIZES = {
  stack: '(max-width: 399px) calc(100vw - 112px), 264px',
  modal: '(max-width: 639px) calc(100vw - 96px), (max-height: 500px) 200px, 440px',
};

const PAPER_SURFACE_STYLE = {
  backgroundColor: '#fdfcf9',
  backgroundImage:
    'linear-gradient(155deg, rgba(255,255,255,0.95) 0%, rgba(250,246,238,0.88) 55%, rgba(242,235,224,0.92) 100%)',
};

const BACK_CARDSTOCK_STYLE = {
  backgroundColor: '#f8f3ea',
  backgroundImage:
    'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.75) 0%, transparent 55%), linear-gradient(165deg, #fbf8f2 0%, #f1e8da 100%)',
};

const RULED_LINES_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(8, 47, 73, 0.1) 27px, rgba(8, 47, 73, 0.1) 28px)',
};

function getPopulatedNotes(note) {
  if (!note) return [];
  const entries = [];
  if (note.room) {
    entries.push({ key: 'room', label: 'Room', value: note.room, Icon: Home });
  }
  if (note.city) {
    entries.push({ key: 'city', label: 'City', value: note.city, Icon: MapPin });
  }
  if (note.duration) {
    entries.push({ key: 'duration', label: 'Time', value: note.duration, Icon: Clock });
  }
  return entries;
}

/**
 * Front face of a tactile Polaroid print ("after" photo + handwritten caption).
 * Uses a fixed two-line caption block so card height never shifts when captions wrap.
 */
export function PolaroidFront({
  item,
  variant = 'table',
  captionId,
  className = '',
}) {
  const isModal = variant === 'modal';
  const hasBefore = Boolean(item.before && item.before.src);

  return (
    <div
      style={PAPER_SURFACE_STYLE}
      className={[
        'relative w-full select-none overflow-hidden rounded-[3px] border border-[#e3d9c8] text-left',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.96),inset_0_-1px_0_rgba(120,103,84,0.14)]',
        isModal
          ? 'p-3 pb-3.5 sm:p-4 sm:pb-5 [@media(max-height:500px)]:p-2 [@media(max-height:500px)]:pb-2.5'
          : 'p-2.5 pb-3 lg:p-3 lg:pb-3.5',
        className,
      ].join(' ')}
    >
      {/* Subtle photographic paper sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[3px] bg-[radial-gradient(circle_at_15%_10%,rgba(255,255,255,0.48),transparent_52%)]"
      />

      {/* Recessed instant-film photo window */}
      <div className="relative aspect-square w-full overflow-hidden rounded-[2px] bg-[#e9e1d5] shadow-[inset_0_1px_4px_rgba(8,47,73,0.18)] ring-1 ring-black/10">
        <Image
          src={item.after.src}
          alt={item.after.alt}
          fill
          loading="lazy"
          draggable={false}
          sizes={IMAGE_SIZES[variant] || IMAGE_SIZES.table}
          className="object-cover object-center"
        />

        {/* Subtle photographic gloss */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14)_0%,transparent_38%,rgba(8,47,73,0.06)_100%)]"
        />
      </div>

      {/* Fixed two-line handwritten caption chin (prevents layout jump across 1-line/2-line captions) */}
      <div
        className={[
          'relative flex items-start justify-between gap-2',
          isModal
            ? 'mt-3 h-[56px] px-1 sm:mt-4 sm:h-[62px] [@media(max-height:500px)]:mt-1.5 [@media(max-height:500px)]:h-[44px]'
            : 'mt-2.5 h-[48px] px-0.5',
        ].join(' ')}
      >
        <p
          id={captionId}
          className={[
            polaroidHandwriting.className,
            'line-clamp-2 pr-1.5 font-semibold leading-[1.12] text-diva-navy-950',
            isModal
              ? 'text-2xl sm:text-[30px] [@media(max-height:500px)]:text-lg'
              : 'text-[20px] lg:text-[22px]',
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
          className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 bg-[linear-gradient(135deg,#ebe1d1_50%,#d9ccb8_50%)] shadow-[-1px_-1px_2px_rgba(8,47,73,0.12)]"
        />
      )}
    </div>
  );
}

/**
 * Back face of a Polaroid print ("before" photo in object-contain when available +
 * verified handwritten job note fields only — never recycling alt text or inventing facts).
 */
export function PolaroidBack({ item, variant = 'modal', className = '' }) {
  const isModal = variant === 'modal';
  const hasBefore = Boolean(item.before && item.before.src);
  const notes = getPopulatedNotes(item.note);

  return (
    <div
      style={BACK_CARDSTOCK_STYLE}
      className={[
        'relative flex h-full w-full select-none flex-col justify-between overflow-hidden rounded-[3px] border border-[#ddd1be] text-left',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.88),inset_0_-1px_0_rgba(120,103,84,0.15)]',
        isModal
          ? 'p-3.5 sm:p-5 [@media(max-height:500px)]:p-2.5'
          : 'p-3.5',
        className,
      ].join(' ')}
    >
      {/* Top cardstock studio stamp */}
      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-diva-navy-950/15 pb-2">
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2c4459]">
          Dazzle Divas &middot; Est. 2018
        </span>
        <span
          className={[
            'rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider',
            hasBefore
              ? 'bg-diva-navy-950 text-white'
              : 'bg-diva-pink-100 text-diva-pink-800',
          ].join(' ')}
        >
          {hasBefore ? 'Before' : 'Job Note'}
        </span>
      </div>

      {/* Main back content */}
      {hasBefore ? (
        <div className="my-2.5 flex min-h-0 flex-1 flex-col justify-between gap-2.5 [@media(max-height:500px)]:my-1.5 [@media(max-height:500px)]:gap-1.5">
          {/* Full photo stays readable (contain) over a soft blurred fill of itself, so
              portrait before shots never sit between flat letterbox bars. */}
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-[2px] border-[3px] border-white bg-[#e7ded0] shadow-sm ring-1 ring-black/10">
            <Image
              src={item.before.src}
              alt=""
              aria-hidden="true"
              fill
              loading="lazy"
              draggable={false}
              sizes={BEFORE_IMAGE_SIZES[variant] || BEFORE_IMAGE_SIZES.modal}
              className="scale-110 object-cover object-center opacity-70 blur-xl"
            />
            <Image
              src={item.before.src}
              alt={item.before.alt}
              fill
              loading="lazy"
              draggable={false}
              sizes={BEFORE_IMAGE_SIZES[variant] || BEFORE_IMAGE_SIZES.modal}
              className="object-contain object-center"
            />
          </div>

          {/* Handwritten job note fields below before snapshot */}
          <div
            style={RULED_LINES_STYLE}
            className="shrink-0 rounded-[2px] px-1.5 py-1"
          >
            <p
              className={[
                polaroidHandwriting.className,
                'pr-1.5 font-semibold leading-tight text-diva-navy-950',
                isModal
                  ? 'text-2xl sm:text-[28px] [@media(max-height:500px)]:text-lg'
                  : 'text-xl',
              ].join(' ')}
            >
              {item.caption}
            </p>
            {notes.length > 0 && (
              <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {notes.map(({ key, label, value, Icon }) => (
                  <div key={key} className="inline-flex items-center gap-1.5">
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-diva-pink-700"
                      aria-hidden="true"
                    />
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-[#2c4459]">
                      {label}:
                    </dt>
                    <dd
                      className={[
                        polaroidHandwriting.className,
                        'pr-1 text-lg font-semibold leading-tight text-diva-navy-950',
                      ].join(' ')}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      ) : (
        <div className="my-3 flex min-h-0 flex-1 flex-col justify-center">
          <div
            style={RULED_LINES_STYLE}
            className="flex flex-1 flex-col justify-center rounded-[2px] px-2.5 py-3"
          >
            <p
              className={[
                polaroidHandwriting.className,
                'pr-1.5 font-bold leading-tight text-diva-navy-950',
                isModal
                  ? 'text-3xl sm:text-[36px] [@media(max-height:500px)]:text-xl'
                  : 'text-2xl',
              ].join(' ')}
            >
              {item.caption}
            </p>

            {notes.length > 0 && (
              <dl className="mt-4 space-y-2.5 [@media(max-height:500px)]:mt-2 [@media(max-height:500px)]:space-y-1">
                {notes.map(({ key, label, value, Icon }) => (
                  <div key={key} className="flex items-baseline gap-2">
                    <Icon
                      className="h-4 w-4 shrink-0 self-center text-diva-pink-700"
                      aria-hidden="true"
                    />
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#2c4459]">
                      {label}:
                    </dt>
                    <dd
                      className={[
                        polaroidHandwriting.className,
                        isModal
                          ? 'text-2xl sm:text-[28px] [@media(max-height:500px)]:text-lg'
                          : 'text-xl',
                        'pr-1 font-semibold leading-tight text-diva-navy-950',
                      ].join(' ')}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      )}

      {/* Bottom studio footer */}
      <div className="flex shrink-0 items-center justify-between border-t border-diva-navy-950/15 pt-2 text-xs text-[#2c4459]">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Sparkles
            className="h-3.5 w-3.5 text-diva-pink-700"
            aria-hidden="true"
          />
          Volusia County, FL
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
 * Interactive 3D-flippable Polaroid card.
 * Uses a tactile 3D Y-axis flip by default and falls back to a smooth opacity
 * crossfade when `reducedMotion` is enabled.
 */
export default function Polaroid({
  item,
  isFlipped = false,
  variant = 'modal',
  reducedMotion = false,
  captionId,
  className = '',
}) {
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
    </div>
  );
}
