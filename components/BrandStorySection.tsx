import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import SceneBlock from "@/components/SceneBlock";

export default function BrandStorySection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      <SceneBlock variant="olive" />
      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
        <FadeIn>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-khaki-light">
            Our Story
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light text-ivory md:text-5xl">
            A New Standard for the Everyday Watch.
          </h2>
          <p className="mt-7 text-base leading-relaxed text-ivory/75 md:text-lg">
            We believe a fine watch should not be reserved for special
            occasions. It should carry its wearer through the working day, the
            commute, and the evening after — offering comfort, detail, and
            contemporary design in equal measure.
          </p>
          <Link
            href="/about"
            className="mt-10 inline-block rounded-sm border border-ivory/40 px-8 py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:border-khaki-light hover:bg-ivory/5"
          >
            View Our Story
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
