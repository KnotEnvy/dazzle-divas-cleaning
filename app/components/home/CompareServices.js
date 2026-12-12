'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';

const CompetitiveServices = dynamic(() => import('../CompetitiveServices'));

export default function CompareServices() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="mt-2 min-h-11 text-sm font-semibold text-diva-pink-700 hover:underline"
        onClick={() => {
          setOpen(true);
          dialog.current.showModal();
        }}
      >
        Compare Services
      </button>
      <dialog ref={dialog} aria-label="Competitive services details" onClose={() => setOpen(false)}>
        {open && <CompetitiveServices onClose={() => dialog.current.close()} />}
      </dialog>
    </>
  );
}
