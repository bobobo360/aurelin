import type { Metadata } from "next";
import Link from "next/link";
import FadeIn from "@/components/FadeIn";
import InfoAccordion from "@/components/InfoAccordion";
import { faqSections } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers about AURELIN watches — movements, sizing, delivery, live consultations, and auctions.",
};

export default function FaqPage() {
  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-3xl px-5 md:px-8">
        <FadeIn>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
            Questions
          </p>
          <h1 className="mt-4 font-serif text-5xl font-light text-charcoal md:text-6xl">
            FAQ
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-charcoal/70">
            The questions we hear most, answered plainly. Anything else — an
            advisor is a message or a video call away.
          </p>
        </FadeIn>

        <div className="mt-14 space-y-12">
          {faqSections.map((section, i) => (
            <FadeIn key={section.title} delay={0.05 * i}>
              <h2 className="mb-4 text-[0.72rem] uppercase tracking-[0.2em] text-olive">
                {section.title}
              </h2>
              <InfoAccordion
                defaultOpen={i === 0 ? 0 : -1}
                items={section.faqs.map((f) => ({
                  title: f.question,
                  content: f.answer,
                }))}
              />
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-16 rounded-md bg-sand p-8 text-center">
          <p className="font-serif text-2xl font-light text-charcoal">
            Still deciding?
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-charcoal/65">
            Some questions are easier answered with the watch on camera.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/consultation"
              className="rounded-sm bg-brown px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:bg-olive"
            >
              Speak With an Advisor
            </Link>
            <Link
              href="/contact"
              className="rounded-sm border border-brown/40 px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-brown transition-colors duration-500 hover:border-brown"
            >
              Write to Us
            </Link>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
