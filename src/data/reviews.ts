export interface ReviewItem {
  author: string;
  initial: string;
  country: string;
  duration: string;
  quote: string;
  rating: number;
}

export const reviewMeta = {
  score: "5.0",
  count: "15 reviews",
  platformLabel: "Fiverr · Verified Clients",
  platformUrl: "https://www.fiverr.com",
};

export const reviewsRowA: ReviewItem[] = [
  {
    author: "marcus_v",
    initial: "M",
    country: "United States",
    duration: "Delivered in 6 days",
    quote:
      "Turned our rough Notion spec into a blazing-fast Next.js product. Communication was sharp and every micro-interaction landed cleanly.",
    rating: 5,
  },
  {
    author: "elena_k",
    initial: "E",
    country: "Germany",
    duration: "Delivered in 9 days",
    quote:
      "Rare mix of product taste and backend discipline. Built our searchable directory ahead of schedule and hit 99 on Lighthouse.",
    rating: 5,
  },
  {
    author: "daniel_oh",
    initial: "D",
    country: "United Kingdom",
    duration: "Delivered in 5 days",
    quote:
      "Best developer we have worked with. Caught edge cases in our booking flow before we even noticed them.",
    rating: 5,
  },
  {
    author: "priya_s",
    initial: "P",
    country: "Canada",
    duration: "Delivered in 11 days",
    quote:
      "Our React Native MVP felt like a flagship app right out of the gate. Smooth animations and zero crashes on release.",
    rating: 5,
  },
];

export const reviewsRowB: ReviewItem[] = [
  {
    author: "lucas_m",
    initial: "L",
    country: "Netherlands",
    duration: "Delivered in 7 days",
    quote:
      "Clean TypeScript codebase our internal team could extend immediately. No bloat, no hacks—just thoughtful engineering.",
    rating: 5,
  },
  {
    author: "sophia_r",
    initial: "S",
    country: "Australia",
    duration: "Delivered in 4 days",
    quote:
      "Redesigned our SaaS onboarding and cut drop-off significantly. Worth every dollar and then some.",
    rating: 5,
  },
  {
    author: "arjun_n",
    initial: "A",
    country: "Singapore",
    duration: "Delivered in 8 days",
    quote:
      "Fast turnaround, crystal-clear daily updates, and an eye for typography that makes the UI feel truly bespoke.",
    rating: 5,
  },
  {
    author: "claire_b",
    initial: "C",
    country: "France",
    duration: "Delivered in 6 days",
    quote:
      "Took our AI workflow from a clunky prototype to a polished product clients loved demoing.",
    rating: 5,
  },
];
