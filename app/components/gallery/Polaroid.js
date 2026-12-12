'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Clock, MapPin, RotateCw, Sparkles, Home } from 'lucide-react';
import { polaroidHandwriting } from './fonts';

const IMAGE_SIZES = {
  table: '(max-width: 767px) 85vw, (max-width: 1023px) 32vw, 24vw',
  stack: '(max-width: 767px) 86vw, 360px',
  modal: '(max-width: 639px) 88vw, 440px',
};

const BEFORE_IMAGE_SIZES = {
  stack: '(max-width: 767px) 78vw, 320px',
  modal: '(max-width: 639px) 82vw, 390px',
};

const PAPER_SURFACE_STYLE = {
  backgroundColor: '#fdfcf9',
  backgroundImage:
    'linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(250,246,238,0.85) 55%, rgba(243,237,226,0.9) 100%)',
};

const BACK_CARDSTOCK_STYLE = {
  backgroundColor: '#f8f3ea',
  backgroundImage:
    'radial-gradient(circle at 18% 12%, rgba(255,255,255,0.75) 0%, transparent 55%), linear-gradient(165deg, #fbf8f2 0%, #f3ebde 100%)',
};

const RULED_LINES_STYLE = {
  backgroundImage:
    'repeating-linear-gradient(to bottom, transparent 0px, transparent 27px, rgba(8, 47, 73, 0.09) 27px, rgba(8, 47, 73, 0.09) 28px)',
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
 */
export function PolaroidFront({
  item,
  variant = 'table',
  showFlipCue = false,
  className = '',
}) {
  const isModal = variant === 'modal';
  const isTable = variant === 'table';
  const hasBefore = Boolean(item.before && item.before.src);

  return (
    <div
      style={PAPER_SURFACE_STYLE}
      className={[
        'relative w-full select-none rounded-[4px] border border-[#e5dccd] text-left',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.95),inset_0_-1px_0_rgba(120,103,84,0.12)]',
        isModal ? 'p-3.5 pb-5 sm:p-4 sm:pb-6' : 'p-2.5 pb-4 sm:p-3 sm:pb-5',
        className,
      ].join(' ')}
    >
      {/* Subtle photographic paper corner sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[4px] bg-[radial-gradient(circle_at_15%_10%,rgba(255,255,255,0.45),transparent_50%)]"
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

        {/* Subtle photographic gloss along top-left edge */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.14)_0%,transparent_38%,rgba(8,47,73,0.06)_100%)]"
        />

        {/* Real before/after highlight badge */}
        {hasBefore && (
          <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-diva-pink-600 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white shadow-md">
            <RotateCw className="h-3 w-3" aria-hidden="true" />
            Before &amp; After
          </span>
        )}

        {/* Crisp "After" corner pill in enlarged/stack inspect mode when pair exists */}
        {!isTable && hasBefore && (
          <span className="absolute bottom-2.5 left-2.5 rounded-full bg-diva-navy-950/85 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-[2px]">
            After
          </span>
        )}
      </div>

      {/* Handwritten caption chin */}
      <div
        className={[
          'relative flex items-end justify-between gap-2',
          isModal ? 'mt-3.5 min-h-[44px] px-1 sm:mt-4' : 'mt-2.5 min-h-[36px] px-0.5 sm:mt-3',
        ].join(' ')}
      >
        <div className="min-w-0">
          <p
            className={[
              polaroidHandwriting.className,
              'pr-1.5 font-semibold leading-tight text-diva-navy-950',
              isModal ? 'text-2xl sm:text-[28px]' : 'text-xl sm:text-[22px]',
            ].join(' ')}
          >
            {item.caption}
          </p>
          {item.note?.room && !isTable && (
            <p className="mt-0.5 text-xs font-medium tracking-wide text-diva-navy-950/60">
              {item.note.room}
              {item.note.city ? ` · ${item.note.city}` : ''}
            </p>
          )}
        </div>

        {showFlipCue && (
          <span
            aria-hidden="true"
            className="inline-flex shrink-0 items-center gap-1 rounded-full bg-diva-pink-50 px-2.5 py-1 text-[11px] font-semibold text-diva-pink-700 ring-1 ring-diva-pink-200/80"
          >
            <RotateCw className="h-3 w-3" />
            {hasBefore ? 'See before' : 'Note'}
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Back face of a Polaroid print ("before" photo when available + handwritten job note).
 */
export function PolaroidBack({ item, variant = 'modal', className = '' }) {
  const isModal = variant === 'modal';
  const hasBefore = Boolean(item.before && item.before.src);
  const notes = getPopulatedNotes(item.note);

  return (
    <div
      style={BACK_CARDSTOCK_STYLE}
      className={[
        'relative flex h-full w-full select-none flex-col justify-between overflow-hidden rounded-[4px] border border-[#dfd4c3] text-left',
        'shadow-[inset_0_1px_0_rgba(255,255,255,0.85),inset_0_-1px_0_rgba(120,103,84,0.14)]',
        isModal ? 'p-4 sm:p-5' : 'p-3.5',
        className,
      ].join(' ')}
    >
      {/* Top vintage Polaroid cardstock header */}
      <div className="flex items-center justify-between gap-2 border-b border-diva-navy-950/10 pb-2">
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-diva-navy-950/55">
          Dazzle Divas · Est. 2018
        </span>
        <span
          className={[
            'rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider',
            hasBefore
              ? 'bg-diva-pink-100 text-diva-pink-800'
              : 'bg-diva-pink-100 text-diva-pink-800',
          ].join(' ')}
        >
          {hasBefore ? 'Before & Note' : 'Job Note'}
        </span>
      </div>

      {/* Main back content: either real "Before" photo + compact note, or full handwritten postcard note */}
      {hasBefore ? (
        <div className="my-2.5 flex min-h-0 flex-1 flex-col justify-between gap-2.5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border-[3px] border-white bg-[#e4dacb] shadow-sm ring-1 ring-black/10">
            <Image
              src={item.before.src}
              alt={item.before.alt}
              fill
              loading="lazy"
              draggable={false}
              sizes={BEFORE_IMAGE_SIZES[variant] || BEFORE_IMAGE_SIZES.modal}
              className="object-cover object-center"
            />
            <span className="absolute bottom-2 left-2 rounded-full bg-diva-navy-950/85 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
              Before
            </span>
          </div>

          {/* Handwritten job notes underneath the Before snapshot */}
          <div
            style={RULED_LINES_STYLE}
            className="rounded-[2px] px-1.5 py-1"
          >
            <p
              className={[
                polaroidHandwriting.className,
                'font-semibold leading-snug text-diva-navy-950',
                isModal ? 'text-2xl' : 'text-xl',
              ].join(' ')}
            >
              {item.caption}
            </p>
            {notes.length > 0 && (
              <dl className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                {notes.map(({ key, label, value, Icon }) => (
                  <div key={key} className="inline-flex items-center gap-1.5">
                    <dt className="sr-only">{label}</dt>
                    <Icon
                      className="h-3.5 w-3.5 shrink-0 text-diva-pink-600"
                      aria-hidden="true"
                    />
                    <dd
                      className={[
                        polaroidHandwriting.className,
                        'text-lg font-medium leading-tight text-diva-navy-950/90',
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
        <div className="my-3 flex flex-1 flex-col justify-between">
          <div
            style={RULED_LINES_STYLE}
            className="flex flex-1 flex-col justify-center rounded-[2px] px-2 py-2"
          >
            <p
              className={[
                polaroidHandwriting.className,
                'font-bold leading-tight text-diva-navy-950',
                isModal ? 'text-3xl sm:text-[34px]' : 'text-2xl',
              ].join(' ')}
            >
              {item.caption}
            </p>

            {notes.length > 0 && (
              <dl className="mt-3 space-y-2">
                {notes.map(({ key, label, value, Icon }) => (
                  <div key={key} className="flex items-center gap-2">
                    <Icon
                      className="h-4 w-4 shrink-0 text-diva-pink-600"
                      aria-hidden="true"
                    />
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-diva-navy-950/55">
                      {label}:
                    </dt>
                    <dd
                      className={[
                        polaroidHandwriting.className,
                        isModal ? 'text-2xl' : 'text-xl',
                        'font-semibold leading-none text-diva-navy-950',
                      ].join(' ')}
                    >
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <p className="mt-4 text-xs leading-relaxed text-diva-navy-950/75 sm:text-sm">
              {item.after.alt.endsWith('.')
                ? item.after.alt
                : `${item.after.alt}.`}
            </p>
          </div>
        </div>
      )}

      {/* Bottom embossed inspection signature */}
      <div className="flex items-center justify-between border-t border-diva-navy-950/10 pt-2 text-[11px] text-diva-navy-950/60">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <Sparkles className="h-3.5 w-3.5 text-diva-pink-600" aria-hidden="true" />
          Volusia County, FL
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-diva-pink-700">
          <RotateCw className="h-3 w-3" aria-hidden="true" />
          Flip to front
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
  showFlipCue = true,
  className = '',
}) {
  if (reducedMotion) {
    return (
      <div className={['relative w-full', className].join(' ')}>
        {/* Keep front in normal document flow so height never shifts on crossfade */}
        <motion.div
          animate={{ opacity: isFlipped ? 0 : 1 }}
          transition={{ duration: 0.16, ease: 'easeOut' }}
          aria-hidden={isFlipped}
          className={isFlipped ? 'pointer-events-none' : ''}
        >
          <PolaroidFront
            item={item}
            variant={variant}
            showFlipCue={showFlipCue}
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
            showFlipCue={showFlipCue}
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
