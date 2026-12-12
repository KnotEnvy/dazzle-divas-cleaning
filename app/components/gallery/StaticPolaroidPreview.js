import Image from 'next/image';
import { ChevronLeft, ChevronRight, Layers, RotateCw } from 'lucide-react';
import { GALLERY_ITEMS } from './galleryData';
import { buildGalleryHands, getPolaroidScatter, getTabletopHeights } from './scatter';

// Mirror Polaroid.js / PolaroidTable.js layout styles so swapping to the
// interactive gallery on scroll/interaction causes zero layout shift (0 CLS).
const DARK_TABLE_SURFACE_STYLE = {
  backgroundColor: '#0f172a',
  backgroundImage: [
    'radial-gradient(ellipse 72% 62% at 28% 18%, rgba(255, 246, 232, 0.09) 0%, rgba(255, 246, 232, 0.025) 48%, transparent 72%)',
    'repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.06) 0px, rgba(255, 255, 255, 0.06) 1px, transparent 1px, transparent 11px)',
    'repeating-linear-gradient(0deg, rgba(255, 255, 255, 0.05) 0px, rgba(255, 255, 255, 0.05) 1px, transparent 1px, transparent 11px)',
  ].join(', '),
  boxShadow:
    '0 28px 64px -24px rgba(2, 6, 23, 0.5), inset 0 0 80px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
};

const TABLE_GRAIN_SVG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.45'/%3E%3C/svg%3E")`;

const PAPER_SURFACE_STYLE = {
  backgroundColor: '#fdfcf9',
  backgroundImage:
    'linear-gradient(155deg, rgba(255,255,255,0.98) 0%, rgba(253,252,249,0.96) 60%, rgba(248,245,239,0.98) 100%)',
};

const IMAGE_SIZES = {
  table: '(max-width: 1023px) 174px, (max-width: 1279px) 180px, 212px',
  tablePortrait: '(max-width: 1023px) 152px, (max-width: 1279px) 158px, 186px',
  stack: 'min(calc(100vw - 70px), 284px)',
};

function StaticPolaroidCard({ item, variant = 'table' }) {
  const portrait = item?.orientation === 'portrait';
  const hasBefore = Boolean(item.before && item.before.src);
  const { captionRotation, captionSizeDelta } = getPolaroidScatter(item.id);
  const baseSizePx = variant === 'stack' ? 21 : 19;
  const computedFontSize = `${baseSizePx + captionSizeDelta}px`;
  const aspectClass = portrait && variant === 'table' ? 'aspect-[4/5]' : 'aspect-square';
  const sizes =
    variant === 'table'
      ? portrait
        ? IMAGE_SIZES.tablePortrait
        : IMAGE_SIZES.table
      : IMAGE_SIZES.stack;

  return (
    <div
      style={PAPER_SURFACE_STYLE}
      data-polaroid-orientation={portrait ? 'portrait' : 'landscape'}
      className="relative w-full select-none overflow-hidden rounded-[3px] border border-[#eae5dc] p-2.5 pb-3 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.98),inset_0_-1px_0_rgba(100,90,76,0.12)] lg:p-3 lg:pb-3.5"
    >
      <div
        className={[
          'relative w-full overflow-hidden rounded-[2px] bg-[#e6dfd4] ring-1 ring-black/10',
          aspectClass,
        ].join(' ')}
      >
        <Image
          src={item.after.src}
          alt={item.after.alt}
          fill
          loading="lazy"
          quality={70}
          draggable={false}
          sizes={sizes}
          style={{ objectPosition: item.after.objectPosition || '50% 50%' }}
          className="object-cover"
        />
      </div>

      <div className="relative mt-2.5 flex h-[50px] items-start justify-between gap-2 px-0.5">
        <p
          data-polaroid-caption="true"
          style={{
            transform: `rotate(${captionRotation}deg)`,
            fontSize: computedFontSize,
          }}
          className="line-clamp-2 origin-left pr-1.5 font-sans font-semibold leading-[1.12] text-diva-navy-950"
        >
          {item.caption}
        </p>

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
 * Pure Server Component preview of Hand 1 (desktop/tablet) and top 3 prints (mobile).
 * Keeps Framer Motion, the 43-item dataset, and the Caveat font completely out of the
 * initial home JS/CSS bundle while preserving 100% SSR HTML and 0 CLS.
 */
export default function StaticPolaroidPreview({ headingId }) {
  const items = GALLERY_ITEMS;
  const hands = buildGalleryHands(items, 9);
  const firstHand = hands[0] || [];
  const maxHandSize = hands.reduce((max, hand) => Math.max(max, hand.length), 0);
  const tabletopHeights = getTabletopHeights(maxHandSize);
  const total = items.length;
  const [currentItem, nextItem, thirdItem] = items;

  return (
    <div
      role="region"
      aria-labelledby={headingId || undefined}
      aria-label={
        headingId ? undefined : 'Polaroid photo gallery of completed cleanings'
      }
      className="w-full"
    >
      <div data-testid="polaroid-table-background">
        {/* Mobile (<768px) static fanned stack preview */}
        <div className="md:hidden">
          <div
            className="flex flex-col items-center overflow-x-clip py-2"
            data-testid="polaroid-mobile-stack"
          >
            <div className="relative mx-auto w-full max-w-[306px] pb-7 pt-3">
              {thirdItem && (
                <div
                  aria-hidden="true"
                  style={{
                    transform: 'translate3d(-8px, 12px, 0) scale(0.95) rotate(-4deg)',
                  }}
                  className="pointer-events-none absolute inset-x-0 top-3 opacity-90 shadow-[0_10px_24px_-8px_rgba(15,23,42,0.18)]"
                >
                  <StaticPolaroidCard item={thirdItem} variant="stack" />
                </div>
              )}
              {nextItem && (
                <div
                  aria-hidden="true"
                  style={{
                    transform: 'translate3d(8px, 6px, 0) scale(0.98) rotate(4deg)',
                  }}
                  className="pointer-events-none absolute inset-x-0 top-3 opacity-95 shadow-[0_14px_30px_-10px_rgba(15,23,42,0.22)]"
                >
                  <StaticPolaroidCard item={nextItem} variant="stack" />
                </div>
              )}
              {currentItem && (
                <div className="relative z-10 w-full touch-pan-y">
                  <button
                    type="button"
                    data-gallery-action="stack-flip"
                    data-testid="polaroid-stack-card-button"
                    aria-pressed={false}
                    className="relative block w-full rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-diva-navy-950 focus-visible:ring-offset-4 focus-visible:ring-offset-diva-sand-50"
                  >
                    <div className="w-full rounded-[4px] shadow-[0_18px_38px_-12px_rgba(15,23,42,0.26),0_4px_12px_-4px_rgba(15,23,42,0.12)]">
                      <StaticPolaroidCard item={currentItem} variant="stack" />
                    </div>
                  </button>
                </div>
              )}
            </div>

            <div className="mt-1 flex w-full max-w-[306px] items-center justify-between gap-2.5">
              <button
                type="button"
                data-gallery-action="stack-prev"
                aria-label="Previous photo"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-slate-300 bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                data-gallery-action="stack-flip"
                aria-pressed={false}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-diva-pink-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-diva-pink-700"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                <span>Flip Print</span>
              </button>

              <button
                type="button"
                data-gallery-action="stack-next"
                aria-label="Next photo"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-slate-300 bg-white text-diva-navy-950 shadow-sm transition-colors hover:bg-diva-pink-50 hover:text-diva-pink-700"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-2.5 text-xs font-semibold tabular-nums text-[#2c4459]">
              <span data-testid="polaroid-stack-counter">1 / {total}</span>
            </p>
          </div>
        </div>

        {/* Tablet & Desktop (>=768px) dark navy linen tabletop preview */}
        <div
          style={DARK_TABLE_SURFACE_STYLE}
          data-testid="polaroid-table-surface"
          data-hand-index={0}
          className="relative hidden w-full overflow-hidden rounded-[28px] border border-slate-800/90 md:block"
        >
          <span
            aria-hidden="true"
            style={{ backgroundImage: TABLE_GRAIN_SVG }}
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
          />
          <div
            style={{
              '--table-h-md': `${tabletopHeights.tablet}px`,
              '--table-h-lg': `${tabletopHeights.desktop}px`,
            }}
            className="relative w-full md:h-[var(--table-h-md)] lg:h-[var(--table-h-lg)]"
          >
            <ul
              data-testid="polaroid-table-grid"
              className="relative h-full w-full list-none"
            >
              {firstHand.map(({ item, globalIndex, slotIndex, scatter }) => {
                const portrait = item?.orientation === 'portrait';
                const widthClass = portrait
                  ? 'w-[174px] lg:w-[184px] xl:w-[212px]'
                  : 'w-[196px] lg:w-[206px] xl:w-[238px]';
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
                    data-polaroid-item={item.id}
                    data-polaroid-slot={slotIndex}
                    data-z-layer={scatter.desktop.zIndex}
                    className={[
                      'absolute left-[var(--p-left-md)] top-[var(--p-top-md)] z-[var(--p-z-md)] hover:z-[45] focus-within:z-[48] lg:left-[var(--p-left-lg)] lg:top-[var(--p-top-lg)] lg:z-[var(--p-z-lg)]',
                      widthClass,
                    ].join(' ')}
                  >
                    <button
                      type="button"
                      draggable={false}
                      aria-haspopup="dialog"
                      data-polaroid-id={item.id}
                      data-gallery-open={globalIndex}
                      data-rotation={scatter.rotation}
                      className="group relative block w-full cursor-pointer rounded-[4px] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/90 focus-visible:ring-offset-4 focus-visible:ring-offset-slate-900"
                    >
                      <div
                        style={{ transform: `rotate(${scatter.rotation}deg)` }}
                        className="w-full rounded-[3px] shadow-[0_6px_14px_rgba(0,0,0,0.34),0_18px_36px_-8px_rgba(0,0,0,0.52)]"
                      >
                        <StaticPolaroidCard item={item} variant="table" />
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Desktop & tablet hand controls */}
        {hands.length > 1 && (
          <div className="mt-5 hidden flex-wrap items-center justify-between gap-4 px-1 md:flex">
            <p
              data-testid="polaroid-hand-status"
              className="text-sm font-medium tabular-nums text-slate-700"
            >
              <span className="font-semibold text-slate-900">
                Hand 1 of {hands.length}
              </span>
              <span aria-hidden="true" className="mx-2 text-slate-400">
                &middot;
              </span>
              <span>
                {firstHand.length} of {items.length} turnovers on the table
              </span>
            </p>

            <button
              type="button"
              data-gallery-action="deal"
              data-testid="polaroid-deal-button"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 focus-visible:ring-offset-diva-sand-50"
            >
              <Layers className="h-4 w-4 text-diva-pink-400" aria-hidden="true" />
              <span>Deal another hand</span>
            </button>
          </div>
        )}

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
      </div>
    </div>
  );
}
