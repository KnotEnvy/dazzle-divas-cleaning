'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Star } from 'lucide-react';

// Google reviews first (verbatim from the live Google Business Profile, owner
// approved; Sue Ann's is trimmed with ellipses). They have no `image`, so the
// card renders the reviewer's initial instead of a photo, plus a "Google
// review" badge linking to /reviews. Keep app/layout.js `review` in sync.
// Darnell leads because a property manager is the primary buyer.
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

export default function ReviewCarousel() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const currentTestimonial = testimonials[activeTestimonial];

  return (
    <div className="mx-auto max-w-3xl" aria-live="polite">
      <div className="text-center mb-8">
        {currentTestimonial.source === 'google' ? (
          // Google badge replaces the large star row for Google
          // reviews. Plain <a>, not next/link: /reviews is a
          // redirect route handler. The delegated listener in
          // Analytics.js tracks the click; no onClick here.
          <a
            href="/reviews"
            className="mb-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-colors duration-300 hover:border-pink-300 hover:text-pink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <span className="flex" aria-hidden="true">
              {[1,2,3,4,5].map((i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${i <= currentTestimonial.rating ? 'text-yellow-500 fill-current' : 'text-slate-300'}`}
                />
              ))}
            </span>
            <span className="sr-only">{`${currentTestimonial.rating} out of 5 stars, `}</span>
            Google review
          </a>
        ) : (
          <div className="flex justify-center mb-4">
            {[1,2,3,4,5].map((i) => (
              <Star key={i} className="w-6 h-6 text-yellow-500 fill-current" />
            ))}
          </div>
        )}
        <blockquote
          className={`${currentTestimonial.text.length > 220 ? 'text-lg md:text-xl' : 'text-xl md:text-2xl'} text-slate-700 leading-relaxed mb-6`}
        >
          &ldquo;{currentTestimonial.text}&rdquo;
        </blockquote>
      </div>

      <div className="flex items-center justify-center space-x-4">
        {currentTestimonial.image ? (
          <Image
            src={currentTestimonial.image}
            alt={currentTestimonial.name}
            width={64}
            height={64}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex w-16 h-16 shrink-0 items-center justify-center rounded-full bg-diva-navy-950 text-2xl font-bold text-white"
          >
            {currentTestimonial.name.charAt(0)}
          </div>
        )}
        <div className="text-center">
          <h3 className="font-bold text-slate-900">{currentTestimonial.name}</h3>
          <p className="text-slate-600">{currentTestimonial.role}</p>
          <p className="text-sm text-pink-700 font-medium">{currentTestimonial.property}</p>
        </div>
      </div>
      {/* Navigation dots */}
      <div className="flex justify-center mt-8">
        {testimonials.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActiveTestimonial(index)}
            aria-label={`Show the review from ${item.name}`}
            aria-current={index === activeTestimonial}
            className="group flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            <span
              className={`block h-3 rounded-full transition-all duration-300 ${
                index === activeTestimonial
                  ? 'w-8 bg-pink-500'
                  : 'w-3 bg-slate-300 group-hover:bg-slate-400'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
