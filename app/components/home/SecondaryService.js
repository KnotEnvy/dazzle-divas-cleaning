'use client';

import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function SecondaryService({ title, price, badge, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <article className="md:px-6 xl:px-10">
      <button
        type="button"
        className="flex min-h-16 w-full items-center justify-between gap-3 py-3 text-left md:hidden"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
      >
        <span className="font-semibold">{title}</span>
        <span className="ml-auto shrink-0 text-sm text-slate-600">{price}</span>
        <ChevronDown className={`size-4 shrink-0 ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      <div id={id} className={open ? 'pb-3 md:pb-0' : 'hidden md:block'}>
        <p className="eyebrow">{badge}</p>
        <h3 className="mt-3 hidden text-xl font-semibold tracking-tight md:block">{title}</h3>
        <p className="mt-1 hidden text-sm text-slate-600 md:block">{price}</p>
        {children}
      </div>
    </article>
  );
}
