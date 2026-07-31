"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SceneBlock from "@/components/SceneBlock";
import WatchIllustration from "@/components/WatchIllustration";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

export default function HeroSection() {
  return (
    <section className="relative min-h-svh overflow-hidden">
      <SceneBlock variant="hero" />

      <div className="relative mx-auto grid min-h-svh max-w-7xl items-center gap-10 px-5 pb-20 pt-28 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:pt-32">
        {/* copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease }}
            className="text-[0.7rem] uppercase tracking-[0.28em] text-olive"
          >
            AURELIN — Contemporary Watchmaking
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.25, ease }}
            className="mt-6 font-serif text-5xl font-light leading-[1.08] text-charcoal md:text-7xl"
          >
            Designed for
            <br />
            Every Hour.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease }}
            className="mt-6 max-w-md text-base leading-relaxed text-charcoal/70 md:text-lg"
          >
            Contemporary watches engineered for comfort, detail, and the rhythm
            of modern work.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65, ease }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4"
          >
            <Link
              href="/watches"
              className="rounded-sm bg-brown px-8 py-4 text-center text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
            >
              Explore the Collection
            </Link>
            <Link
              href="/consultation"
              className="rounded-sm border border-brown/40 px-8 py-4 text-center text-[0.72rem] uppercase tracking-[0.2em] text-brown transition-colors duration-500 hover:border-brown hover:bg-brown/5"
            >
              Speak With an Advisor
            </Link>
          </motion.div>
        </div>

        {/* hero watch */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.35, ease }}
          className="relative mx-auto w-full max-w-sm md:max-w-md"
        >
          <WatchIllustration
            dial="#F1EDE3"
            strap="#A89877"
            view="front"
            className="h-auto w-full drop-shadow-xl"
          />
        </motion.div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 md:block"
      >
        <div className="h-12 w-px bg-charcoal/25">
          <motion.div
            className="h-4 w-px bg-charcoal/60"
            animate={{ y: [0, 32, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
