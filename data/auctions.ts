export interface AuctionLot {
  productSlug: string;
  title: string;
  editionNumber: string;
  startingBid: number;
  estimate: string;
}

export interface UpcomingAuction {
  id: string;
  title: string;
  dateLabel: string;
  /** ISO datetime the countdown targets */
  startsAt: string;
  lot: AuctionLot;
  description: string;
}

export interface PastAuction {
  id: string;
  title: string;
  dateLabel: string;
  lotTitle: string;
  editionNumber: string;
  hammerPrice: number;
  bids: number;
}

export const nextAuction: UpcomingAuction = {
  id: "auction-03",
  title: "Live Auction No. 03",
  dateLabel: "Saturday, 7:00 PM",
  startsAt: "2026-08-08T19:00:00",
  lot: {
    productSlug: "no-01-limited-edition",
    title: "Limited Edition No. 001",
    editionNumber: "001 / 100",
    startingBid: 1450,
    estimate: "$1,800 – $2,400",
  },
  description:
    "The first numbered piece of our first limited edition, offered live with the designer present. The winning bidder receives piece No. 001, the edition folio, and the original dial drawing.",
};

export const upcomingAuctions: UpcomingAuction[] = [
  nextAuction,
  {
    id: "auction-04",
    title: "Live Auction No. 04",
    dateLabel: "September — date to be announced",
    startsAt: "2026-09-12T19:00:00",
    lot: {
      productSlug: "atelier-40",
      title: "Atelier 40 Prototype, Slate Dial",
      editionNumber: "Prototype P-2",
      startingBid: 900,
      estimate: "$1,400 – $1,900",
    },
    description:
      "A pre-production Atelier prototype with a slate dial that never entered the line. Sold with its development notes.",
  },
];

export const pastAuctions: PastAuction[] = [
  {
    id: "auction-02",
    title: "Live Auction No. 02",
    dateLabel: "June 2026",
    lotTitle: "Meridian 38 Prototype, Salmon Dial",
    editionNumber: "Prototype P-1",
    hammerPrice: 2150,
    bids: 34,
  },
  {
    id: "auction-01",
    title: "Live Auction No. 01",
    dateLabel: "April 2026",
    lotTitle: "Founder's Forma 39, Engraved",
    editionNumber: "Piece Unique",
    hammerPrice: 1875,
    bids: 27,
  },
];

export const auctionRules: { title: string; body: string }[] = [
  {
    title: "Registration",
    body: "Bidding requires a registered account with a verified payment method. Registration closes one hour before the auction begins.",
  },
  {
    title: "Bidding increments",
    body: "Bids advance in fixed increments of $50. The next minimum bid is always shown beside the current price.",
  },
  {
    title: "Automatic extension",
    body: "If a bid is placed within the final 60 seconds, the auction will automatically extend, so every bidder has a fair chance to respond.",
  },
  {
    title: "Auto bidding",
    body: "You may set a private maximum. We bid on your behalf in minimum increments up to that amount, and never beyond it.",
  },
  {
    title: "Settlement",
    body: "The winning bid is charged to the registered payment method within 24 hours. Every auction piece ships insured, with the same 3-year warranty as the main collection.",
  },
];

/** Simulated bidders for the live auction room */
export const simulatedBidders = [
  "V. Laurent",
  "M. Okada",
  "S. Whitfield",
  "A. Meyer",
  "J. Ferreira",
  "C. Lindqvist",
];

/** Ambient comments streamed into the live room chat */
export const simulatedComments: { author: string; text: string }[] = [
  { author: "M. Okada", text: "The gilt minute track looks even warmer on camera." },
  { author: "S. Whitfield", text: "Watching from London — good evening, everyone." },
  { author: "AURELIN Host", text: "We will show the engraved caseback in a moment." },
  { author: "A. Meyer", text: "Is the edition folio included with this lot?" },
  { author: "AURELIN Host", text: "Yes — folio, timing card, and the original dial drawing." },
  { author: "C. Lindqvist", text: "That olive lacquer has real depth under the lights." },
  { author: "J. Ferreira", text: "First live auction here. The pace is very civilised." },
  { author: "AURELIN Host", text: "A reminder: bids in the final minute extend the clock." },
];
