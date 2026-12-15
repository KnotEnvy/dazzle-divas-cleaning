import Image from 'next/image';
import { Info } from 'lucide-react';
import { Scene, Piece } from '../motion/Scene';
import { boost } from '../inner-local/intensity';

// Server components used inside guide sections. Keep 'use client' off.

// Article column widths (see GuideLayout): calc(100vw - 48px) below md,
// 720px at md, 672px at lg (sidebar takes the rest), 768px (max-w-3xl) at xl+.
const LANDSCAPE_SIZES =
  '(min-width: 1280px) 830px, (min-width: 1024px) 730px, (min-width: 768px) 780px, calc(108vw - 52px)';
const PORTRAIT_SIZES = '(min-width: 640px) 400px, calc(108vw - 52px)';

// The photograph settles inside its frame as it is read past. Portrait photos
// carry their caption beside them, so they never leave a lonely narrow column.
export function GuideFigure({ src, alt, caption, orientation = 'landscape' }) {
  const portrait = orientation === 'portrait';
  return (
    <Scene
      as="figure"
      mode="view"
      className="mt-12"
      stageClassName={portrait ? 'sm:grid sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] sm:items-end sm:gap-7' : ''}
    >
      <div className={`relative overflow-hidden bg-slate-100 ${portrait ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
        <Piece keys={boost([[0.1, { y: -3, s: 1.08 }], [0.9, { y: 3, s: 1.08 }]])} className="absolute inset-0">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={portrait ? PORTRAIT_SIZES : LANDSCAPE_SIZES}
            className="object-cover"
          />
        </Piece>
      </div>
      {caption && (
        <figcaption className={`mt-3 text-sm leading-relaxed text-slate-600 ${portrait ? 'sm:mt-0 sm:border-t sm:border-slate-300 sm:pt-4 sm:text-base' : ''}`}>
          {caption}
        </figcaption>
      )}
    </Scene>
  );
}

export function Callout({ title, children }) {
  return (
    <div className="mt-8 flex gap-4 bg-diva-cyan-50 p-5 md:p-7">
      <Info size={22} className="mt-0.5 flex-none text-diva-cyan-800" aria-hidden />
      <div className="text-base leading-relaxed text-slate-700 [&>*:first-child]:mt-0">
        {title && <p className="font-semibold text-slate-900">{title}</p>}
        {children}
      </div>
    </div>
  );
}

// Simple comparison table. The first cell of each row is a row header.
// Scrolls horizontally inside its own box on narrow screens so the page
// itself never scrolls sideways.
export function DataTable({ caption, columns, rows }) {
  return (
    <div
      className="mt-8 overflow-x-auto border-y border-slate-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-diva-pink-700"
      role="region"
      aria-label={caption}
      tabIndex={0}
    >
      <table className="w-full min-w-[34rem] text-left text-base">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-diva-sand-50 text-sm text-slate-700">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, j) =>
                j === 0 ? (
                  <th
                    key={j}
                    scope="row"
                    className="px-4 py-3 align-top font-semibold text-slate-900"
                  >
                    {cell}
                  </th>
                ) : (
                  <td key={j} className="px-4 py-3 align-top leading-relaxed text-slate-700">
                    {cell}
                  </td>
                )
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
