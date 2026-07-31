"use client";

import { useEffect, useState } from "react";
import { Calendar, Check, Headphones, Video } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import SceneBlock from "@/components/SceneBlock";
import WatchIllustration from "@/components/WatchIllustration";
import VideoConsultationModal from "@/components/VideoConsultationModal";
import { getProduct, products } from "@/data/products";
import type { ConsultationTopic } from "@/lib/video/provider";

const TOPICS: ConsultationTopic[] = [
  "Product Demonstration",
  "Wrist Size and Fit",
  "Compare Models",
  "Strap Selection",
  "Order Assistance",
];

const TIME_SLOTS = [
  "Tomorrow, 10:00 AM",
  "Tomorrow, 2:00 PM",
  "Tomorrow, 6:30 PM",
  "Saturday, 11:00 AM",
  "Saturday, 4:00 PM",
  "Monday, 9:30 AM",
];

const ADVISORS = [
  { initials: "EV", name: "Elena Vasseur", title: "Senior Watch Advisor" },
  { initials: "TM", name: "Tomas Mercier", title: "Fit & Sizing Specialist" },
  { initials: "IK", name: "Ines Kobayashi", title: "Collection Advisor" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ConsultationClient() {
  const [callOpen, setCallOpen] = useState(false);
  const [callCamera, setCallCamera] = useState(true);

  // booking form state
  const [watchSlug, setWatchSlug] = useState(products[0].slug);

  // Preselect the watch from ?watch= after mount, keeping the page fully
  // prerenderable (useSearchParams would blank the static shell).
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("watch");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time URL → state sync after hydration
    if (requested && getProduct(requested)) setWatchSlug(requested);
  }, []);
  const [topic, setTopic] = useState<ConsultationTopic>(TOPICS[0]);
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState<"camera" | "audio">("camera");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [booked, setBooked] = useState(false);

  const chosenWatch = getProduct(watchSlug) ?? products[0];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please tell us your name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email address.";
    setErrors(next);
    if (Object.keys(next).length === 0) setBooked(true);
  };

  return (
    <div className="bg-soft-white pt-16 md:pt-20">
      {/* hero */}
      <section className="relative overflow-hidden">
        <SceneBlock variant="sand" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <FadeIn>
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#65845C] animate-soft-pulse" />
              <p className="text-[0.68rem] uppercase tracking-[0.2em] text-olive">
                Advisors online now
              </p>
            </div>
            <h1 className="mt-4 font-serif text-5xl font-light text-charcoal md:text-6xl">
              Live Consultation
            </h1>
            <p className="mt-5 max-w-md leading-relaxed text-charcoal/70">
              See any watch on camera before you decide — dial, caseback, and on
              the wrist, guided by an advisor who knows every reference. No
              obligation, no rush.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setCallCamera(true);
                  setCallOpen(true);
                }}
                className="flex items-center justify-center gap-2 rounded-sm bg-brown px-8 py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
              >
                <Video size={14} strokeWidth={1.5} />
                Start Live Video
              </button>
              <a
                href="#schedule"
                className="flex items-center justify-center gap-2 rounded-sm border border-brown/40 px-8 py-4 text-[0.72rem] uppercase tracking-[0.2em] text-brown transition-colors duration-500 hover:border-brown"
              >
                <Calendar size={14} strokeWidth={1.5} />
                Schedule a Time
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="mx-auto w-full max-w-sm rounded-md bg-soft-white/80 p-6 shadow-sm backdrop-blur-sm">
              <p className="text-[0.66rem] uppercase tracking-[0.2em] text-charcoal/55">
                Available now
              </p>
              <div className="mt-4 space-y-4">
                {ADVISORS.map((a) => (
                  <div key={a.initials} className="flex items-center gap-3.5">
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-khaki font-serif text-sm text-brown">
                      {a.initials}
                      <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-soft-white bg-[#65845C]" />
                    </span>
                    <div>
                      <p className="text-sm text-charcoal">{a.name}</p>
                      <p className="text-[0.64rem] uppercase tracking-[0.14em] text-charcoal/50">
                        {a.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* how it works */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid gap-10 md:grid-cols-3">
          {[
            {
              title: "Choose a watch",
              body: "Tell us which reference you'd like to see, or let an advisor guide you from your wrist size and wardrobe.",
            },
            {
              title: "Join the video",
              body: "Connect instantly or at a scheduled time. Camera on or audio only — whichever you prefer.",
            },
            {
              title: "Decide at ease",
              body: "See the watch from every angle, ask anything, and receive links to what you liked. No pressure, ever.",
            },
          ].map((step, i) => (
            <FadeIn key={step.title} delay={0.1 * i}>
              <span className="font-serif text-sm text-khaki">{`0${i + 1}`}</span>
              <h2 className="mt-3 font-serif text-2xl font-light text-charcoal">
                {step.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">{step.body}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* schedule form */}
      <section id="schedule" className="bg-sand py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <FadeIn>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
              Schedule
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light text-charcoal">
              Book a Consultation
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-charcoal/70">
              Twenty unhurried minutes with an advisor and the watches on the
              table. We confirm by email within the hour.
            </p>
            <div className="mt-10 hidden max-w-xs lg:block">
              <WatchIllustration
                dial={chosenWatch.dialOptions[0].hex}
                strap={chosenWatch.strapOptions[0].hex}
                view="angle"
                className="h-auto w-full"
              />
              <p className="mt-3 text-center text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/50">
                {chosenWatch.name}
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            {booked ? (
              <div className="rounded-md bg-soft-white p-8 md:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-ivory">
                  <Check size={20} strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-serif text-2xl text-charcoal">
                  Consultation requested
                </h3>
                <p className="mt-3 leading-relaxed text-charcoal/70">
                  Thank you, {name.trim().split(" ")[0]}. An advisor will confirm{" "}
                  <span className="text-charcoal">{slot}</span> to{" "}
                  <span className="text-charcoal">{email.trim()}</span> shortly, with
                  the {chosenWatch.name} reserved for your session.
                </p>
                <button
                  type="button"
                  onClick={() => setBooked(false)}
                  className="mt-6 text-[0.7rem] uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
                >
                  Book another time
                </button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="rounded-md bg-soft-white p-8 md:p-10">
                <div className="grid gap-6 sm:grid-cols-2">
                  <label className="block sm:col-span-2">
                    <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                      Watch to view
                    </span>
                    <select
                      value={watchSlug}
                      onChange={(e) => setWatchSlug(e.target.value)}
                      className="mt-2 w-full border-b border-khaki bg-transparent py-2.5 text-sm text-charcoal focus:border-brown focus:outline-none"
                    >
                      {products.map((p) => (
                        <option key={p.slug} value={p.slug}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                      Topic
                    </span>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {TOPICS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTopic(t)}
                          className={`rounded-full border px-4 py-2 text-xs transition-all duration-300 ${
                            topic === t
                              ? "border-brown bg-brown text-ivory"
                              : "border-khaki-light text-charcoal/70 hover:border-khaki"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </label>

                  <label className="block sm:col-span-2">
                    <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                      Preferred time
                    </span>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {TIME_SLOTS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setSlot(s)}
                          className={`rounded-sm border px-3 py-2.5 text-xs transition-all duration-300 ${
                            slot === s
                              ? "border-brown bg-brown text-ivory"
                              : "border-khaki-light text-charcoal/70 hover:border-khaki"
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                      Name
                    </span>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-2 w-full border-b border-khaki bg-transparent py-2.5 text-sm text-charcoal placeholder:text-charcoal/35 focus:border-brown focus:outline-none"
                    />
                    {errors.name && (
                      <span className="mt-1.5 block text-xs text-[#8A4B42]">
                        {errors.name}
                      </span>
                    )}
                  </label>

                  <label className="block">
                    <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                      Email
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full border-b border-khaki bg-transparent py-2.5 text-sm text-charcoal placeholder:text-charcoal/35 focus:border-brown focus:outline-none"
                    />
                    {errors.email && (
                      <span className="mt-1.5 block text-xs text-[#8A4B42]">
                        {errors.email}
                      </span>
                    )}
                  </label>

                  <div className="sm:col-span-2">
                    <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                      How would you like to join?
                    </span>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setMode("camera")}
                        className={`flex items-center justify-center gap-2 rounded-sm border px-4 py-3 text-xs transition-all duration-300 ${
                          mode === "camera"
                            ? "border-brown bg-brown text-ivory"
                            : "border-khaki-light text-charcoal/70 hover:border-khaki"
                        }`}
                      >
                        <Video size={13} strokeWidth={1.5} />
                        Camera On
                      </button>
                      <button
                        type="button"
                        onClick={() => setMode("audio")}
                        className={`flex items-center justify-center gap-2 rounded-sm border px-4 py-3 text-xs transition-all duration-300 ${
                          mode === "audio"
                            ? "border-brown bg-brown text-ivory"
                            : "border-khaki-light text-charcoal/70 hover:border-khaki"
                        }`}
                      >
                        <Headphones size={13} strokeWidth={1.5} />
                        Audio Only
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-8 w-full rounded-sm bg-brown py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
                >
                  Request Consultation
                </button>
                <p className="mt-4 text-center text-xs text-charcoal/50">
                  Prefer not to wait?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setCallCamera(mode === "camera");
                      setCallOpen(true);
                    }}
                    className="text-olive underline-offset-4 hover:underline"
                  >
                    Start a live video now
                  </button>
                  .
                </p>
              </form>
            )}
          </FadeIn>
        </div>
      </section>

      <VideoConsultationModal
        open={callOpen}
        onClose={() => setCallOpen(false)}
        initialProductSlug={watchSlug}
        cameraOn={callCamera}
      />
    </div>
  );
}
