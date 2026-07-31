import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import SceneBlock from "@/components/SceneBlock";
import WatchIllustration from "@/components/WatchIllustration";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Why AURELIN exists — contemporary watches for professionals, designed to be worn every day.",
};

const BELIEFS = [
  {
    title: "A watch should be worn every day",
    body: "The finest object in your wardrobe should not live in a drawer. We design for the desk, the commute, the late train home — the hours where life actually happens. A watch that only appears at weddings has missed the point of keeping time.",
  },
  {
    title: "Refined design should not mean excess",
    body: "Sapphire crystal, 316L steel, an automatic movement, and a dial finished in layers — these are matters of care, not of price. By selling directly and producing deliberately, we keep serious watchmaking within reach of the people who work for their money.",
  },
  {
    title: "Comfort is a design discipline",
    body: "A beautiful watch that digs into the wrist at hour six is a failed design. Case curvature, weight balance, strap breathability — we treat the physical experience of wearing with the same seriousness as the dial.",
  },
  {
    title: "Detail and restraint can coexist",
    body: "Applied indices, a recessed minute track, hand-finished edges — intricacy that rewards a second look without demanding a first one. Our watches are precise, not loud.",
  },
  {
    title: "A new brand is a choice, not a compromise",
    body: "Choosing a young house means choosing a contemporary idea of quality — one built around how this generation actually lives and works, rather than how previous ones displayed status.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="bg-soft-white pt-16 md:pt-20">
      {/* hero */}
      <section className="relative overflow-hidden">
        <SceneBlock variant="sand" />
        <div className="relative mx-auto max-w-4xl px-5 py-20 text-center md:px-8 md:py-32">
          <FadeIn>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
              Our Story
            </p>
            <h1 className="mt-4 font-serif text-5xl font-light text-charcoal md:text-6xl">
              Why We Exist
            </h1>
            <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-charcoal/70">
              AURELIN was founded on a simple observation: the people who care
              most about their time — professionals who measure their days in
              meetings, commutes, and deadlines — were the ones the watch world
              had stopped designing for.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* narrative */}
      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
        <FadeIn>
          <p className="text-base leading-loose text-charcoal/75 md:text-lg">
            Traditional fine watches were built for occasions. Modern life is
            built of ordinary hours. Somewhere between the two, an entire
            generation of wearers was asked to choose: a watch too precious to
            wear daily, or one too plain to love. We started AURELIN to refuse
            that choice — to build watches with the finishing of the first kind
            and the everyday ease of the second, for people whose working day is
            the occasion.
          </p>
        </FadeIn>
      </section>

      {/* beliefs */}
      <section className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <div className="space-y-14">
            {BELIEFS.map((b, i) => (
              <FadeIn key={b.title} delay={0.05 * i}>
                <div className="grid gap-4 md:grid-cols-[100px_1fr] md:gap-10">
                  <span className="font-serif text-2xl text-khaki">{`0${i + 1}`}</span>
                  <div>
                    <h2 className="font-serif text-2xl font-light text-charcoal md:text-3xl">
                      {b.title}
                    </h2>
                    <p className="mt-3 max-w-2xl leading-relaxed text-charcoal/70">
                      {b.body}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* closing */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <SceneBlock variant="olive" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2 md:px-8">
          <FadeIn>
            <h2 className="font-serif text-4xl font-light text-ivory md:text-5xl">
              Made for the way you live.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-ivory/75">
              Every reference in the collection carries the same promise: worn
              at eight in the morning, forgotten by nine, and quietly admired at
              the six o&rsquo;clock meeting. That is our idea of luxury.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/watches"
                className="rounded-sm bg-khaki px-8 py-4 text-center text-[0.72rem] uppercase tracking-[0.2em] text-brown transition-colors duration-500 hover:bg-khaki-light"
              >
                Explore the Collection
              </Link>
              <Link
                href="/craft"
                className="rounded-sm border border-ivory/40 px-8 py-4 text-center text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:border-ivory/70"
              >
                Discover Our Craft
              </Link>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="mx-auto w-full max-w-xs">
              <WatchIllustration
                dial="#43463A"
                strap="#3E362C"
                view="front"
                className="h-auto w-full drop-shadow-2xl"
              />
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
