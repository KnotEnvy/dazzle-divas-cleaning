'use client';

import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import dynamic from 'next/dynamic';

const CompetitiveServices = dynamic(() => import('../CompetitiveServices'), {
  loading: () => (
    <p role="status" className="grid h-full place-items-center bg-white font-semibold">
      Loading service comparison…
    </p>
  ),
});

export default function CompareServices({ lastYear }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="inline-flex min-h-11 items-center gap-2 font-semibold text-diva-pink-700 underline-offset-4 hover:underline"
        onClick={() => {
          setOpen(true);
          dialog.current.showModal();
        }}
      >
        Compare us vs. other cleaners <ArrowRight size={18} aria-hidden />
      </button>
      <dialog
        ref={dialog}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-transparent p-0"
        aria-label="Competitive services details"
        onClose={() => setOpen(false)}
      >
        {open && <CompetitiveServices lastYear={lastYear} onClose={() => dialog.current.close()} />}
      </dialog>
    </>
  );
}
