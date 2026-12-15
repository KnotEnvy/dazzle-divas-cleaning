import { StaggerGroup, StaggerItem } from '../../../components/motion/Reveal';
import SectionIntro from '../../../components/inner/SectionIntro';
import RoomPhoto from './RoomPhoto';

/** Who books this service, as a ruled list beside one tall photo. */
export default function WhoItsFor({ title, lead, items, photo, tone = 'white' }) {
  return (
    <section className={`overflow-hidden py-20 md:py-28 ${tone === 'sand' ? 'bg-diva-sand-100' : 'bg-white'}`}>
      <div className="container mx-auto px-6 lg:grid lg:grid-cols-12 lg:items-center lg:gap-20">
        <RoomPhoto
          {...photo}
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="-ml-6 mb-16 aspect-[4/3] lg:col-span-5 lg:mb-0 lg:ml-0 lg:aspect-[4/5]"
        />
        <div className="lg:col-span-7">
          <SectionIntro eyebrow="Who it&apos;s for" title={title} lead={lead} className="mb-8 md:mb-10" />
          <StaggerGroup className="border-b border-slate-900/20">
            {items.map((item) => (
              <StaggerItem key={item.title} className="border-t border-slate-900/20 py-6 sm:grid sm:grid-cols-[12rem_1fr] sm:gap-8">
                <h3 className="font-display text-2xl leading-tight text-slate-900">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-700 sm:mt-0.5">{item.description}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
