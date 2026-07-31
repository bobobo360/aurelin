"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import FadeIn from "@/components/FadeIn";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [joined, setJoined] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setJoined(true);
  };

  return (
    <section className="bg-olive py-20 md:py-28">
      <div className="mx-auto max-w-2xl px-5 text-center md:px-8">
        <FadeIn>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-khaki-light">
            Private Access
          </p>
          <h2 className="mt-4 font-serif text-3xl font-light text-ivory md:text-4xl">
            Receive early access to new releases, private auctions, and design
            stories.
          </h2>

          {joined ? (
            <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-3 border-b border-khaki/50 pb-4 text-ivory">
              <Check size={16} strokeWidth={1.5} className="text-khaki-light" />
              <p className="text-sm tracking-wide">
                Welcome. Your first letter arrives with the next release.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="mx-auto mt-10 max-w-md">
              <div className="flex items-center gap-4 border-b border-ivory/30 pb-3 transition-colors duration-500 focus-within:border-khaki-light">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  placeholder="Your email address"
                  aria-label="Email address"
                  className="w-full bg-transparent text-sm tracking-wide text-ivory placeholder:text-ivory/40 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 text-[0.7rem] uppercase tracking-[0.2em] text-khaki-light transition-colors duration-300 hover:text-ivory"
                >
                  Join
                </button>
              </div>
              {error && (
                <p className="mt-3 text-left text-xs text-khaki-light/90">{error}</p>
              )}
            </form>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
