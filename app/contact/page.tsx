"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Clock, Mail, MapPin } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SUBJECTS = [
  "Order enquiry",
  "Product question",
  "Warranty & service",
  "Auctions",
  "Press & partnerships",
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(SUBJECTS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please tell us your name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email address.";
    if (message.trim().length < 10)
      next.message = "A few more words will help us help you.";
    setErrors(next);
    if (Object.keys(next).length === 0) setSent(true);
  };

  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <FadeIn>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
            Contact
          </p>
          <h1 className="mt-4 font-serif text-5xl font-light text-charcoal md:text-6xl">
            We&rsquo;re listening.
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-charcoal/70">
            Questions about a reference, an order, or a fit? Write to us — a
            real person from the atelier replies within one business day.
          </p>
        </FadeIn>

        <div className="mt-14 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* details */}
          <FadeIn>
            <div className="space-y-8">
              <div className="flex gap-4">
                <Mail size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive" />
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.18em] text-charcoal/55">
                    Email
                  </p>
                  <p className="mt-1 text-sm text-charcoal">care@aurelin.example</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive" />
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.18em] text-charcoal/55">
                    Advisor hours
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal">
                    Monday – Saturday, 9:00 – 21:00 CET
                    <br />
                    Live video consultations until 22:00
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <MapPin size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-olive" />
                <div>
                  <p className="text-[0.7rem] uppercase tracking-[0.18em] text-charcoal/55">
                    Atelier
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-charcoal">
                    Visits by appointment only —
                    <br />
                    booked through a{" "}
                    <Link
                      href="/consultation"
                      className="text-olive underline-offset-4 hover:underline"
                    >
                      live consultation
                    </Link>{" "}
                    first.
                  </p>
                </div>
              </div>
              <div className="rounded-md bg-sand p-6">
                <p className="font-serif text-lg text-charcoal">
                  Prefer to talk it through?
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65">
                  An advisor can answer most questions on a live video call,
                  with the watches in hand.
                </p>
                <Link
                  href="/consultation"
                  className="mt-4 inline-block rounded-sm bg-olive px-6 py-3 text-[0.66rem] uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-brown"
                >
                  Start a Live Call
                </Link>
              </div>
            </div>
          </FadeIn>

          {/* form */}
          <FadeIn delay={0.1}>
            {sent ? (
              <div className="rounded-md bg-ivory p-8 md:p-10">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-ivory">
                  <Check size={20} strokeWidth={1.5} />
                </span>
                <h2 className="mt-5 font-serif text-2xl text-charcoal">
                  Message received
                </h2>
                <p className="mt-3 leading-relaxed text-charcoal/70">
                  Thank you, {name.trim().split(" ")[0]}. We&rsquo;ll reply to{" "}
                  <span className="text-charcoal">{email.trim()}</span> within one
                  business day.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="rounded-md bg-ivory p-8 md:p-10">
                <div className="grid gap-6 sm:grid-cols-2">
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
                  <label className="block sm:col-span-2">
                    <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                      Subject
                    </span>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="mt-2 w-full border-b border-khaki bg-transparent py-2.5 text-sm text-charcoal focus:border-brown focus:outline-none"
                    >
                      {SUBJECTS.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
                      Message
                    </span>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={5}
                      placeholder="How can we help?"
                      className="mt-2 w-full resize-none border-b border-khaki bg-transparent py-2.5 text-sm text-charcoal placeholder:text-charcoal/35 focus:border-brown focus:outline-none"
                    />
                    {errors.message && (
                      <span className="mt-1.5 block text-xs text-[#8A4B42]">
                        {errors.message}
                      </span>
                    )}
                  </label>
                </div>
                <button
                  type="submit"
                  className="mt-8 w-full rounded-sm bg-brown py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
                >
                  Send Message
                </button>
              </form>
            )}
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
