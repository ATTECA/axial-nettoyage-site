// CUSTOMER REVIEWS ("Ce qu'en disent nos clients", home page).
//
// Only REAL reviews go here, copied from the Google Business profile
// (fake reviews are illegal in France and penalised by Google).
//
// While the list is empty, the section only shows an invitation to leave
// a review. As soon as there's at least one review, the cards appear.

export interface Review {
  // As shown on Google, e.g. "Marie D."
  name: string;
  // Optional: company or type of client, e.g. "Syndic de copropriété"
  role?: string;
  // 1 to 5
  stars: number;
  text: string;
}

export const reviews: Review[] = [
  // Example of the format (remove the // to use it):
  // { name: "Marie D.", role: "Gestionnaire immobilier", stars: 5, text: "…" },
];

// The overall rating shown on Google (all reviews, not only the ones
// copied above). Leave null until the profile has reviews.
export const googleRating: { score: number; count: number } | null = null;

// Link that opens "Write a review" on the Google profile (Google Business
// gives it under "Ask for reviews"). If empty, the button leads to the
// contact form instead.
export const googleReviewUrl = "https://g.page/r/CUXc3YQvFT3nEBM/review";
