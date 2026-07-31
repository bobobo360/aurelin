"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Eye, Gavel, TimerReset } from "lucide-react";
import SceneBlock from "@/components/SceneBlock";
import WatchIllustration from "@/components/WatchIllustration";
import { nextAuction, simulatedBidders, simulatedComments } from "@/data/auctions";
import { getProduct } from "@/data/products";

const INCREMENT = 50;
const START_SECONDS = 5 * 60;
const EXTENSION_SECONDS = 45;

interface Bid {
  id: number;
  bidder: string;
  amount: number;
}

interface Comment {
  id: number;
  author: string;
  text: string;
}

function money(n: number): string {
  return `$${n.toLocaleString("en-US")}`;
}

export default function LiveAuctionRoom() {
  const product = getProduct(nextAuction.lot.productSlug);

  const [bids, setBids] = useState<Bid[]>([
    { id: 2, bidder: "M. Okada", amount: nextAuction.lot.startingBid + INCREMENT },
    { id: 1, bidder: "V. Laurent", amount: nextAuction.lot.startingBid },
  ]);
  const [remaining, setRemaining] = useState(START_SECONDS);
  const [extendedFlash, setExtendedFlash] = useState(false);
  const [ended, setEnded] = useState(false);
  const [autoMax, setAutoMax] = useState<number | null>(null);
  const [autoInput, setAutoInput] = useState("");
  const [autoError, setAutoError] = useState<string | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentDraft, setCommentDraft] = useState("");
  const [view, setView] = useState<"host" | "closeup">("closeup");
  const [viewers] = useState(126);

  const bidsRef = useRef(bids);
  const remainingRef = useRef(remaining);
  const endedRef = useRef(false);
  const autoMaxRef = useRef<number | null>(null);
  const placeBidRef = useRef<((bidder: string) => void) | null>(null);
  const nextBidId = useRef(3);
  const nextCommentId = useRef(1);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);
  const historyRef = useRef<HTMLDivElement>(null);

  const leader = bids[0];
  const nextMinimum = leader.amount + INCREMENT;
  const youLead = leader.bidder === "You";

  const placeBid = useCallback((bidder: string) => {
    if (endedRef.current) return;
    const amount = bidsRef.current[0].amount + INCREMENT;
    const bid: Bid = { id: nextBidId.current++, bidder, amount };
    bidsRef.current = [bid, ...bidsRef.current];
    setBids(bidsRef.current);

    // Automatic extension: any bid inside the final 60 seconds adds time.
    if (remainingRef.current <= 60) {
      remainingRef.current += EXTENSION_SECONDS;
      setRemaining(remainingRef.current);
      setExtendedFlash(true);
      const t = setTimeout(() => setExtendedFlash(false), 3000);
      timeouts.current.push(t);
    }

    // Auto bid on the user's behalf, up to their private maximum.
    if (
      bidder !== "You" &&
      autoMaxRef.current !== null &&
      autoMaxRef.current >= amount + INCREMENT
    ) {
      const t = setTimeout(() => {
        if (!endedRef.current && bidsRef.current[0].bidder !== "You") {
          placeBidRef.current?.("You");
        }
      }, 1500 + Math.random() * 1200);
      timeouts.current.push(t);
    }
  }, []);

  useEffect(() => {
    placeBidRef.current = placeBid;
  }, [placeBid]);

  // clock
  useEffect(() => {
    const timer = setInterval(() => {
      if (endedRef.current) return;
      remainingRef.current = Math.max(0, remainingRef.current - 1);
      setRemaining(remainingRef.current);
      if (remainingRef.current === 0) {
        endedRef.current = true;
        setEnded(true);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // rival bidders
  useEffect(() => {
    let cancelled = false;
    const schedule = () => {
      const delay = 7000 + Math.random() * 9000;
      const t = setTimeout(() => {
        if (cancelled || endedRef.current) return;
        const current = bidsRef.current[0].bidder;
        const candidates = simulatedBidders.filter((b) => b !== current);
        // Rivals grow reluctant as the price climbs past the estimate.
        const priceRatio = bidsRef.current[0].amount / nextAuction.lot.startingBid;
        if (Math.random() > Math.min(0.85, 0.25 * priceRatio)) {
          placeBid(candidates[Math.floor(Math.random() * candidates.length)]);
        }
        schedule();
      }, delay);
      timeouts.current.push(t);
    };
    schedule();
    return () => {
      cancelled = true;
    };
  }, [placeBid]);

  // ambient comments
  useEffect(() => {
    let idx = 0;
    const interval = setInterval(() => {
      if (endedRef.current || idx >= simulatedComments.length) return;
      const c = simulatedComments[idx++];
      setComments((prev) => [
        ...prev,
        { id: nextCommentId.current++, author: c.author, text: c.text },
      ]);
    }, 6500);
    return () => clearInterval(interval);
  }, []);

  // cleanup all pending timeouts
  useEffect(() => {
    const pending = timeouts.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    historyRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [bids]);

  const setAutoBid = (e: React.FormEvent) => {
    e.preventDefault();
    const value = Number(autoInput.replace(/[^0-9]/g, ""));
    if (!value || value < nextMinimum) {
      setAutoError(`Your maximum must be at least ${money(nextMinimum)}.`);
      return;
    }
    setAutoError(null);
    setAutoMax(value);
    autoMaxRef.current = value;
    if (!youLead) placeBid("You");
  };

  const postComment = (e: React.FormEvent) => {
    e.preventDefault();
    const text = commentDraft.trim();
    if (!text) return;
    setCommentDraft("");
    setComments((prev) => [
      ...prev,
      { id: nextCommentId.current++, author: "You", text },
    ]);
  };

  const mm = String(Math.floor(remaining / 60)).padStart(2, "0");
  const ss = String(remaining % 60).padStart(2, "0");
  const closing = remaining <= 60 && !ended;

  return (
    <div className="min-h-svh bg-charcoal pb-28 pt-16 text-ivory md:pt-20 lg:pb-10">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <div className="mb-5 flex items-center justify-between">
          <Link
            href="/auctions"
            className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.18em] text-ivory/60 transition-colors duration-300 hover:text-ivory"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            All Auctions
          </Link>
          <div className="flex items-center gap-2 text-[0.7rem] uppercase tracking-[0.16em] text-ivory/50">
            <Eye size={13} strokeWidth={1.5} />
            {viewers + bids.length} watching
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* ---------------------------------------------- broadcast */}
          <div>
            <div className="relative aspect-[16/11] overflow-hidden rounded-md md:aspect-[16/9]">
              <SceneBlock variant={view === "host" ? "olive" : "charcoal"} />

              <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-[#8A4B42] px-3.5 py-1.5 text-[0.62rem] font-medium uppercase tracking-[0.2em] text-ivory">
                <span className="h-1.5 w-1.5 rounded-full bg-ivory animate-live-glow" />
                Live
              </span>
              <span className="absolute right-5 top-5 rounded-full bg-charcoal/60 px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-ivory/80 backdrop-blur-sm">
                {nextAuction.title}
              </span>

              {view === "host" ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-khaki font-serif text-2xl text-brown">
                    AH
                  </span>
                  <div className="text-center">
                    <p className="text-sm text-ivory">The AURELIN Atelier</p>
                    <p className="mt-1 text-[0.64rem] uppercase tracking-[0.18em] text-ivory/50">
                      Presenting Lot 1 — {nextAuction.lot.title}
                    </p>
                  </div>
                </div>
              ) : (
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  animate={{ rotate: [0, 2.5, 0, -2.5, 0] }}
                  transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                >
                  {product && (
                    <div className="w-[38%] max-w-[240px]">
                      <WatchIllustration
                        dial={product.dialOptions[0].hex}
                        strap={product.strapOptions[0].hex}
                        view="angle"
                        className="h-auto w-full drop-shadow-2xl"
                      />
                    </div>
                  )}
                </motion.div>
              )}

              {/* camera switcher */}
              <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {(
                  [
                    { key: "closeup", label: "Watch Close-Up" },
                    { key: "host", label: "Host Camera" },
                  ] as const
                ).map((cam) => (
                  <button
                    key={cam.key}
                    type="button"
                    onClick={() => setView(cam.key)}
                    className={`rounded-full px-4 py-2 text-[0.6rem] uppercase tracking-[0.16em] backdrop-blur-sm transition-colors duration-300 ${
                      view === cam.key
                        ? "bg-ivory text-charcoal"
                        : "bg-charcoal/50 text-ivory/70 hover:text-ivory"
                    }`}
                  >
                    {cam.label}
                  </button>
                ))}
              </div>
            </div>

            {/* comments */}
            <div className="mt-5 rounded-md bg-[#2C2C28] p-5">
              <p className="text-[0.66rem] uppercase tracking-[0.2em] text-ivory/50">
                Live Comments
              </p>
              <div className="scroll-slim mt-4 flex max-h-52 flex-col gap-3 overflow-y-auto pr-2">
                {comments.length === 0 && (
                  <p className="text-sm text-ivory/35">
                    The room is quiet — say good evening.
                  </p>
                )}
                {comments.map((c) => (
                  <motion.div
                    key={c.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="text-sm leading-relaxed"
                  >
                    <span
                      className={
                        c.author === "AURELIN Host"
                          ? "text-khaki"
                          : c.author === "You"
                            ? "text-khaki-light"
                            : "text-ivory/55"
                      }
                    >
                      {c.author}
                    </span>{" "}
                    <span className="text-ivory/80">{c.text}</span>
                  </motion.div>
                ))}
              </div>
              <form onSubmit={postComment} className="mt-4 flex gap-2 border-t border-ivory/10 pt-4">
                <input
                  value={commentDraft}
                  onChange={(e) => setCommentDraft(e.target.value)}
                  placeholder="Write a comment…"
                  className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory/30 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-sm bg-khaki px-4 py-2 text-[0.62rem] uppercase tracking-[0.16em] text-brown transition-colors duration-300 hover:bg-khaki-light"
                >
                  Send
                </button>
              </form>
            </div>
          </div>

          {/* ---------------------------------------------- bidding panel */}
          <div className="flex flex-col rounded-md bg-ivory text-charcoal">
            <div className="border-b border-khaki-light/60 p-6">
              <p className="text-[0.66rem] uppercase tracking-[0.2em] text-olive">
                Lot 1 · Edition {nextAuction.lot.editionNumber}
              </p>
              <h1 className="mt-2 font-serif text-2xl font-light md:text-3xl">
                {nextAuction.lot.title}
              </h1>
            </div>

            {ended ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <Gavel size={28} strokeWidth={1.2} className="text-olive" />
                <p className="font-serif text-3xl font-light">
                  Sold — {money(leader.amount)}
                </p>
                <p className="text-sm text-charcoal/65">
                  {youLead
                    ? "Congratulations — the piece is yours. Our team will be in touch within 24 hours to arrange settlement and insured delivery."
                    : `Hammer down to ${leader.bidder}. Thank you for taking part — the next auction is already listed.`}
                </p>
                <Link
                  href="/auctions"
                  className="mt-2 rounded-sm bg-brown px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:bg-olive"
                >
                  View Upcoming Auctions
                </Link>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 border-b border-khaki-light/60">
                  <div className="border-r border-khaki-light/60 p-5">
                    <p className="text-[0.62rem] uppercase tracking-[0.18em] text-charcoal/50">
                      Current bid
                    </p>
                    <p className="mt-1.5 font-serif text-3xl tabular-nums">
                      {money(leader.amount)}
                    </p>
                    <p
                      className={`mt-1 text-xs ${youLead ? "text-olive" : "text-charcoal/55"}`}
                    >
                      {youLead ? "You are the highest bidder" : `Leading — ${leader.bidder}`}
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-[0.62rem] uppercase tracking-[0.18em] text-charcoal/50">
                      Time remaining
                    </p>
                    <p
                      className={`mt-1.5 font-serif text-3xl tabular-nums ${
                        closing ? "text-[#8A4B42]" : ""
                      }`}
                    >
                      {mm}:{ss}
                    </p>
                    <AnimatePresence>
                      {extendedFlash && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="mt-1 flex items-center gap-1 text-xs text-olive"
                        >
                          <TimerReset size={11} strokeWidth={1.5} />
                          Extended
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="p-5">
                  <button
                    type="button"
                    onClick={() => placeBid("You")}
                    disabled={youLead}
                    className={`w-full rounded-sm py-4 text-[0.74rem] uppercase tracking-[0.2em] transition-colors duration-300 ${
                      youLead
                        ? "cursor-default bg-sand text-charcoal/45"
                        : "bg-brown text-ivory hover:bg-olive"
                    }`}
                  >
                    {youLead ? "You Hold the Lead" : `Place Bid — ${money(nextMinimum)}`}
                  </button>

                  <form onSubmit={setAutoBid} className="mt-3 flex gap-2">
                    <input
                      inputMode="numeric"
                      value={autoInput}
                      onChange={(e) => setAutoInput(e.target.value)}
                      placeholder={
                        autoMax
                          ? `Auto bid up to ${money(autoMax)}`
                          : "Set a private maximum"
                      }
                      className="w-full rounded-sm border border-khaki-light bg-transparent px-3.5 py-3 text-sm placeholder:text-charcoal/40 focus:border-brown focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="shrink-0 rounded-sm border border-brown px-4 text-[0.62rem] uppercase tracking-[0.14em] text-brown transition-colors duration-300 hover:bg-brown/5"
                    >
                      Auto Bid
                    </button>
                  </form>
                  {autoError && (
                    <p className="mt-2 text-xs text-[#8A4B42]">{autoError}</p>
                  )}
                  {autoMax && !autoError && (
                    <p className="mt-2 text-xs text-charcoal/55">
                      We will bid for you in {money(INCREMENT)} steps, never past{" "}
                      {money(autoMax)}.
                    </p>
                  )}

                  <p className="mt-4 border-t border-khaki-light/60 pt-4 text-xs leading-relaxed text-charcoal/55">
                    If a bid is placed within the final 60 seconds, the auction
                    will automatically extend.
                  </p>
                </div>

                {/* bid history */}
                <div className="min-h-0 flex-1 border-t border-khaki-light/60 p-5">
                  <p className="text-[0.62rem] uppercase tracking-[0.18em] text-charcoal/50">
                    Bid history
                  </p>
                  <div
                    ref={historyRef}
                    className="scroll-slim mt-3 max-h-56 space-y-1 overflow-y-auto pr-2 lg:max-h-72"
                  >
                    <AnimatePresence initial={false}>
                      {bids.map((b, i) => (
                        <motion.div
                          key={b.id}
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35 }}
                          className={`flex items-baseline justify-between rounded-sm px-3 py-2 text-sm ${
                            i === 0 ? "bg-sand/80" : ""
                          }`}
                        >
                          <span
                            className={
                              b.bidder === "You" ? "text-olive" : "text-charcoal/70"
                            }
                          >
                            {b.bidder}
                          </span>
                          <span className="tabular-nums text-charcoal">
                            {money(b.amount)}
                          </span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* mobile fixed bid bar */}
      {!ended && (
        <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-4 border-t border-ivory/10 bg-charcoal/95 px-5 py-3 backdrop-blur-md lg:hidden">
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.16em] text-ivory/50">
              Current bid
            </p>
            <p className="font-serif text-lg tabular-nums text-ivory">
              {money(leader.amount)}
              <span className={`ml-2 text-xs ${closing ? "text-[#C77B6E]" : "text-ivory/40"}`}>
                {mm}:{ss}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => placeBid("You")}
            disabled={youLead}
            className={`shrink-0 rounded-sm px-6 py-3.5 text-[0.66rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
              youLead ? "bg-ivory/15 text-ivory/50" : "bg-khaki text-brown"
            }`}
          >
            {youLead ? "Leading" : `Bid ${money(nextMinimum)}`}
          </button>
        </div>
      )}
    </div>
  );
}
