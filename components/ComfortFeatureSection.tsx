import FadeIn from "@/components/FadeIn";
import WatchIllustration from "@/components/WatchIllustration";

const FEATURES = [
  {
    title: "Balanced case weight",
    body: "Mass is centred over the wrist, never hanging off it, so the watch stays put through a full day of typing and travel.",
  },
  {
    title: "Curved case profile",
    body: "The caseback follows the wrist's natural arc, sitting low enough to pass under a shirt cuff without catching.",
  },
  {
    title: "Sweat-resistant strap",
    body: "A micro-perforated lining keeps leather away from direct skin contact and lets air move underneath.",
  },
  {
    title: "Breathable materials",
    body: "Canvas, lined leather, and open steel mesh — every strap is chosen to stay comfortable past hour ten.",
  },
  {
    title: "Smooth wrist contact",
    body: "Every surface that touches the skin is radiused and polished. No hard edges, no pressure points.",
  },
  {
    title: "Designed for extended wear",
    body: "Designed to reduce unnecessary pressure, heat buildup, and discomfort during extended wear.",
  },
] as const;

export default function ComfortFeatureSection() {
  return (
    <section className="bg-sand py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          {/* detail illustrations */}
          <FadeIn className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-sm">
                <WatchIllustration
                  dial="#F1EDE3"
                  strap="#A89877"
                  view="back"
                  backdrop
                  className="h-auto w-full transition-transform duration-700 ease-out hover:scale-[1.04]"
                />
              </div>
              <div className="mt-10 overflow-hidden rounded-sm">
                <WatchIllustration
                  dial="#F1EDE3"
                  strap="#A89877"
                  view="macro"
                  className="h-auto w-full transition-transform duration-700 ease-out hover:scale-[1.04]"
                />
              </div>
              <div className="-mt-10 overflow-hidden rounded-sm">
                <WatchIllustration
                  dial="#575A4B"
                  strap="#3E362C"
                  view="strap"
                  className="h-auto w-full transition-transform duration-700 ease-out hover:scale-[1.04]"
                />
              </div>
              <div className="overflow-hidden rounded-sm">
                <WatchIllustration
                  dial="#2E2C28"
                  strap="#3E362C"
                  view="angle"
                  backdrop
                  className="h-auto w-full transition-transform duration-700 ease-out hover:scale-[1.04]"
                />
              </div>
            </div>
          </FadeIn>

          {/* copy */}
          <div className="order-1 lg:order-2">
            <FadeIn>
              <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
                Craft & Comfort
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light text-charcoal md:text-5xl">
                Comfort, Considered.
              </h2>
              <p className="mt-5 max-w-lg leading-relaxed text-charcoal/70">
                A watch worn twelve hours a day earns its place differently from
                one worn twice a year. Every AURELIN begins at the point where
                metal meets skin.
              </p>
            </FadeIn>
            <div className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {FEATURES.map((f, i) => (
                <FadeIn key={f.title} delay={0.08 * i}>
                  <h3 className="text-[0.74rem] uppercase tracking-[0.16em] text-brown">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/65">
                    {f.body}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
