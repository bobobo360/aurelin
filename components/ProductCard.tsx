"use client";

import Link from "next/link";
import { useState } from "react";
import WatchIllustration from "@/components/WatchIllustration";
import QuickViewModal from "@/components/QuickViewModal";
import { formatPrice, type Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const [quickView, setQuickView] = useState(false);
  const dial = product.dialOptions[0];
  const strap = product.strapOptions[0];

  return (
    <div className="group">
      <div className="relative overflow-hidden rounded-sm bg-sand">
        <Link
          href={`/watches/${product.slug}`}
          aria-label={product.name}
          className="block"
        >
          {/* front view — fades out on hover */}
          <div className="transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-0">
            <WatchIllustration
              dial={dial.hex}
              strap={strap.hex}
              view="front"
              className="h-auto w-full"
            />
          </div>
          {/* angle view — fades in on hover */}
          <div className="absolute inset-0 opacity-0 transition-all duration-700 ease-out group-hover:opacity-100">
            <WatchIllustration
              dial={dial.hex}
              strap={strap.hex}
              view="angle"
              className="h-auto w-full"
            />
          </div>
        </Link>

        {/* availability badge */}
        <span
          className={`pointer-events-none absolute left-4 top-4 rounded-full px-3 py-1 text-[0.62rem] uppercase tracking-[0.16em] ${
            product.availability === "Limited"
              ? "bg-brown text-ivory"
              : "bg-soft-white/85 text-olive"
          }`}
        >
          {product.availability}
        </span>

        {/* quick view */}
        <button
          type="button"
          onClick={() => setQuickView(true)}
          className="absolute inset-x-4 bottom-4 translate-y-2 rounded-sm bg-soft-white/92 py-3 text-[0.68rem] uppercase tracking-[0.18em] text-charcoal opacity-0 backdrop-blur-sm transition-all duration-500 ease-out hover:bg-soft-white group-hover:translate-y-0 group-hover:opacity-100"
        >
          Quick View
        </button>
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-3">
        <div>
          <Link href={`/watches/${product.slug}`}>
            <h3 className="font-serif text-lg text-charcoal transition-colors duration-300 hover:text-olive">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-[0.72rem] uppercase tracking-[0.14em] text-charcoal/50">
            {dial.name} Dial · {product.caseSize} mm
          </p>
        </div>
        <p className="text-sm text-charcoal/80">{formatPrice(product.price)}</p>
      </div>
      <Link
        href={`/watches/${product.slug}`}
        className="mt-2 inline-block text-[0.7rem] uppercase tracking-[0.18em] text-olive underline-offset-4 transition-colors duration-300 hover:text-brown hover:underline"
      >
        View Watch
      </Link>

      <QuickViewModal
        product={product}
        open={quickView}
        onClose={() => setQuickView(false)}
      />
    </div>
  );
}
