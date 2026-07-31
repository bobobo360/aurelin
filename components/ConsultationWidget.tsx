"use client";

import Link from "next/link";
import { useState } from "react";
import FadeIn from "@/components/FadeIn";
import VideoConsultationModal from "@/components/VideoConsultationModal";
import WatchIllustration from "@/components/WatchIllustration";

export default function ConsultationWidget() {
  const [callOpen, setCallOpen] = useState(false);

  return (
    <section className="bg-soft-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#65845C] animate-soft-pulse" />
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-olive">
                Advisors online now
              </p>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-light text-charcoal md:text-5xl">
              See It Live.
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-charcoal/70">
              Connect with a real watch advisor and view the watch from every
              angle before you decide. Dial, caseback, strap — on camera, in
              natural light, on a real wrist.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <button
                type="button"
                onClick={() => setCallOpen(true)}
                className="rounded-sm bg-brown px-8 py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
              >
                Start Live Video
              </button>
              <Link
                href="/consultation"
                className="rounded-sm border border-brown/40 px-8 py-4 text-center text-[0.72rem] uppercase tracking-[0.2em] text-brown transition-colors duration-500 hover:border-brown hover:bg-brown/5"
              >
                Schedule a Consultation
              </Link>
            </div>
          </FadeIn>

          {/* refined preview of the live view */}
          <FadeIn delay={0.15}>
            <div className="relative overflow-hidden rounded-md bg-olive p-8 md:p-10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-khaki font-serif text-xs text-brown">
                    EV
                  </span>
                  <div>
                    <p className="text-sm text-ivory">Elena Vasseur</p>
                    <p className="text-[0.62rem] uppercase tracking-[0.16em] text-ivory/50">
                      Senior Watch Advisor
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-ivory/25 px-3 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-ivory/70">
                  Live view
                </span>
              </div>
              <div className="mx-auto mt-6 w-1/2 max-w-[220px]">
                <WatchIllustration
                  dial="#2E2C28"
                  strap="#3E362C"
                  view="angle"
                  className="h-auto w-full drop-shadow-2xl"
                />
              </div>
              <p className="mt-4 text-center text-[0.66rem] uppercase tracking-[0.18em] text-ivory/55">
                The Atelier 40 — shown on request
              </p>
            </div>
          </FadeIn>
        </div>
      </div>

      <VideoConsultationModal open={callOpen} onClose={() => setCallOpen(false)} />
    </section>
  );
}
