import Link from "next/link";
import AuctionCountdown from "@/components/AuctionCountdown";
import WatchIllustration from "@/components/WatchIllustration";
import { getProduct } from "@/data/products";
import type { UpcomingAuction } from "@/data/auctions";

interface AuctionCardProps {
  auction: UpcomingAuction;
  showCountdown?: boolean;
}

export default function AuctionCard({ auction, showCountdown = true }: AuctionCardProps) {
  const product = getProduct(auction.lot.productSlug);

  return (
    <div className="overflow-hidden rounded-md bg-charcoal text-ivory">
      <div className="grid md:grid-cols-[0.85fr_1.15fr]">
        <div className="relative bg-brown/40 p-6">
          {product && (
            <WatchIllustration
              dial={product.dialOptions[0].hex}
              strap={product.strapOptions[0].hex}
              view="angle"
              className="mx-auto h-auto w-full max-w-[240px]"
            />
          )}
          <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-charcoal/70 px-3 py-1.5 text-[0.6rem] uppercase tracking-[0.18em] text-ivory/85">
            <span className="h-1.5 w-1.5 rounded-full bg-khaki animate-live-glow" />
            Upcoming
          </span>
        </div>

        <div className="flex flex-col justify-between p-7 md:p-9">
          <div>
            <p className="text-[0.66rem] uppercase tracking-[0.22em] text-khaki">
              {auction.title}
            </p>
            <h3 className="mt-3 font-serif text-2xl font-light md:text-3xl">
              {auction.lot.title}
            </h3>
            <p className="mt-2 text-sm text-ivory/60">
              {auction.dateLabel} · Edition {auction.lot.editionNumber} · Estimate{" "}
              {auction.lot.estimate}
            </p>
          </div>

          {showCountdown && (
            <div className="mt-8">
              <p className="text-[0.62rem] uppercase tracking-[0.2em] text-ivory/45">
                Bidding opens in
              </p>
              <AuctionCountdown target={auction.startsAt} tone="light" className="mt-3" />
            </div>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/auctions#register"
              className="rounded-sm bg-khaki px-7 py-3.5 text-center text-[0.7rem] uppercase tracking-[0.18em] text-brown transition-colors duration-500 hover:bg-khaki-light"
            >
              Register to Bid
            </Link>
            <Link
              href="/auctions"
              className="rounded-sm border border-ivory/30 px-7 py-3.5 text-center text-[0.7rem] uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:border-ivory/60"
            >
              View Upcoming Auctions
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
