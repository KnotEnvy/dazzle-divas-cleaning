/** Eyebrow, heading and lead for an inner page section. Type never animates here. */
export default function SectionIntro({ id, eyebrow, title, lead, dark = false, className = 'mb-12 md:mb-16 max-w-3xl' }) {
  return (
    <div className={className}>
      {eyebrow && <p className={`eyebrow ${dark ? 'text-diva-pink-300' : ''}`}>{eyebrow}</p>}
      <h2 id={id} className={`section-title mt-3 ${dark ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
      {lead && (
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? 'text-white/80' : 'text-slate-600'}`}>{lead}</p>
      )}
    </div>
  );
}
