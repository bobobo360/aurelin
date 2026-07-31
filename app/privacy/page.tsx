import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How AURELIN handles your information.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">Legal</p>
        <h1 className="mt-4 font-serif text-5xl font-light text-charcoal">Privacy</h1>
        <div className="mt-8 space-y-5 leading-relaxed text-charcoal/70">
          <p>
            We collect only what serving you requires: your contact details for
            orders and consultations, your preferences if you choose to share
            them, and the pages you visit on this site so we can improve it.
          </p>
          <p>
            We do not sell your information, we do not share it with advertisers,
            and we email you only if you have asked us to. Every message we send
            includes a working unsubscribe link.
          </p>
          <p>
            Video consultations are never recorded without your explicit consent,
            asked at the start of each call.
          </p>
          <p>
            To see, correct, or delete the information we hold about you, write
            to care@aurelin.example and we will act within thirty days.
          </p>
          <p className="text-sm text-charcoal/50">
            This is a sample brand site; this page illustrates the policy&rsquo;s tone
            and structure rather than binding legal text.
          </p>
        </div>
      </div>
    </div>
  );
}
