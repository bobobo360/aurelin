import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import SceneBlock from "@/components/SceneBlock";
import WatchIllustration from "@/components/WatchIllustration";
import ComfortFeatureSection from "@/components/ComfortFeatureSection";

export const metadata: Metadata = {
  title: "Craft & Comfort",
  description:
    "How AURELIN watches are designed and built — case architecture, movement finishing, and comfort engineering for extended wear.",
};

const CRAFT_STEPS = [
  {
    title: "Drawn around the wrist",
    body: "Each case begins as a full-scale wrist study, not a flat sketch. The curvature of the caseback, the drop of the lugs, and the strap taper are set against real wrist measurements before a single surface is styled.",
  },
  {
    title: "Machined in 316L, finished by hand",
    body: "Cases are machined from solid 316L stainless steel, then brushed and polished by hand so that adjacent surfaces meet in a clean, deliberate line. Edges that touch skin are radiused twice.",
  },
  {
    title: "Dials built in layers",
    body: "A grained base, a recessed minute track, applied indices, and lacquer built up in passes. Depth you notice at arm's length; detail you discover up close.",
  },
  {
    title: "Movements regulated and rested",
    body: "Every automatic calibre is regulated in four positions, cased, then run for days and timed again. Each watch ships with its own timing card.",
  },
  {
    title: "Straps engineered to breathe",
    body: "Italian leather is lined with a micro-perforated, sweat-resistant backing; canvas is woven for airflow; steel mesh is left open. Quick-release bars make every combination yours.",
  },
] as const;

export default function CraftPage() {
  return (
    <div className="bg-soft-white pt-16 md:pt-20">
      {/* hero */}
      <section className="relative overflow-hidden">
        <SceneBlock variant="studio" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-28">
          <FadeIn>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
              The Atelier
            </p>
            <h1 className="mt-4 font-serif text-5xl font-light text-charcoal md:text-6xl">
              Craft & Comfort
            </h1>
            <p className="mt-6 max-w-md leading-relaxed text-charcoal/70">
              Precision without excess. Every AURELIN is engineered twice — once
              for the eye, and once for the twelve hours a day it spends against
              your skin.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="mx-auto w-full max-w-sm">
              <WatchIllustration
                dial="#F1EDE3"
                strap="#A89877"
                view="back"
                backdrop
                className="h-auto w-full rounded-md"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* craft process */}
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-24">
        <FadeIn>
          <h2 className="font-serif text-4xl font-light text-charcoal">
            How an AURELIN is made
          </h2>
        </FadeIn>
        <div className="mt-12 space-y-12">
          {CRAFT_STEPS.map((step, i) => (
            <FadeIn key={step.title} delay={0.05 * i}>
              <div className="grid gap-4 border-l-2 border-khaki pl-6 md:grid-cols-[80px_1fr] md:gap-10 md:pl-10">
                <span className="font-serif text-xl text-khaki">{`0${i + 1}`}</span>
                <div>
                  <h3 className="font-serif text-2xl font-light text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-charcoal/70">
                    {step.body}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* comfort — reuses the home section for consistency */}
      <ComfortFeatureSection />

      {/* honest note + CTA */}
      <section className="mx-auto max-w-3xl px-5 py-16 text-center md:px-8 md:py-24">
        <FadeIn>
          <p className="font-serif text-2xl font-light leading-relaxed text-charcoal md:text-3xl">
            “Designed to reduce unnecessary pressure, heat buildup, and
            discomfort during extended wear.”
          </p>
          <p className="mt-5 text-sm leading-relaxed text-charcoal/60">
            That is the promise we test against — on real wrists, through real
            working days — before any reference joins the collection.
          </p>
          <Link
            href="/consultation"
            className="mt-9 inline-block rounded-sm bg-brown px-8 py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
          >
            Feel It On a Live Call
          </Link>
        </FadeIn>
      </section>
    </div>
  );
}
