import { ArrowRight, Phone } from 'lucide-react';

export default function MobileActions() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-white/10 bg-diva-navy-950/95 backdrop-blur-md">
      <div className="flex items-stretch gap-2 px-3 py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
        <a
          href="tel:+13863015775"
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-white/10 px-4 font-semibold text-white active:bg-white/20"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call now
        </a>
        <a
          href="#contact"
          className="flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-diva-pink-700 px-4 font-semibold text-white"
        >
          Free quote
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
