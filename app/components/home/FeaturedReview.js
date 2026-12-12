'use client';

import { useState } from 'react';

export default function FeaturedReview({ text }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="my-3 md:my-6">
      <blockquote
        id="featured-review"
        className={`pull-quote text-2xl italic leading-snug xl:text-3xl xl:leading-snug ${expanded ? '' : 'line-clamp-6 md:line-clamp-none'}`}
      >
        &ldquo;{text}&rdquo;
      </blockquote>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls="featured-review"
        className="min-h-11 text-sm font-semibold text-diva-pink-700 md:hidden"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? 'Show less' : 'Read full review'}
      </button>
    </div>
  );
}
