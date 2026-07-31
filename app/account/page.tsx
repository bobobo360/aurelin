"use client";

import Link from "next/link";
import { useState } from "react";
import { Calendar, Heart, Package, User } from "lucide-react";
import WatchIllustration from "@/components/WatchIllustration";
import { formatPrice, getProduct } from "@/data/products";

type Tab = "orders" | "saved" | "consultations" | "profile";

const TABS: { key: Tab; label: string; icon: typeof Package }[] = [
  { key: "orders", label: "Orders", icon: Package },
  { key: "saved", label: "Saved Watches", icon: Heart },
  { key: "consultations", label: "Consultations", icon: Calendar },
  { key: "profile", label: "Profile", icon: User },
];

const MOCK_ORDERS = [
  {
    id: "AU-2214",
    date: "July 12, 2026",
    status: "Delivered",
    slug: "meridian-38",
    config: "Ivory dial · Khaki Leather · 38 mm",
  },
  {
    id: "AU-2367",
    date: "July 27, 2026",
    status: "In transit",
    slug: "linea-36",
    config: "Porcelain dial · Steel Mesh · 36 mm",
  },
];

const SAVED_SLUGS = ["atelier-40", "no-01-limited-edition", "forma-39"];

const MOCK_CONSULTATIONS = [
  {
    date: "Saturday, 11:00 AM",
    advisor: "Elena Vasseur",
    topic: "Compare Models",
    watch: "The Atelier 40",
    status: "Confirmed",
  },
  {
    date: "June 30, 2026",
    advisor: "Tomas Mercier",
    topic: "Wrist Size and Fit",
    watch: "The Meridian 38",
    status: "Completed",
  },
];

export default function AccountPage() {
  const [tab, setTab] = useState<Tab>("orders");

  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
              Your Account
            </p>
            <h1 className="mt-3 font-serif text-4xl font-light text-charcoal md:text-5xl">
              Welcome back, Jordan.
            </h1>
          </div>
          <p className="text-xs text-charcoal/50">
            Sample account — signed in as jordan.lee@example.com
          </p>
        </div>

        {/* tabs */}
        <div className="mt-10 flex gap-1 overflow-x-auto border-b border-khaki-light/60">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3.5 text-[0.68rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                tab === key
                  ? "border-brown text-brown"
                  : "border-transparent text-charcoal/50 hover:text-charcoal"
              }`}
            >
              <Icon size={13} strokeWidth={1.5} />
              {label}
            </button>
          ))}
        </div>

        {/* orders */}
        {tab === "orders" && (
          <div className="mt-8 space-y-4">
            {MOCK_ORDERS.map((order) => {
              const product = getProduct(order.slug);
              return (
                <div
                  key={order.id}
                  className="flex flex-wrap items-center gap-5 rounded-md border border-khaki-light/60 bg-ivory p-5"
                >
                  {product && (
                    <Link
                      href={`/watches/${order.slug}`}
                      className="w-16 shrink-0 rounded-sm bg-sand"
                    >
                      <WatchIllustration
                        dial={product.dialOptions[0].hex}
                        strap={product.strapOptions[0].hex}
                        view="front"
                        className="h-auto w-full"
                      />
                    </Link>
                  )}
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-lg text-charcoal">{product?.name}</p>
                    <p className="mt-0.5 text-xs text-charcoal/55">{order.config}</p>
                    <p className="mt-1 text-xs text-charcoal/45">
                      Order {order.id} · Placed {order.date}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] ${
                      order.status === "Delivered"
                        ? "bg-sand text-olive"
                        : "bg-olive text-ivory"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              );
            })}
          </div>
        )}

        {/* saved */}
        {tab === "saved" && (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SAVED_SLUGS.map((slug) => {
              const product = getProduct(slug);
              if (!product) return null;
              return (
                <Link
                  key={slug}
                  href={`/watches/${slug}`}
                  className="group rounded-md border border-khaki-light/60 bg-ivory p-5 transition-colors duration-300 hover:border-khaki"
                >
                  <div className="mx-auto w-28 rounded-sm bg-sand transition-transform duration-500 group-hover:scale-105">
                    <WatchIllustration
                      dial={product.dialOptions[0].hex}
                      strap={product.strapOptions[0].hex}
                      view="front"
                      className="h-auto w-full"
                    />
                  </div>
                  <p className="mt-4 text-center font-serif text-lg text-charcoal">
                    {product.name}
                  </p>
                  <p className="mt-1 text-center text-sm text-charcoal/60">
                    {formatPrice(product.price)}
                  </p>
                </Link>
              );
            })}
          </div>
        )}

        {/* consultations */}
        {tab === "consultations" && (
          <div className="mt-8 space-y-4">
            {MOCK_CONSULTATIONS.map((c) => (
              <div
                key={c.date}
                className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-khaki-light/60 bg-ivory p-6"
              >
                <div>
                  <p className="font-serif text-lg text-charcoal">{c.topic}</p>
                  <p className="mt-1 text-sm text-charcoal/60">
                    {c.watch} · with {c.advisor}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal/45">{c.date}</p>
                </div>
                <span
                  className={`rounded-full px-3.5 py-1.5 text-[0.62rem] uppercase tracking-[0.16em] ${
                    c.status === "Confirmed"
                      ? "bg-olive text-ivory"
                      : "bg-sand text-charcoal/60"
                  }`}
                >
                  {c.status}
                </span>
              </div>
            ))}
            <Link
              href="/consultation"
              className="inline-block pt-2 text-[0.72rem] uppercase tracking-[0.18em] text-olive underline-offset-4 hover:underline"
            >
              Book another consultation →
            </Link>
          </div>
        )}

        {/* profile */}
        {tab === "profile" && (
          <div className="mt-8 max-w-lg space-y-5">
            {[
              ["Name", "Jordan Lee"],
              ["Email", "jordan.lee@example.com"],
              ["Wrist size", "16.5 cm — fits 36–39 mm best"],
              ["Preferred strap", "Khaki Leather"],
              ["Member since", "April 2026"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between gap-6 border-b border-khaki-light/50 pb-4"
              >
                <span className="text-[0.7rem] uppercase tracking-[0.16em] text-charcoal/55">
                  {label}
                </span>
                <span className="text-sm text-charcoal">{value}</span>
              </div>
            ))}
            <p className="pt-2 text-xs leading-relaxed text-charcoal/50">
              Your wrist size and preferences help advisors prepare the right
              references before a live consultation.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
