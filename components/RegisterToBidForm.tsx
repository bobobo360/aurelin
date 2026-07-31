"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { nextAuction } from "@/data/auctions";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegisterToBidForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; agreed?: string }>({});
  const [registered, setRegistered] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: typeof errors = {};
    if (name.trim().length < 2) next.name = "Please tell us your name.";
    if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email address.";
    if (!agreed) next.agreed = "Please accept the auction rules to register.";
    setErrors(next);
    if (Object.keys(next).length === 0) setRegistered(true);
  };

  if (registered) {
    return (
      <div className="rounded-md bg-soft-white p-8 md:p-10">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-olive text-ivory">
          <Check size={20} strokeWidth={1.5} />
        </span>
        <h3 className="mt-5 font-serif text-2xl text-charcoal">You are registered</h3>
        <p className="mt-3 leading-relaxed text-charcoal/70">
          A paddle for {nextAuction.title} is reserved under{" "}
          <span className="text-charcoal">{email.trim()}</span>. We will send the
          live room link one hour before bidding opens, {nextAuction.dateLabel}.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-md bg-soft-white p-8 md:p-10">
      <p className="text-[0.66rem] uppercase tracking-[0.2em] text-olive">
        {nextAuction.title} · {nextAuction.dateLabel}
      </p>
      <h3 className="mt-3 font-serif text-2xl text-charcoal">Register to Bid</h3>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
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
            <span className="mt-1.5 block text-xs text-[#8A4B42]">{errors.name}</span>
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
            <span className="mt-1.5 block text-xs text-[#8A4B42]">{errors.email}</span>
          )}
        </label>
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-charcoal/70">
        <span
          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border transition-colors duration-300 ${
            agreed ? "border-brown bg-brown" : "border-khaki"
          }`}
        >
          {agreed && <span className="h-1.5 w-1.5 rounded-[1px] bg-ivory" />}
        </span>
        <input
          type="checkbox"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="sr-only"
        />
        I have read the auction rules, including the automatic extension and
        settlement terms.
      </label>
      {errors.agreed && (
        <p className="mt-1.5 text-xs text-[#8A4B42]">{errors.agreed}</p>
      )}

      <button
        type="submit"
        className="mt-8 w-full rounded-sm bg-brown py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
      >
        Register to Bid
      </button>
    </form>
  );
}
