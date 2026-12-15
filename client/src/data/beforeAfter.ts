// Matched before/after photo pairs for the homepage slider.
// The section stays hidden until at least one pair is added here.
// Use two photos of the SAME spot, ideally from the same angle, saved in
// client/public/images/ (WebP, ~1200px wide).
export interface BeforeAfterPair {
  before: string;   // e.g. "/images/rcc_chimney_before.webp"
  after: string;    // e.g. "/images/rcc_chimney_after.webp"
  title: string;    // e.g. "Chimney rebuild — Crystal Lake"
  caption: string;  // one sentence on what was done
}

export const beforeAfterPairs: BeforeAfterPair[] = [];
