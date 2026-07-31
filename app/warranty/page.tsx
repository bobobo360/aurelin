import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Warranty & Returns",
  description:
    "AURELIN's 3-year international warranty, 30-day returns, and insured worldwide shipping.",
};

export default function WarrantyPage() {
  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <FadeIn>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
            Ownership
          </p>
          <h1 className="mt-4 font-serif text-5xl font-light text-charcoal md:text-6xl">
            Warranty & Returns
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-charcoal/70">
            A watch made for every day should be backed for the long run. Here
            is exactly what we promise — without small print theatrics.
          </p>
        </FadeIn>

        {/* warranty */}
        <FadeIn className="mt-16">
          <section id="warranty">
            <h2 className="font-serif text-3xl font-light text-charcoal">
              The 3-Year Warranty
            </h2>
            <div className="mt-6 space-y-5 leading-relaxed text-charcoal/70">
              <p>
                Every AURELIN is covered by a 3-year international warranty from
                the date of delivery. It covers the movement, case, crown,
                crystal seals, and any defect in materials or assembly under
                normal wear.
              </p>
              <p>
                At the two-year mark we invite every owner to a complimentary
                service check: timing verification, gasket inspection, and a
                careful clean — returned to you within ten business days,
                shipping both ways on us.
              </p>
              <p className="text-sm text-charcoal/55">
                Not covered: straps (a natural wear item), damage from impact or
                unauthorised opening, and water damage beyond the stated 50 m
                resistance. Leather straps are warranted against manufacturing
                defects for six months.
              </p>
            </div>
          </section>
        </FadeIn>

        {/* returns */}
        <FadeIn className="mt-14">
          <section id="returns" className="scroll-mt-28">
            <h2 className="font-serif text-3xl font-light text-charcoal">
              30-Day Returns
            </h2>
            <div className="mt-6 space-y-5 leading-relaxed text-charcoal/70">
              <p>
                Live with your watch for up to thirty days. If it isn&rsquo;t right,
                return it in unworn condition with its packaging and papers for
                a full refund — no restocking fee, no questions beyond the ones
                that help us improve.
              </p>
              <p>
                Start a return from your account or by writing to
                care@aurelin.example; we send a prepaid, insured label the same
                day. Refunds are issued to the original payment method within
                five business days of arrival at the atelier.
              </p>
              <p className="text-sm text-charcoal/55">
                Numbered auction pieces and engraved casebacks are final sale,
                which we state clearly before you bid or personalise.
              </p>
            </div>
          </section>
        </FadeIn>

        {/* shipping */}
        <FadeIn className="mt-14">
          <section id="shipping" className="scroll-mt-28">
            <h2 className="font-serif text-3xl font-light text-charcoal">Shipping</h2>
            <div className="mt-6 space-y-5 leading-relaxed text-charcoal/70">
              <p>
                In-stock references leave the atelier within two business days,
                by insured express courier with signature on delivery — 2–5
                business days depending on region. Tracking follows the moment
                your watch ships.
              </p>
              <p>
                Prices include taxes, and duties are prepaid for every region we
                serve: the price at checkout is the price you pay, with no
                surprises at the door.
              </p>
            </div>
          </section>
        </FadeIn>

        <FadeIn className="mt-16 rounded-md bg-sand p-8 text-center">
          <p className="font-serif text-2xl font-light text-charcoal">
            A question about your watch?
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded-sm bg-brown px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:bg-olive"
            >
              Contact Care
            </Link>
            <Link
              href="/faq"
              className="rounded-sm border border-brown/40 px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-brown transition-colors duration-500 hover:border-brown"
            >
              Read the FAQ
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
