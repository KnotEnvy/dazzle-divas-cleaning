import PolaroidTable from '../gallery/PolaroidTable';

export default function GallerySection() {
  return (
    <section id="portfolio" className="scroll-mt-20 bg-diva-sand-50 py-20 md:py-28">
      <div className="container mx-auto px-6">
        <div className="mb-10 max-w-2xl md:mb-14">
          <p className="eyebrow">Recent Turnovers</p>
          <h2 id="gallery-heading" className="section-title mt-3">
            Guest-Ready Results on the Table
          </h2>
          <p className="mt-5 text-lg text-slate-600">
            Real photos from real Volusia County turnovers. Pick up a print to take a closer look, and
            flip it over to see the before.
          </p>
        </div>

        <PolaroidTable headingId="gallery-heading" />

        <div className="mt-12 text-center">
          <a href="#contact" className="quote-link">
            Get your property guest-ready
          </a>
        </div>
      </div>
    </section>
  );
}
