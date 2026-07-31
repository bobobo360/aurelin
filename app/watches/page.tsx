import type { Metadata } from "next";
import WatchesBrowser from "@/components/WatchesBrowser";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Watches",
  description:
    "The AURELIN collection — contemporary automatic watches designed for comfort, detail, and everyday wear.",
};

export default function WatchesPage() {
  return (
    <div className="bg-soft-white pt-16 md:pt-20">
      <header className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
        <FadeIn>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
            The Collection
          </p>
          <h1 className="mt-4 font-serif text-5xl font-light text-charcoal md:text-6xl">
            Watches
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-charcoal/70">
            Six references, one conviction: a watch should earn its place on
            your wrist every day, not once a year. Each is automatic,
            sapphire-crystalled, and designed around long-wear comfort.
          </p>
        </FadeIn>
      </header>

      <WatchesBrowser />
    </div>
  );
}
