import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import FadeIn from "@/components/FadeIn";
import ProductCard from "@/components/ProductCard";
import ComfortFeatureSection from "@/components/ComfortFeatureSection";
import BrandStorySection from "@/components/BrandStorySection";
import ConsultationWidget from "@/components/ConsultationWidget";
import AuctionCard from "@/components/AuctionCard";
import NewsletterSection from "@/components/NewsletterSection";
import { featuredProducts } from "@/data/products";
import { nextAuction } from "@/data/auctions";

const VALUES = [
  {
    title: "Designed for Comfort",
    body: "Balanced proportions, refined materials, and a fit created for extended wear.",
  },
  {
    title: "Made for Modern Work",
    body: "A versatile watch designed to move between the office, commute, and evening.",
  },
  {
    title: "Intricate Without Excess",
    body: "Delicate detailing and contemporary form without traditional luxury markups.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* brand values */}
      <section className="bg-soft-white py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-3 md:gap-10 md:px-8">
          {VALUES.map((v, i) => (
            <FadeIn key={v.title} delay={0.12 * i} className="text-center md:text-left">
              <span className="font-serif text-sm text-khaki">{`0${i + 1}`}</span>
              <h2 className="mt-3 font-serif text-2xl font-light text-charcoal">
                {v.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{v.body}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* featured collection */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <FadeIn className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
                The Collection
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light text-charcoal md:text-5xl">
                Selected References
              </h2>
            </div>
            <Link
              href="/watches"
              className="text-[0.72rem] uppercase tracking-[0.18em] text-olive underline-offset-4 transition-colors duration-300 hover:text-brown hover:underline"
            >
              View All Watches
            </Link>
          </FadeIn>

          <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, i) => (
              <FadeIn key={product.slug} delay={0.1 * i}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <ComfortFeatureSection />
      <BrandStorySection />
      <ConsultationWidget />

      {/* live editions */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <FadeIn className="text-center">
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
              Auctions
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light text-charcoal md:text-5xl">
              Live Editions.
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-relaxed text-charcoal/70">
              Join occasional live auctions featuring limited numbers,
              prototypes, and special releases.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="mt-12">
            <AuctionCard auction={nextAuction} />
          </FadeIn>
        </div>
      </section>

      <NewsletterSection />
    </>
  );
}
