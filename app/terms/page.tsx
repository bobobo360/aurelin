import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of sale and service for AURELIN.",
};

export default function TermsPage() {
  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">Legal</p>
        <h1 className="mt-4 font-serif text-5xl font-light text-charcoal">Terms</h1>
        <div className="mt-8 space-y-5 leading-relaxed text-charcoal/70">
          <p>
            Orders are confirmed by email and charged at dispatch. Prices
            include applicable taxes; duties are prepaid for supported regions.
          </p>
          <p>
            Auction bids are binding offers. The automatic extension rule,
            increments, and settlement terms are stated on the auction page
            before registration and apply to every lot.
          </p>
          <p>
            The 3-year warranty and 30-day return policy are described in full
            under Warranty & Returns and form part of these terms.
          </p>
          <p>
            All designs, imagery, and text on this site belong to AURELIN and
            may not be reproduced commercially without permission.
          </p>
          <p className="text-sm text-charcoal/50">
            This is a sample brand site; this page illustrates structure and
            tone rather than binding legal text.
          </p>
        </div>
      </div>
    </div>
  );
}
