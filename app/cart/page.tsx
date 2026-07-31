"use client";

import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import WatchIllustration from "@/components/WatchIllustration";
import { formatPrice } from "@/data/products";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { lines, count, subtotal, updateQuantity, removeItem } = useCart();

  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h1 className="font-serif text-4xl font-light text-charcoal md:text-5xl">
          Your Bag
        </h1>
        <p className="mt-2 text-sm text-charcoal/55">
          {count === 0
            ? "Nothing here yet."
            : `${count} ${count === 1 ? "item" : "items"}`}
        </p>

        {lines.length === 0 ? (
          <div className="mt-16 max-w-md">
            <p className="font-serif text-2xl font-light text-charcoal">
              An empty bag is a quiet invitation.
            </p>
            <p className="mt-3 leading-relaxed text-charcoal/65">
              Explore the collection, or let an advisor show you a few
              references on a live call.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/watches"
                className="rounded-sm bg-brown px-7 py-3.5 text-center text-[0.7rem] uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:bg-olive"
              >
                Explore Watches
              </Link>
              <Link
                href="/consultation"
                className="rounded-sm border border-brown/40 px-7 py-3.5 text-center text-[0.7rem] uppercase tracking-[0.18em] text-brown transition-colors duration-500 hover:border-brown"
              >
                Speak With an Advisor
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
            {/* lines */}
            <div className="divide-y divide-khaki-light/50">
              {lines.map((line) => {
                const dial = line.product.dialOptions.find((d) => d.name === line.dial);
                const strap = line.product.strapOptions.find((s) => s.name === line.strap);
                return (
                  <div key={line.id} className="flex gap-5 py-6">
                    <Link
                      href={`/watches/${line.slug}`}
                      className="w-24 shrink-0 rounded-sm bg-sand md:w-28"
                    >
                      <WatchIllustration
                        dial={dial?.hex ?? line.product.dialOptions[0].hex}
                        strap={strap?.hex ?? line.product.strapOptions[0].hex}
                        view="front"
                        className="h-auto w-full"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Link href={`/watches/${line.slug}`}>
                            <h2 className="font-serif text-xl text-charcoal transition-colors duration-300 hover:text-olive">
                              {line.product.name}
                            </h2>
                          </Link>
                          <p className="mt-1 text-xs uppercase tracking-[0.12em] text-charcoal/50">
                            {line.dial} dial · {line.strap} · {line.size} mm
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Remove ${line.product.name}`}
                          onClick={() => removeItem(line.id)}
                          className="p-1 text-charcoal/40 transition-colors duration-300 hover:text-charcoal"
                        >
                          <X size={16} strokeWidth={1.5} />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between pt-4">
                        <div className="flex items-center gap-3 rounded-sm border border-khaki-light px-2 py-1.5">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQuantity(line.id, line.quantity - 1)}
                            className="p-1 text-charcoal/60 transition-colors duration-200 hover:text-charcoal"
                          >
                            <Minus size={13} strokeWidth={1.5} />
                          </button>
                          <span className="w-5 text-center text-sm tabular-nums">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQuantity(line.id, line.quantity + 1)}
                            className="p-1 text-charcoal/60 transition-colors duration-200 hover:text-charcoal"
                          >
                            <Plus size={13} strokeWidth={1.5} />
                          </button>
                        </div>
                        <p className="text-sm text-charcoal">
                          {formatPrice(line.product.price * line.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* summary */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-md bg-sand p-7 md:p-8">
                <h2 className="font-serif text-2xl font-light text-charcoal">Summary</h2>
                <dl className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-charcoal/60">Subtotal</dt>
                    <dd className="text-charcoal">{formatPrice(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-charcoal/60">Insured express shipping</dt>
                    <dd className="text-charcoal">Complimentary</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-charcoal/60">Duties & taxes</dt>
                    <dd className="text-charcoal">Included</dd>
                  </div>
                </dl>
                <div className="mt-6 flex justify-between border-t border-khaki/50 pt-5">
                  <span className="text-[0.72rem] uppercase tracking-[0.18em] text-charcoal/60">
                    Total
                  </span>
                  <span className="font-serif text-2xl text-charcoal">
                    {formatPrice(subtotal)}
                  </span>
                </div>
                <Link
                  href="/checkout"
                  className="mt-7 block rounded-sm bg-brown py-4 text-center text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
                >
                  Proceed to Checkout
                </Link>
                <p className="mt-4 text-center text-xs text-charcoal/50">
                  30-day returns · 3-year warranty · Signature on delivery
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
