"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import FadeIn from "@/components/FadeIn";
import { products, type Product } from "@/data/products";

type SortKey = "featured" | "price-asc" | "price-desc" | "size-asc";

interface Filters {
  sizes: number[];
  dials: string[];
  straps: string[];
  price: string[];
  availability: string[];
  collections: string[];
}

const EMPTY_FILTERS: Filters = {
  sizes: [],
  dials: [],
  straps: [],
  price: [],
  availability: [],
  collections: [],
};

const PRICE_BANDS = [
  { label: "Under $900", test: (p: number) => p < 900 },
  { label: "$900 – $1,100", test: (p: number) => p >= 900 && p <= 1100 },
  { label: "Over $1,100", test: (p: number) => p > 1100 },
];

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "Featured" },
  { key: "price-asc", label: "Price, low to high" },
  { key: "price-desc", label: "Price, high to low" },
  { key: "size-asc", label: "Case size" },
];

const allSizes = [...new Set(products.map((p) => p.caseSize))].sort((a, b) => a - b);
const allDials = [...new Set(products.flatMap((p) => p.dialOptions.map((d) => d.name)))];
const allStraps = [...new Set(products.flatMap((p) => p.strapOptions.map((s) => s.material)))];
const allCollections = [...new Set(products.map((p) => p.collection))];
const allAvailability = ["Available Now", "Limited"];

function matches(product: Product, f: Filters, query: string): boolean {
  if (query) {
    const haystack = `${product.name} ${product.collection} ${product.description}`.toLowerCase();
    if (!haystack.includes(query.toLowerCase())) return false;
  }
  if (f.sizes.length && !f.sizes.includes(product.caseSize)) return false;
  if (f.dials.length && !product.dialOptions.some((d) => f.dials.includes(d.name)))
    return false;
  if (f.straps.length && !product.strapOptions.some((s) => f.straps.includes(s.material)))
    return false;
  if (
    f.price.length &&
    !PRICE_BANDS.some((b) => f.price.includes(b.label) && b.test(product.price))
  )
    return false;
  if (f.availability.length && !f.availability.includes(product.availability))
    return false;
  if (f.collections.length && !f.collections.includes(product.collection)) return false;
  return true;
}

function FilterGroup({
  title,
  options,
  selected,
  onToggle,
}: {
  title: string;
  options: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="border-b border-khaki-light/50 py-5 first:pt-0">
      <p className="text-[0.66rem] uppercase tracking-[0.2em] text-charcoal/60">{title}</p>
      <div className="mt-3 space-y-2.5">
        {options.map((opt) => {
          const checked = selected.includes(opt);
          return (
            <label
              key={opt}
              className="flex cursor-pointer items-center gap-3 text-sm text-charcoal/75 transition-colors duration-200 hover:text-charcoal"
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-[3px] border transition-colors duration-300 ${
                  checked ? "border-brown bg-brown" : "border-khaki"
                }`}
              >
                {checked && <span className="h-1.5 w-1.5 rounded-[1px] bg-ivory" />}
              </span>
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(opt)}
                className="sr-only"
              />
              {opt}
            </label>
          );
        })}
      </div>
    </div>
  );
}

export default function WatchesBrowser() {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<Filters>(EMPTY_FILTERS);

  // Read ?q= after mount so the grid stays statically prerenderable.
  useEffect(() => {
    const readQuery = () =>
      setQuery(new URLSearchParams(window.location.search).get("q") ?? "");
    const onSearch = (e: Event) => setQuery((e as CustomEvent<string>).detail ?? "");
    readQuery();
    window.addEventListener("popstate", readQuery);
    window.addEventListener("aurelin:search", onSearch);
    return () => {
      window.removeEventListener("popstate", readQuery);
      window.removeEventListener("aurelin:search", onSearch);
    };
  }, []);
  const [sort, setSort] = useState<SortKey>("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);

  const toggle = (key: keyof Filters, value: string | number) => {
    setFilters((prev) => {
      const list = prev[key] as (string | number)[];
      const next = list.includes(value)
        ? list.filter((v) => v !== value)
        : [...list, value];
      return { ...prev, [key]: next } as Filters;
    });
  };

  const activeCount = Object.values(filters).reduce((n, list) => n + list.length, 0);

  const visible = useMemo(() => {
    const filtered = products.filter((p) => matches(p, filters, query));
    const sorted = [...filtered];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    else if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    else if (sort === "size-asc") sorted.sort((a, b) => a.caseSize - b.caseSize);
    else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    return sorted;
  }, [filters, sort, query]);

  const filterPanel = (
    <>
      <FilterGroup
        title="Case Size"
        options={allSizes.map((s) => `${s} mm`)}
        selected={filters.sizes.map((s) => `${s} mm`)}
        onToggle={(v) => toggle("sizes", parseInt(v, 10))}
      />
      <FilterGroup
        title="Dial Color"
        options={allDials}
        selected={filters.dials}
        onToggle={(v) => toggle("dials", v)}
      />
      <FilterGroup
        title="Strap Material"
        options={allStraps}
        selected={filters.straps}
        onToggle={(v) => toggle("straps", v)}
      />
      <FilterGroup
        title="Price"
        options={PRICE_BANDS.map((b) => b.label)}
        selected={filters.price}
        onToggle={(v) => toggle("price", v)}
      />
      <FilterGroup
        title="Availability"
        options={allAvailability}
        selected={filters.availability}
        onToggle={(v) => toggle("availability", v)}
      />
      <FilterGroup
        title="Collection"
        options={allCollections}
        selected={filters.collections}
        onToggle={(v) => toggle("collections", v)}
      />
      {activeCount > 0 && (
        <button
          type="button"
          onClick={() => setFilters(EMPTY_FILTERS)}
          className="mt-5 text-[0.7rem] uppercase tracking-[0.16em] text-olive underline-offset-4 hover:underline"
        >
          Clear all ({activeCount})
        </button>
      )}
    </>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
      {/* toolbar */}
      <div className="flex items-center justify-between border-b border-khaki-light/60 py-4">
        <button
          type="button"
          onClick={() => setMobileFilters(true)}
          className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-charcoal/70 lg:hidden"
        >
          <SlidersHorizontal size={14} strokeWidth={1.5} />
          Filters{activeCount > 0 && ` (${activeCount})`}
        </button>
        <p className="hidden text-[0.7rem] uppercase tracking-[0.16em] text-charcoal/50 lg:block">
          {visible.length} {visible.length === 1 ? "reference" : "references"}
          {query && ` for “${query}”`}
        </p>

        {/* sort */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setSortOpen((v) => !v)}
            className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-charcoal/70 transition-colors duration-300 hover:text-charcoal"
          >
            Sort — {SORT_OPTIONS.find((o) => o.key === sort)?.label}
            <ChevronDown
              size={14}
              strokeWidth={1.5}
              className={`transition-transform duration-300 ${sortOpen ? "rotate-180" : ""}`}
            />
          </button>
          <AnimatePresence>
            {sortOpen && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="absolute right-0 top-full z-20 mt-2 w-52 rounded-sm border border-khaki-light/60 bg-soft-white py-2 shadow-lg"
              >
                {SORT_OPTIONS.map((o) => (
                  <button
                    key={o.key}
                    type="button"
                    onClick={() => {
                      setSort(o.key);
                      setSortOpen(false);
                    }}
                    className={`block w-full px-4 py-2 text-left text-sm transition-colors duration-200 ${
                      sort === o.key
                        ? "text-brown"
                        : "text-charcoal/70 hover:bg-sand/60 hover:text-charcoal"
                    }`}
                  >
                    {o.label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr]">
        {/* desktop filters */}
        <aside className="hidden lg:block">{filterPanel}</aside>

        {/* grid */}
        <div>
          {visible.length === 0 ? (
            <div className="py-24 text-center">
              <p className="font-serif text-2xl text-charcoal">
                No references match your selection.
              </p>
              <p className="mt-3 text-sm text-charcoal/60">
                Try removing a filter, or speak with an advisor — a bespoke
                configuration may be possible.
              </p>
              <button
                type="button"
                onClick={() => setFilters(EMPTY_FILTERS)}
                className="mt-6 rounded-sm border border-brown/40 px-6 py-3 text-[0.7rem] uppercase tracking-[0.18em] text-brown transition-colors duration-300 hover:border-brown"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
              {visible.map((product, i) => (
                <FadeIn key={product.slug} delay={0.05 * (i % 3)}>
                  <ProductCard product={product} />
                </FadeIn>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* mobile filter drawer */}
      <AnimatePresence>
        {mobileFilters && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] bg-charcoal/45 lg:hidden"
            onClick={() => setMobileFilters(false)}
          >
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="scroll-slim h-full w-80 max-w-[85vw] overflow-y-auto bg-soft-white p-6"
            >
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-charcoal">
                  Filters
                </p>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setMobileFilters(false)}
                  className="p-1 text-charcoal/60"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>
              {filterPanel}
              <button
                type="button"
                onClick={() => setMobileFilters(false)}
                className="mt-8 w-full rounded-sm bg-brown py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-ivory"
              >
                Show {visible.length} {visible.length === 1 ? "Watch" : "Watches"}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
