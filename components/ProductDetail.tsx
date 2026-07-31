"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Pause, Play, Video } from "lucide-react";
import WatchIllustration, { type WatchView } from "@/components/WatchIllustration";
import SceneBlock from "@/components/SceneBlock";
import VideoConsultationModal from "@/components/VideoConsultationModal";
import { formatPrice, type Product } from "@/data/products";
import { useCart } from "@/lib/cart-context";

const GALLERY_TABS: { key: WatchView | "film"; label: string }[] = [
  { key: "front", label: "Dial" },
  { key: "angle", label: "On Angle" },
  { key: "back", label: "Caseback" },
  { key: "macro", label: "Crown" },
  { key: "strap", label: "Strap" },
  { key: "film", label: "Film" },
];

export default function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [dialIdx, setDialIdx] = useState(0);
  const [strapIdx, setStrapIdx] = useState(0);
  const [size, setSize] = useState(product.caseSize);
  const [view, setView] = useState<WatchView | "film">("front");
  const [playing, setPlaying] = useState(false);
  const [added, setAdded] = useState(false);
  const [callOpen, setCallOpen] = useState(false);

  const dial = product.dialOptions[dialIdx];
  const strap = product.strapOptions[strapIdx];

  const handleAdd = () => {
    addItem({ slug: product.slug, dial: dial.name, strap: strap.name, size });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <>
      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 md:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* ------------------------------------------------ gallery */}
        <div>
          <div className="relative overflow-hidden rounded-md bg-sand">
            <AnimatePresence mode="wait">
              {view === "film" ? (
                <motion.div
                  key="film"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative aspect-[5/6]"
                >
                  <SceneBlock variant="olive" />
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    animate={playing ? { rotate: [0, 3, 0, -3, 0] } : { rotate: 0 }}
                    transition={
                      playing
                        ? { duration: 9, repeat: Infinity, ease: "easeInOut" }
                        : { duration: 0.6 }
                    }
                  >
                    <div className="w-[52%] max-w-[300px]">
                      <WatchIllustration
                        dial={dial.hex}
                        strap={strap.hex}
                        view="angle"
                        className="h-auto w-full drop-shadow-2xl"
                      />
                    </div>
                  </motion.div>
                  <button
                    type="button"
                    onClick={() => setPlaying((v) => !v)}
                    aria-label={playing ? "Pause film" : "Play film"}
                    className="absolute bottom-5 left-5 flex items-center gap-2.5 rounded-full bg-soft-white/90 px-5 py-2.5 text-[0.66rem] uppercase tracking-[0.16em] text-charcoal backdrop-blur-sm transition-colors duration-300 hover:bg-soft-white"
                  >
                    {playing ? (
                      <Pause size={12} strokeWidth={1.5} />
                    ) : (
                      <Play size={12} strokeWidth={1.5} />
                    )}
                    {playing ? "Pause" : "Play the film"}
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={view}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  className="aspect-[5/6]"
                >
                  <WatchIllustration
                    dial={dial.hex}
                    strap={strap.hex}
                    view={view}
                    className="h-full w-full"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* thumbnails */}
          <div className="mt-4 grid grid-cols-6 gap-2">
            {GALLERY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setView(tab.key)}
                className={`overflow-hidden rounded-sm border transition-all duration-300 ${
                  view === tab.key
                    ? "border-brown"
                    : "border-transparent opacity-65 hover:opacity-100"
                }`}
              >
                {tab.key === "film" ? (
                  <div className="relative flex aspect-[5/6] items-center justify-center bg-olive">
                    <Play size={14} strokeWidth={1.5} className="text-ivory" />
                  </div>
                ) : (
                  <div className="aspect-[5/6] bg-sand">
                    <WatchIllustration
                      dial={dial.hex}
                      strap={strap.hex}
                      view={tab.key}
                      className="h-full w-full"
                    />
                  </div>
                )}
                <span className="sr-only">{tab.label}</span>
              </button>
            ))}
          </div>
          <p className="mt-2 text-center text-[0.64rem] uppercase tracking-[0.18em] text-charcoal/45">
            {GALLERY_TABS.find((t) => t.key === view)?.label}
          </p>
        </div>

        {/* ------------------------------------------------ configurator */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-[0.66rem] uppercase tracking-[0.22em] text-olive">
            {product.collection} Collection
          </p>
          <h1 className="mt-3 font-serif text-4xl font-light text-charcoal md:text-5xl">
            {product.name}
          </h1>
          <div className="mt-3 flex items-center gap-4">
            <p className="text-lg text-charcoal/85">{formatPrice(product.price)}</p>
            <span
              className={`rounded-full px-3 py-1 text-[0.6rem] uppercase tracking-[0.16em] ${
                product.availability === "Limited"
                  ? "bg-brown text-ivory"
                  : "bg-sand text-olive"
              }`}
            >
              {product.availability}
            </span>
          </div>
          <p className="mt-5 leading-relaxed text-charcoal/70">{product.description}</p>

          {/* dial */}
          <div className="mt-8">
            <p className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
              Dial — <span className="text-charcoal">{dial.name}</span>
            </p>
            <div className="mt-3 flex gap-2.5">
              {product.dialOptions.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  aria-label={`${d.name} dial`}
                  onClick={() => setDialIdx(i)}
                  className={`h-9 w-9 rounded-full border-2 transition-all duration-300 ${
                    i === dialIdx
                      ? "scale-110 border-brown"
                      : "border-khaki-light hover:border-khaki"
                  }`}
                  style={{ backgroundColor: d.hex }}
                />
              ))}
            </div>
          </div>

          {/* strap */}
          <div className="mt-6">
            <p className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
              Strap — <span className="text-charcoal">{strap.name}</span>
              <span className="text-charcoal/45"> · {strap.material}</span>
            </p>
            <div className="mt-3 flex gap-2.5">
              {product.strapOptions.map((s, i) => (
                <button
                  key={s.name}
                  type="button"
                  aria-label={`${s.name} strap`}
                  onClick={() => setStrapIdx(i)}
                  className={`h-9 w-9 rounded-full border-2 transition-all duration-300 ${
                    i === strapIdx
                      ? "scale-110 border-brown"
                      : "border-khaki-light hover:border-khaki"
                  }`}
                  style={{ backgroundColor: s.hex }}
                />
              ))}
            </div>
          </div>

          {/* size */}
          <div className="mt-6">
            <p className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
              Case Size
            </p>
            <div className="mt-3 flex gap-2.5">
              {product.sizeOptions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`rounded-sm border px-5 py-2.5 text-sm transition-all duration-300 ${
                    size === s
                      ? "border-brown bg-brown text-ivory"
                      : "border-khaki-light text-charcoal/70 hover:border-khaki"
                  }`}
                >
                  {s} mm
                </button>
              ))}
            </div>
          </div>

          {/* actions */}
          <div className="mt-9 space-y-3">
            <button
              type="button"
              onClick={handleAdd}
              className="flex w-full items-center justify-center gap-2 rounded-sm bg-brown py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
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
              href="/checkout"
              onClick={handleAdd}
              className="block w-full rounded-sm border border-brown py-4 text-center text-[0.72rem] uppercase tracking-[0.2em] text-brown transition-colors duration-500 hover:bg-brown/5"
            >
              Buy Now
            </Link>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCallOpen(true)}
                className="flex items-center justify-center gap-2 rounded-sm border border-olive/40 py-3.5 text-[0.66rem] uppercase tracking-[0.14em] text-olive transition-colors duration-300 hover:border-olive"
              >
                <Video size={13} strokeWidth={1.5} />
                See It Live
              </button>
              <Link
                href={`/consultation?watch=${product.slug}`}
                className="flex items-center justify-center rounded-sm border border-olive/40 py-3.5 text-center text-[0.66rem] uppercase tracking-[0.14em] text-olive transition-colors duration-300 hover:border-olive"
              >
                Schedule Video Consultation
              </Link>
            </div>
          </div>

          {/* wear note */}
          <div className="mt-8 rounded-md bg-sand/70 p-5">
            <p className="font-serif text-lg text-charcoal">Not sure how it wears?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">
              An advisor will show this exact reference on the wrist, from every
              angle, before you decide.
            </p>
            <button
              type="button"
              onClick={() => setCallOpen(true)}
              className="mt-4 rounded-sm bg-olive px-6 py-3 text-[0.66rem] uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-brown"
            >
              See This Watch Live
            </button>
          </div>
        </div>
      </div>

      <VideoConsultationModal
        open={callOpen}
        onClose={() => setCallOpen(false)}
        initialProductSlug={product.slug}
      />

      {/* mobile sticky purchase bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-khaki-light/60 bg-soft-white/95 px-5 py-3 backdrop-blur-md lg:hidden">
        <div className="min-w-0">
          <p className="truncate font-serif text-sm text-charcoal">{product.name}</p>
          <p className="text-xs text-charcoal/60">{formatPrice(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="shrink-0 rounded-sm bg-brown px-6 py-3 text-[0.66rem] uppercase tracking-[0.16em] text-ivory"
        >
          {added ? "Added" : "Add to Bag"}
        </button>
      </div>
    </>
  );
}
