"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";
import WatchIllustration from "@/components/WatchIllustration";
import { formatPrice, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";

interface QuickViewModalProps {
  product: Product;
  open: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, open, onClose }: QuickViewModalProps) {
  const { addItem } = useCart();
  const [dialIdx, setDialIdx] = useState(0);
  const [strapIdx, setStrapIdx] = useState(0);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const dial = product.dialOptions[dialIdx];
  const strap = product.strapOptions[strapIdx];

  const handleAdd = () => {
    addItem({
      slug: product.slug,
      dial: dial.name,
      strap: strap.name,
      size: product.caseSize,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-charcoal/45 backdrop-blur-sm md:items-center md:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-t-md bg-soft-white md:grid-cols-2 md:rounded-md"
          >
            <div className="relative bg-sand">
              <WatchIllustration
                dial={dial.hex}
                strap={strap.hex}
                view="front"
                className="mx-auto h-auto w-full max-w-xs md:max-w-none"
              />
            </div>

            <div className="relative flex flex-col p-6 md:p-8">
              <button
                type="button"
                aria-label="Close quick view"
                onClick={onClose}
                className="absolute right-4 top-4 p-2 text-charcoal/50 transition-colors duration-300 hover:text-charcoal"
              >
                <X size={18} strokeWidth={1.5} />
              </button>

              <p className="text-[0.66rem] uppercase tracking-[0.2em] text-olive">
                {product.collection} Collection
              </p>
              <h2 className="mt-2 font-serif text-2xl text-charcoal">{product.name}</h2>
              <p className="mt-1 text-charcoal/75">{formatPrice(product.price)}</p>
              <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
                {product.tagline}
              </p>

              <div className="mt-6">
                <p className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                  Dial — {dial.name}
                </p>
                <div className="mt-2 flex gap-2">
                  {product.dialOptions.map((d, i) => (
                    <button
                      key={d.name}
                      type="button"
                      aria-label={`${d.name} dial`}
                      onClick={() => setDialIdx(i)}
                      className={`h-7 w-7 rounded-full border-2 transition-all duration-300 ${
                        i === dialIdx ? "border-brown scale-110" : "border-khaki-light"
                      }`}
                      style={{ backgroundColor: d.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                  Strap — {strap.name}
                </p>
                <div className="mt-2 flex gap-2">
                  {product.strapOptions.map((s, i) => (
                    <button
                      key={s.name}
                      type="button"
                      aria-label={`${s.name} strap`}
                      onClick={() => setStrapIdx(i)}
                      className={`h-7 w-7 rounded-full border-2 transition-all duration-300 ${
                        i === strapIdx ? "border-brown scale-110" : "border-khaki-light"
                      }`}
                      style={{ backgroundColor: s.hex }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-8">
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-brown py-3.5 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
                >
                  {added ? (
                    <>
                      <Check size={14} strokeWidth={2} /> Added to Bag
                    </>
                  ) : (
                    "Add to Bag"
                  )}
                </button>
                <Link
                  href={`/watches/${product.slug}`}
                  onClick={onClose}
                  className="mt-3 block text-center text-[0.7rem] uppercase tracking-[0.18em] text-olive underline-offset-4 transition-colors duration-300 hover:text-brown hover:underline"
                >
                  View Full Details
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
