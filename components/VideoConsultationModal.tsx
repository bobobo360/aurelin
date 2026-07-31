"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Link2,
  MessageSquare,
  Mic,
  MicOff,
  PhoneOff,
  ShoppingBag,
  Video,
  VideoOff,
  X,
} from "lucide-react";
import WatchIllustration from "@/components/WatchIllustration";
import SceneBlock from "@/components/SceneBlock";
import { formatPrice, getProduct, products } from "@/data/products";
import { useCart } from "@/lib/cart-context";
import { getVideoProvider, type VideoSession } from "@/lib/video/provider";

interface VideoConsultationModalProps {
  open: boolean;
  onClose: () => void;
  /** Watch the customer asked to see, shown "on camera" first */
  initialProductSlug?: string;
  cameraOn?: boolean;
}

interface ChatMessage {
  id: number;
  from: "advisor" | "you";
  text: string;
}

const ADVISOR = { name: "Elena Vasseur", title: "Senior Watch Advisor", initials: "EV" };

const SCRIPTED_REPLIES = [
  "Of course — let me bring it closer to the camera for you.",
  "Good question. On the wrist it wears slimmer than the numbers suggest.",
  "I can show you the caseback next, the movement finishing is worth seeing.",
  "Both straps suit this dial. The khaki leather warms it up considerably.",
  "I'll send the details through to your bag so you can decide in your own time.",
  "Take your time — I'll keep it under the light so you can see the dial grain.",
];

export default function VideoConsultationModal({
  open,
  onClose,
  initialProductSlug,
  cameraOn = true,
}: VideoConsultationModalProps) {
  const { addItem } = useCart();
  const [muted, setMuted] = useState(false);
  const [camera, setCamera] = useState(cameraOn);
  const [tab, setTab] = useState<"chat" | "products">("chat");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [seconds, setSeconds] = useState(0);
  const [addedSlug, setAddedSlug] = useState<string | null>(null);
  const [sentSlug, setSentSlug] = useState<string | null>(null);

  const sessionRef = useRef<VideoSession | null>(null);
  const nextId = useRef(1);
  const replyIdx = useRef(0);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const timeouts = useRef<ReturnType<typeof setTimeout>[]>([]);

  const featured = getProduct(initialProductSlug ?? "") ?? products[0];
  const recommended = products.filter((p) => p.slug !== featured.slug).slice(0, 3);

  const pushMessage = useCallback((from: ChatMessage["from"], text: string) => {
    setMessages((prev) => [...prev, { id: nextId.current++, from, text }]);
  }, []);

  // Connect through the provider abstraction (demo provider today; Twilio /
  // LiveKit / WebRTC later without touching this component's markup).
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    getVideoProvider()
      .connect({
        advisorId: "elena-v",
        customerName: "Guest",
        cameraOn,
        topic: "Product Demonstration",
      })
      .then((session) => {
        if (cancelled) {
          void session.end();
          return;
        }
        sessionRef.current = session;
      });

    /* eslint-disable react-hooks/set-state-in-effect -- reset call state when a new session opens */
    setMessages([]);
    setSeconds(0);
    setMuted(false);
    setCamera(cameraOn);
    /* eslint-enable react-hooks/set-state-in-effect */
    replyIdx.current = 0;

    const t1 = setTimeout(
      () => pushMessage("advisor", `Good evening — I'm ${ADVISOR.name.split(" ")[0]}. I have the ${featured.name} here with me.`),
      1200,
    );
    const t2 = setTimeout(
      () => pushMessage("advisor", "Would you like to see it on the wrist, or start with the dial?"),
      3400,
    );
    timeouts.current.push(t1, t2);

    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    document.body.style.overflow = "hidden";
    return () => {
      cancelled = true;
      clearInterval(timer);
      timeouts.current.forEach(clearTimeout);
      timeouts.current = [];
      void sessionRef.current?.end();
      sessionRef.current = null;
      document.body.style.overflow = "";
    };
  }, [open, cameraOn, featured.name, pushMessage]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    pushMessage("you", text);
    sessionRef.current?.sendChatMessage(text);
    const reply = SCRIPTED_REPLIES[replyIdx.current % SCRIPTED_REPLIES.length];
    replyIdx.current += 1;
    const t = setTimeout(() => pushMessage("advisor", reply), 1400 + Math.random() * 900);
    timeouts.current.push(t);
  };

  const toggleMuted = () => {
    setMuted((m) => {
      sessionRef.current?.setMuted(!m);
      return !m;
    });
  };

  const toggleCamera = () => {
    setCamera((c) => {
      sessionRef.current?.setCameraEnabled(!c);
      return !c;
    });
  };

  const handleAdd = (slug: string) => {
    const p = getProduct(slug);
    if (!p) return;
    addItem({
      slug,
      dial: p.dialOptions[0].name,
      strap: p.strapOptions[0].name,
      size: p.caseSize,
    });
    setAddedSlug(slug);
    setTimeout(() => setAddedSlug(null), 1500);
  };

  const handleSendLink = (slug: string) => {
    const p = getProduct(slug);
    if (!p) return;
    pushMessage("advisor", `Here is the ${p.name}: aurelin.com/watches/${slug}`);
    setSentSlug(slug);
    setTab("chat");
    setTimeout(() => setSentSlug(null), 1500);
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[80] bg-charcoal/92 backdrop-blur-md"
        >
          <div className="mx-auto flex h-full max-w-6xl flex-col p-3 md:p-6">
            {/* top bar */}
            <div className="flex items-center justify-between px-1 pb-3">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[#7C9A6E] animate-soft-pulse" />
                <p className="text-[0.7rem] uppercase tracking-[0.2em] text-ivory/80">
                  Live Consultation
                </p>
                <p className="text-[0.7rem] tabular-nums text-ivory/40">{mm}:{ss}</p>
              </div>
              <button
                type="button"
                aria-label="Close consultation"
                onClick={onClose}
                className="p-2 text-ivory/60 transition-colors duration-300 hover:text-ivory"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 gap-4">
              {/* main video area */}
              <div className="relative min-h-0 flex-1 overflow-hidden rounded-md">
                <SceneBlock variant="olive" />
                {/* advisor presence */}
                <div className="absolute left-5 top-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-khaki font-serif text-sm text-brown">
                    {ADVISOR.initials}
                  </span>
                  <div>
                    <p className="text-sm text-ivory">{ADVISOR.name}</p>
                    <p className="text-[0.66rem] uppercase tracking-[0.16em] text-ivory/50">
                      {ADVISOR.title}
                    </p>
                  </div>
                </div>

                {/* the watch "on camera" */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
                    className="w-[46%] max-w-[280px]"
                  >
                    <WatchIllustration
                      dial={featured.dialOptions[0].hex}
                      strap={featured.strapOptions[0].hex}
                      view="angle"
                      className="h-auto w-full drop-shadow-2xl"
                    />
                  </motion.div>
                </div>
                <p className="absolute bottom-5 left-5 text-[0.7rem] uppercase tracking-[0.18em] text-ivory/60">
                  Now showing — {featured.name}
                </p>

                {/* customer PiP */}
                <div className="absolute bottom-4 right-4 flex h-24 w-36 items-center justify-center overflow-hidden rounded-sm border border-ivory/15 bg-charcoal md:h-28 md:w-44">
                  {camera ? (
                    <>
                      <SceneBlock variant="charcoal" />
                      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-khaki-light/20 text-[0.65rem] uppercase tracking-widest text-ivory/70">
                        You
                      </span>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 text-ivory/40">
                      <VideoOff size={16} strokeWidth={1.5} />
                      <span className="text-[0.6rem] uppercase tracking-[0.16em]">
                        Camera off
                      </span>
                    </div>
                  )}
                  {muted && (
                    <span className="absolute left-1.5 top-1.5 rounded-full bg-charcoal/70 p-1 text-ivory/70">
                      <MicOff size={10} strokeWidth={1.5} />
                    </span>
                  )}
                </div>

                {/* controls */}
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-3">
                  <button
                    type="button"
                    aria-label={muted ? "Unmute" : "Mute"}
                    onClick={toggleMuted}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
                      muted
                        ? "border-ivory bg-ivory text-charcoal"
                        : "border-ivory/30 text-ivory hover:border-ivory/60"
                    }`}
                  >
                    {muted ? <MicOff size={16} strokeWidth={1.5} /> : <Mic size={16} strokeWidth={1.5} />}
                  </button>
                  <button
                    type="button"
                    aria-label={camera ? "Turn camera off" : "Turn camera on"}
                    onClick={toggleCamera}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 ${
                      !camera
                        ? "border-ivory bg-ivory text-charcoal"
                        : "border-ivory/30 text-ivory hover:border-ivory/60"
                    }`}
                  >
                    {camera ? <Video size={16} strokeWidth={1.5} /> : <VideoOff size={16} strokeWidth={1.5} />}
                  </button>
                  <button
                    type="button"
                    aria-label="End call"
                    onClick={onClose}
                    className="flex h-11 w-14 items-center justify-center rounded-full bg-[#8A4B42] text-ivory transition-colors duration-300 hover:bg-[#9C564C]"
                  >
                    <PhoneOff size={16} strokeWidth={1.5} />
                  </button>
                  <button
                    type="button"
                    aria-label="Open chat"
                    onClick={() => setSidebarOpen((v) => !v)}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-colors duration-300 hover:border-ivory/60 lg:hidden"
                  >
                    <MessageSquare size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              {/* sidebar — chat & recommendations */}
              <div
                className={`${
                  sidebarOpen
                    ? "absolute inset-x-3 bottom-3 top-16 z-10 flex"
                    : "hidden"
                } flex-col overflow-hidden rounded-md bg-soft-white lg:static lg:flex lg:w-80 lg:shrink-0`}
              >
                <div className="flex border-b border-khaki-light/60">
                  {(["chat", "products"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`flex-1 py-3.5 text-[0.66rem] uppercase tracking-[0.18em] transition-colors duration-300 ${
                        tab === t
                          ? "border-b-2 border-brown text-brown"
                          : "text-charcoal/50 hover:text-charcoal"
                      }`}
                    >
                      {t === "chat" ? "Chat" : "Recommended"}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-label="Close panel"
                    onClick={() => setSidebarOpen(false)}
                    className="px-3 text-charcoal/50 lg:hidden"
                  >
                    <X size={16} strokeWidth={1.5} />
                  </button>
                </div>

                {tab === "chat" ? (
                  <>
                    <div className="scroll-slim flex-1 space-y-3 overflow-y-auto p-4">
                      {messages.map((m) => (
                        <div
                          key={m.id}
                          className={`max-w-[85%] rounded-md px-3.5 py-2.5 text-[0.82rem] leading-relaxed ${
                            m.from === "advisor"
                              ? "bg-sand text-charcoal"
                              : "ml-auto bg-olive text-ivory"
                          }`}
                        >
                          {m.text}
                        </div>
                      ))}
                      <div ref={chatEndRef} />
                    </div>
                    <form
                      onSubmit={sendMessage}
                      className="flex items-center gap-2 border-t border-khaki-light/60 p-3"
                    >
                      <input
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder="Ask the advisor…"
                        className="w-full bg-transparent px-1 text-sm text-charcoal placeholder:text-charcoal/40 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="shrink-0 rounded-sm bg-brown px-3 py-2 text-[0.62rem] uppercase tracking-[0.16em] text-ivory transition-colors duration-300 hover:bg-olive"
                      >
                        Send
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="scroll-slim flex-1 space-y-4 overflow-y-auto p-4">
                    {[featured, ...recommended].map((p) => (
                      <div key={p.slug} className="flex gap-3 rounded-md bg-sand/70 p-3">
                        <div className="w-16 shrink-0">
                          <WatchIllustration
                            dial={p.dialOptions[0].hex}
                            strap={p.strapOptions[0].hex}
                            view="front"
                            className="h-auto w-full"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-serif text-sm text-charcoal">{p.name}</p>
                          <p className="text-xs text-charcoal/60">{formatPrice(p.price)}</p>
                          <div className="mt-2 flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleAdd(p.slug)}
                              className="flex items-center gap-1 rounded-sm bg-brown px-2.5 py-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-ivory transition-colors duration-300 hover:bg-olive"
                            >
                              {addedSlug === p.slug ? (
                                <Check size={10} strokeWidth={2} />
                              ) : (
                                <ShoppingBag size={10} strokeWidth={1.5} />
                              )}
                              {addedSlug === p.slug ? "Added" : "Add to Bag"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSendLink(p.slug)}
                              className="flex items-center gap-1 rounded-sm border border-olive/40 px-2.5 py-1.5 text-[0.58rem] uppercase tracking-[0.12em] text-olive transition-colors duration-300 hover:border-olive hover:text-brown"
                            >
                              {sentSlug === p.slug ? (
                                <Check size={10} strokeWidth={2} />
                              ) : (
                                <Link2 size={10} strokeWidth={1.5} />
                              )}
                              Send Link
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
