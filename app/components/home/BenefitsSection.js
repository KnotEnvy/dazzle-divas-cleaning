import { REVIEW_GUARANTEE } from './guarantee';

export const getBenefits = (lastYear) => [
  {
    figure: "98%",
    title: "Vacation rental specialists",
    description: "Unlike general cleaners, we understand guest expectations, hospitality standards, and what creates 5-star reviews.",
    stat: "98% guest satisfaction vs 78% industry average"
  },
  {
    figure: "2–4 hr",
    title: "Fastest turnovers",
    description: "2–4 hour guaranteed turnovers vs 4–8 hours from competitors. Your property is ready when guests arrive.",
    stat: "50% faster than traditional services"
  },
  {
    figure: "0",
    title: "Review protection guarantee",
    description: REVIEW_GUARANTEE,
    stat: `Zero negative cleanliness reviews in ${lastYear}`
  },
  {
    figure: "24/7",
    title: "Emergency service",
    description: "Last-minute booking? Checkout disaster? We're the only service with true emergency availability.",
    stat: "2-hour emergency response time"
  },
  {
    figure: "~20%",
    title: "Higher property value",
    description: "Clean, well-maintained properties book for 15–20% higher rates and get more bookings.",
    stat: "~20% average revenue increase reported by hosts"
  },
  {
    figure: "500+",
    title: "Hospitality-trained team",
    description: "Our team is trained in hospitality standards, not just house cleaning. We think like hotel housekeepers.",
    stat: "500+ hours of specialized training"
  }
];
