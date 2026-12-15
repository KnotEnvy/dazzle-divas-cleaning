'use client';

import { Printer } from 'lucide-react';

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex min-h-11 items-center gap-2 font-semibold text-slate-900 hover:text-diva-pink-700 print:hidden"
    >
      <Printer size={17} aria-hidden />
      Print or save as PDF
    </button>
  );
}
