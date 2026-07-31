export interface Faq {
  question: string;
  answer: string;
}

export interface FaqSection {
  title: string;
  faqs: Faq[];
}

export const faqSections: FaqSection[] = [
  {
    title: "The Watches",
    faqs: [
      {
        question: "Are AURELIN watches mechanical?",
        answer:
          "Yes. Every reference in the collection is powered by an automatic mechanical movement with a 42-hour power reserve. The watch winds itself as you wear it; if it rests for more than two days, a few turns of the crown restart it.",
      },
      {
        question: "How accurate are the movements?",
        answer:
          "Each movement is regulated in four positions before casing and timed again before shipping. You can expect confident daily accuracy for a mechanical watch, and every piece includes its individual timing card.",
      },
      {
        question: "Can I swim with my watch?",
        answer:
          "All references are water resistant to 50 meters, which covers rain, hand-washing, and brief swims. We recommend removing leather straps before sustained water exposure; steel mesh and canvas handle it comfortably.",
      },
      {
        question: "What makes the straps sweat-resistant?",
        answer:
          "Our leather straps are lined with a micro-perforated, moisture-resistant backing that keeps the hide away from direct skin contact, allowing air through and preventing the stiffness that ordinary leather develops over a working summer.",
      },
    ],
  },
  {
    title: "Fit & Sizing",
    faqs: [
      {
        question: "Which case size should I choose?",
        answer:
          "As a starting point: 34 mm suits wrists under 16 cm, 36–38 mm suits most wrists, and 40 mm suits wrists over 18 cm or a preference for presence. The surest way to decide is a live video consultation, where an advisor shows each size on the wrist from every angle.",
      },
      {
        question: "Can I change the strap myself?",
        answer:
          "Yes. Every strap ships with quick-release spring bars — no tools required. Additional straps are available in leather, canvas, suede, and steel mesh.",
      },
      {
        question: "My wrist is between sizes. What do you recommend?",
        answer:
          "Book a fit consultation. Our advisors keep every reference on hand and will show you both candidates on a wrist close to your measurement before you decide.",
      },
    ],
  },
  {
    title: "Ordering & Delivery",
    faqs: [
      {
        question: "How long does delivery take?",
        answer:
          "In-stock references ship within two business days, with insured express delivery of 2–5 business days depending on region. Limited editions may note a longer dispatch window on the product page.",
      },
      {
        question: "Is shipping insured?",
        answer:
          "Every shipment is fully insured door to door and requires a signature on delivery. You will receive tracking as soon as your watch leaves the atelier.",
      },
      {
        question: "Do prices include duties and taxes?",
        answer:
          "For the regions we ship to, prices are shown with taxes included and duties prepaid — the price at checkout is the price you pay.",
      },
    ],
  },
  {
    title: "Live Consultations & Auctions",
    faqs: [
      {
        question: "What happens in a live video consultation?",
        answer:
          "You are connected to a watch advisor with the actual watches in front of them. They will show any reference on camera — dial, caseback, strap, and on the wrist — answer questions, and help you compare models. There is no obligation to purchase.",
      },
      {
        question: "Do I need my camera on?",
        answer:
          "No. You can join with audio only, or with your camera on if you would like the advisor to help judge proportions against your wrist. Both options are offered when you join.",
      },
      {
        question: "How do live auctions work?",
        answer:
          "Occasional live auctions feature numbered pieces, prototypes, and special releases. Register before the auction, then bid live during the broadcast. If a bid arrives in the final 60 seconds, the clock extends automatically so every bidder can respond.",
      },
    ],
  },
];
