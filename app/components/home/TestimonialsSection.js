import Image from 'next/image';
import { ArrowRight, ChevronDown, Quote, Star } from 'lucide-react';

// Google reviews first (verbatim from the live Google Business Profile, owner
// approved; Sue Ann's is trimmed with ellipses). They have no `image`, so the
// card renders the reviewer's initial instead of a photo, plus a "Google
// review" badge linking to /reviews. Keep app/layout.js `review` in sync.
// Darnell leads because a property manager is the primary buyer; the two
// visible beside him are also real Google reviews (an owner and a host client).
const testimonials = [
  {
    name: "Darnell Hatcher",
    role: "Property Manager, SkyRun Daytona",
    source: "google",
    rating: 5,
    text: "Dazzle Divas is absolutely everything you need and want with a cleaning company. They have addressed biohazard situations beyond normal cleaning to prepping areas for photo shoots. From new construction to ultra luxury they have come through for me as a property manager. I highly recommend them and they are local boots on the ground and you actually talk to the owners! I couldn't recommend a better cleaning company.",
    property: "Managed portfolio"
  },
  {
    name: "Sue Ann Eidson",
    role: "Repeat guest, New Smyrna Beach",
    source: "google",
    rating: 5,
    text: "I have used the Dazzle Divas Cleaning service over the past three years while renting beach houses in New Smyrna Beach, Florida. I liked the fact that they were very professional and trustworthy. … I also appreciated the extra help that they always gave me—helping me fix drapes/shades, cleaning the grill, and making beds! … They are wonderful people and will leave your rental in immaculate condition!",
    property: "3BR/3BA beach home"
  },
  {
    name: "Delaney W",
    role: "Condo owner",
    source: "google",
    rating: 5,
    text: "Our experience with Dazzle Divas has been absolutely spectacular. The first time we used them was because our prior house cleaners canceled on us last minute. They stepped in and did a wonderful job and has ever since. We love Dazzle Divas for our condo in New Smyrna and would highly recommend them!",
    property: "New Smyrna Beach"
  },
  {
    name: "KBS",
    role: "Google review",
    source: "google",
    rating: 5,
    text: "We have had great experience with Dazzle Divas. Jay and Vikki are prompt, professional and pay special attention to detail. They go above and beyond and are open to whatever your needs might be. We appreciate their flexibility and thoroughness. We highly recommend them.",
    property: "Volusia County"
  },
  {
    name: "Jeff Thompson",
    role: "Google review",
    source: "google",
    rating: 5,
    text: "They do a wonderful job. They focus on detail And really go above and beyond I would recommend them everyone",
    property: "Volusia County"
  },
  {
    name: "Sarah Mitchell",
    role: "Airbnb Superhost",
    image: "/images/client3.jpg",
    rating: 5,
    text: "Dazzle Divas transformed my Ormond Beach rental! My guest reviews improved dramatically, and I'm booking 20% higher rates. They understand vacation rentals like no other service.",
    property: "4BR Oceanfront Villa"
  },
  {
    name: "Mike Rodriguez",
    role: "Property Manager",
    image: "/images/client4.jpg",
    rating: 5,
    text: "Managing 12 vacation rentals, I need reliability. Dazzle Divas delivers consistent, guest-ready properties every time. Their emergency service saved me during a hurricane cleanup.",
    property: "12-Unit Portfolio"
  },
  {
    name: "Jennifer Chen",
    role: "VRBO Host",
    image: "/images/client1.jpg",
    rating: 5,
    text: "The attention to detail is incredible. Guests specifically mention how pristine and welcoming the space feels. My 5-star reviews increased 40% since switching to Dazzle Divas.",
    property: "Luxury Condo, New Smyrna"
  },
];

function Review({ review, featured = false }) {
  const { name, role, property, text, rating, image, source } = review;
  return (
    <figure className={featured
      ? 'flex flex-col justify-center rounded-3xl bg-white p-6 sm:p-10 xl:p-12'
      : 'flex flex-col justify-center py-7'}>
      <div className="flex items-center gap-3">
        {featured && <Quote size={38} className="mr-auto fill-diva-pink-100 text-diva-pink-700" aria-hidden />}
        <span className="flex gap-1 text-diva-gold-500">
          <span className="sr-only">{rating} out of 5 stars</span>
          {Array.from({ length: rating }, (_, index) => (
            <Star key={index} size={16} fill="currentColor" aria-hidden />
          ))}
        </span>
        {source === 'google' && (
          <a href="/reviews" className="inline-flex min-h-11 items-center text-sm font-semibold text-diva-pink-700 hover:underline">
            Google review
          </a>
        )}
      </div>
      <blockquote className={featured
        ? 'my-6 text-xl font-medium leading-relaxed tracking-tight xl:text-2xl xl:leading-relaxed'
        : 'my-4 text-lg leading-relaxed'}>
        &ldquo;{text}&rdquo;
      </blockquote>
      <figcaption className="flex items-center gap-4">
        {image ? (
          <Image src={image} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-slate-900 text-xl font-bold text-white">
            {name[0]}
          </span>
        )}
        <div>
          <p className="font-bold">{name}</p>
          <p className="text-sm text-slate-700">{role}</p>
          <p className="text-sm text-slate-600">{property}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function TestimonialsSection() {
  const [darnell, sueAnn, delaney, kbs, jeff, sarah, mike, jennifer] = testimonials;

  return (
    <section id="testimonials" className="bg-diva-sand-100 py-20 md:py-28">
      <div className="container mx-auto px-6">
        <h2 className="section-title max-w-3xl">What Vacation Rental Owners Say About Us</h2>
        <p className="mb-10 mt-5 text-lead text-slate-600">
          Real reviews from property managers, hosts, and guests across Volusia County.
        </p>
        <a href="/reviews" className="-mt-6 mb-10 inline-flex min-h-11 items-center gap-2 font-semibold text-slate-900 hover:underline">
          <span className="flex gap-0.5 text-diva-gold-500" aria-hidden>
            {Array.from({ length: 5 }, (_, index) => <Star key={index} size={16} fill="currentColor" />)}
          </span>
          5.0 on Google
        </a>
        <div className="grid gap-x-12 lg:grid-cols-[1.2fr_1fr] xl:gap-x-20">
          <Review review={darnell} featured />
          <div className="grid divide-y divide-diva-sand-200">
            <Review review={delaney} />
            <Review review={kbs} />
          </div>
        </div>
        <details className="group mt-6 border-y border-diva-sand-200">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-3 font-semibold text-diva-pink-700 [&::-webkit-details-marker]:hidden">
            More reviews from guests and property managers
            <ChevronDown aria-hidden className="shrink-0 group-open:rotate-180" />
          </summary>
          <div className="grid gap-x-10 lg:grid-cols-3">
            {[sueAnn, jeff, sarah, mike, jennifer].map((review) => <Review key={review.name} review={review} />)}
          </div>
        </details>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="mb-4 text-slate-700">Ready to join the hosts we clean for across Volusia County?</p>
            <a href="#contact" className="quote-link">Get Started Today</a>
          </div>
          {/* Plain anchors avoid prefetching the cross-origin Google redirects. */}
          <div className="flex flex-wrap gap-x-8 font-semibold text-diva-pink-700">
            <a href="/reviews" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              <Star size={16} className="fill-current text-diva-gold-500" aria-hidden />
              Read all our Google reviews
            </a>
            <a href="/review" className="inline-flex min-h-11 items-center gap-2 hover:underline">
              Leave us a review <ArrowRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
