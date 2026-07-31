"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useCart } from "@/lib/cart-context";

const NAV_LINKS = [
  { href: "/watches", label: "Watches" },
  { href: "/about", label: "Our Story" },
  { href: "/craft", label: "Craft & Comfort" },
  { href: "/consultation", label: "Live Consultation" },
  { href: "/auctions", label: "Auctions" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, justAdded } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  const overHero = pathname === "/";
  const solid = !overHero || scrolled || menuOpen || searchOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeOverlays = () => {
    setMenuOpen(false);
    setSearchOpen(false);
  };

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setQuery("");
    router.push(q ? `/watches?q=${encodeURIComponent(q)}` : "/watches");
    // Notify an already-mounted browser on /watches (query-only navigations
    // don't remount client components).
    window.dispatchEvent(new CustomEvent("aurelin:search", { detail: q }));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid
          ? "bg-ivory/92 shadow-[0_1px_0_0_rgba(51,47,41,0.08)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        {/* mobile menu button */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen((v) => !v)}
          className="p-2 text-charcoal transition-colors duration-300 hover:text-olive lg:hidden"
        >
          {menuOpen ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
        </button>

        {/* logo */}
        <Link
          href="/"
          onClick={closeOverlays}
          className="font-serif text-[1.35rem] tracking-[0.35em] text-charcoal transition-colors duration-300 hover:text-olive md:text-2xl"
        >
          AURELIN
        </Link>

        {/* desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeOverlays}
                className={`text-[0.72rem] uppercase tracking-[0.18em] transition-colors duration-300 ${
                  active ? "text-brown" : "text-charcoal/70 hover:text-brown"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* icons */}
        <div className="flex items-center gap-1 md:gap-2">
          <button
            type="button"
            aria-label="Search"
            onClick={() => setSearchOpen((v) => !v)}
            className="p-2 text-charcoal transition-colors duration-300 hover:text-olive"
          >
            <Search size={18} strokeWidth={1.5} />
          </button>
          <Link
            href="/account"
            aria-label="Account"
            onClick={closeOverlays}
            className="hidden p-2 text-charcoal transition-colors duration-300 hover:text-olive md:block"
          >
            <User size={18} strokeWidth={1.5} />
          </Link>
          <Link
            href="/cart"
            aria-label="Shopping bag"
            onClick={closeOverlays}
            className="relative p-2 text-charcoal transition-colors duration-300 hover:text-olive"
          >
            <ShoppingBag size={18} strokeWidth={1.5} />
            {count > 0 && (
              <span
                className={`absolute -right-0.5 -top-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-brown px-1 text-[0.6rem] font-medium text-soft-white transition-transform duration-500 ${
                  justAdded ? "scale-125" : "scale-100"
                }`}
              >
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* search panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden border-t border-khaki-light/60 bg-ivory/95 backdrop-blur-md"
          >
            <form
              onSubmit={submitSearch}
              className="mx-auto flex max-w-3xl items-center gap-4 px-5 py-5 md:px-8"
            >
              <Search size={16} strokeWidth={1.5} className="shrink-0 text-olive" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the collection — Meridian, Atelier, Forma…"
                className="w-full bg-transparent text-sm tracking-wide text-charcoal placeholder:text-charcoal/40 focus:outline-none"
              />
              <button
                type="submit"
                className="text-[0.7rem] uppercase tracking-[0.18em] text-olive transition-colors duration-300 hover:text-brown"
              >
                Search
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
            className="overflow-hidden border-t border-khaki-light/60 bg-ivory/97 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-6">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.05 * i }}
                >
                  <Link
                    href={link.href}
                    onClick={closeOverlays}
                    className="block py-3 font-serif text-xl text-charcoal transition-colors duration-300 hover:text-olive"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-4 border-t border-khaki-light/60 pt-4">
                <Link
                  href="/account"
                  onClick={closeOverlays}
                  className="block py-2 text-[0.72rem] uppercase tracking-[0.18em] text-charcoal/70"
                >
                  Account
                </Link>
                <Link
                  href="/contact"
                  onClick={closeOverlays}
                  className="block py-2 text-[0.72rem] uppercase tracking-[0.18em] text-charcoal/70"
                >
                  Contact
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
