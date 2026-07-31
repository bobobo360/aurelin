import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import AuctionCard from "@/components/AuctionCard";
import RegisterToBidForm from "@/components/RegisterToBidForm";
import WatchIllustration from "@/components/WatchIllustration";
import {
  auctionRules,
  nextAuction,
  pastAuctions,
  upcomingAuctions,
} from "@/data/auctions";
import { getProduct } from "@/data/products";

export const metadata: Metadata = {
  title: "Live Auctions",
  description:
    "Occasional live auctions featuring limited numbers, prototypes, and special releases from AURELIN.",
};

export default function AuctionsPage() {
  const lotProduct = getProduct(nextAuction.lot.productSlug);

  return (
    <div className="bg-soft-white pb-24 pt-16 md:pt-20">
      {/* header */}
      <header className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <FadeIn>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
            Live Editions
          </p>
          <h1 className="mt-4 font-serif text-5xl font-light text-charcoal md:text-6xl">
            Auctions
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-charcoal/70">
            A few times each year we offer pieces that will never reach the main
            collection — numbered editions, prototypes, and one-off
            configurations — live, with the designer in the room.
          </p>
        </FadeIn>
      </header>

      {/* next auction */}
      <section className="mx-auto max-w-6xl px-5 md:px-8">
        <FadeIn>
          <AuctionCard auction={nextAuction} />
        </FadeIn>
        <FadeIn delay={0.1} className="mt-4 text-center">
          <Link
            href="/auctions/live"
            className="inline-block text-[0.72rem] uppercase tracking-[0.18em] text-olive underline-offset-4 transition-colors duration-300 hover:text-brown hover:underline"
          >
            Preview the live bidding room →
          </Link>
        </FadeIn>
      </section>

      {/* lot preview */}
      <section className="mx-auto mt-24 max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
              The Lot
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light text-charcoal">
              {nextAuction.lot.title}
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-charcoal/70">
              {nextAuction.description}
            </p>
            <dl className="mt-8 max-w-md divide-y divide-khaki-light/50 border-y border-khaki-light/50">
              {[
                ["Edition", nextAuction.lot.editionNumber],
                ["Starting bid", `$${nextAuction.lot.startingBid.toLocaleString("en-US")}`],
                ["Estimate", nextAuction.lot.estimate],
                ["Bidding", `${nextAuction.dateLabel}, live`],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-6 py-3.5">
                  <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-charcoal/55">
                    {label}
                  </dt>
                  <dd className="text-sm text-charcoal">{value}</dd>
                </div>
              ))}
            </dl>
          </FadeIn>
          <FadeIn delay={0.15}>
            {lotProduct && (
              <div className="mx-auto max-w-sm rounded-md bg-sand p-8">
                <WatchIllustration
                  dial={lotProduct.dialOptions[0].hex}
                  strap={lotProduct.strapOptions[0].hex}
                  view="front"
                  className="h-auto w-full"
                />
              </div>
            )}
          </FadeIn>
        </div>
      </section>

      {/* register */}
      <section id="register" className="mt-24 bg-sand py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
              Take Part
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light text-charcoal">
              How Bidding Works
            </h2>
            <div className="mt-8 space-y-6">
              {auctionRules.map((rule, i) => (
                <FadeIn key={rule.title} delay={0.06 * i}>
                  <h3 className="text-[0.74rem] uppercase tracking-[0.16em] text-brown">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-charcoal/65">
                    {rule.body}
                  </p>
                </FadeIn>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:self-start lg:sticky lg:top-28">
            <RegisterToBidForm />
          </FadeIn>
        </div>
      </section>

      {/* upcoming */}
      <section className="mx-auto mt-24 max-w-6xl px-5 md:px-8">
        <FadeIn>
          <h2 className="font-serif text-3xl font-light text-charcoal">
            Upcoming Auctions
          </h2>
        </FadeIn>
        <div className="mt-8 space-y-4">
          {upcomingAuctions.map((a, i) => (
            <FadeIn key={a.id} delay={0.08 * i}>
              <div className="flex flex-wrap items-baseline justify-between gap-4 rounded-md border border-khaki-light/60 bg-ivory px-6 py-5">
                <div>
                  <p className="text-[0.66rem] uppercase tracking-[0.2em] text-olive">
                    {a.title}
                  </p>
                  <p className="mt-1 font-serif text-xl text-charcoal">{a.lot.title}</p>
                </div>
                <p className="text-sm text-charcoal/60">{a.dateLabel}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* past results */}
      <section className="mx-auto mt-20 max-w-6xl px-5 md:px-8">
        <FadeIn>
          <h2 className="font-serif text-3xl font-light text-charcoal">Past Results</h2>
        </FadeIn>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {pastAuctions.map((a, i) => (
            <FadeIn key={a.id} delay={0.08 * i}>
              <div className="rounded-md bg-charcoal p-7 text-ivory">
                <p className="text-[0.66rem] uppercase tracking-[0.2em] text-khaki">
                  {a.title} · {a.dateLabel}
                </p>
                <p className="mt-2 font-serif text-2xl font-light">{a.lotTitle}</p>
                <p className="mt-1 text-sm text-ivory/55">{a.editionNumber}</p>
                <div className="mt-6 flex items-baseline justify-between border-t border-ivory/10 pt-4">
                  <span className="text-[0.64rem] uppercase tracking-[0.16em] text-ivory/45">
                    Hammer price · {a.bids} bids
                  </span>
                  <span className="font-serif text-2xl text-khaki-light">
                    ${a.hammerPrice.toLocaleString("en-US")}
                  </span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
