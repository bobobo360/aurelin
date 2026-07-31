"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Lock } from "lucide-react";
import { formatPrice } from "@/data/products";
import { useCart } from "@/lib/cart-context";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Step = "contact" | "delivery" | "payment" | "done";

interface Form {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postal: string;
  country: string;
  card: string;
  expiry: string;
  cvc: string;
}

const EMPTY_FORM: Form = {
  email: "",
  firstName: "",
  lastName: "",
  address: "",
  city: "",
  postal: "",
  country: "",
  card: "",
  expiry: "",
  cvc: "",
};

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  className,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className ?? ""}`}>
      <span className="text-[0.66rem] uppercase tracking-[0.18em] text-charcoal/55">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full border-b border-khaki bg-transparent py-2.5 text-sm text-charcoal placeholder:text-charcoal/35 focus:border-brown focus:outline-none"
      />
      {error && <span className="mt-1.5 block text-xs text-[#8A4B42]">{error}</span>}
    </label>
  );
}

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart();
  const [step, setStep] = useState<Step>("contact");
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [orderNo] = useState(
    () => `AU-${String(Math.floor(1000 + Math.random() * 9000))}`,
  );

  const set = (key: keyof Form) => (v: string) =>
    setForm((f) => ({ ...f, [key]: v }));

  const advance = () => {
    const next: typeof errors = {};
    if (step === "contact") {
      if (!EMAIL_RE.test(form.email.trim()))
        next.email = "Please enter a valid email address.";
      if (form.firstName.trim().length < 1) next.firstName = "Required.";
      if (form.lastName.trim().length < 1) next.lastName = "Required.";
    } else if (step === "delivery") {
      if (form.address.trim().length < 4) next.address = "Please enter your address.";
      if (form.city.trim().length < 2) next.city = "Required.";
      if (form.postal.trim().length < 3) next.postal = "Required.";
      if (form.country.trim().length < 2) next.country = "Required.";
    } else if (step === "payment") {
      if (form.card.replace(/\s/g, "").length !== 16)
        next.card = "Please enter a 16-digit card number.";
      if (!/^\d{2}\s?\/\s?\d{2}$/.test(form.expiry.trim()))
        next.expiry = "Use MM / YY.";
      if (!/^\d{3,4}$/.test(form.cvc.trim())) next.cvc = "3–4 digits.";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    if (step === "contact") setStep("delivery");
    else if (step === "delivery") setStep("payment");
    else if (step === "payment") {
      setStep("done");
      clear();
    }
  };

  const STEPS: { key: Step; label: string }[] = [
    { key: "contact", label: "Contact" },
    { key: "delivery", label: "Delivery" },
    { key: "payment", label: "Payment" },
  ];
  const stepIdx = STEPS.findIndex((s) => s.key === step);

  if (step === "done") {
    return (
      <div className="bg-soft-white pb-24 pt-28 md:pt-32">
        <div className="mx-auto max-w-xl px-5 text-center md:px-8">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-olive text-ivory">
            <Check size={24} strokeWidth={1.5} />
          </span>
          <h1 className="mt-6 font-serif text-4xl font-light text-charcoal">
            Thank you, {form.firstName.trim()}.
          </h1>
          <p className="mt-4 leading-relaxed text-charcoal/70">
            Order <span className="text-charcoal">{orderNo}</span> is confirmed. A
            receipt is on its way to{" "}
            <span className="text-charcoal">{form.email.trim()}</span>, and your
            watch will ship insured within two business days. This is a sample
            checkout — no payment was processed.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/account"
              className="rounded-sm bg-brown px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:bg-olive"
            >
              View Your Account
            </Link>
            <Link
              href="/watches"
              className="rounded-sm border border-brown/40 px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-brown transition-colors duration-500 hover:border-brown"
            >
              Continue Exploring
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (lines.length === 0) {
    return (
      <div className="bg-soft-white pb-24 pt-28 md:pt-32">
        <div className="mx-auto max-w-xl px-5 text-center md:px-8">
          <h1 className="font-serif text-4xl font-light text-charcoal">Checkout</h1>
          <p className="mt-4 leading-relaxed text-charcoal/70">
            Your bag is empty. Add a watch to begin — or ask an advisor to help
            you choose on a live call.
          </p>
          <Link
            href="/watches"
            className="mt-8 inline-block rounded-sm bg-brown px-8 py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
          >
            Explore the Collection
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h1 className="font-serif text-4xl font-light text-charcoal md:text-5xl">
          Checkout
        </h1>

        {/* step indicator */}
        <div className="mt-8 flex items-center gap-3">
          {STEPS.map((s, i) => (
            <div key={s.key} className="flex items-center gap-3">
              {i > 0 && <span className="h-px w-8 bg-khaki-light md:w-14" />}
              <button
                type="button"
                onClick={() => i < stepIdx && setStep(s.key)}
                className={`flex items-center gap-2 text-[0.68rem] uppercase tracking-[0.16em] transition-colors duration-300 ${
                  i === stepIdx
                    ? "text-brown"
                    : i < stepIdx
                      ? "text-olive"
                      : "text-charcoal/40"
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border text-[0.62rem] ${
                    i === stepIdx
                      ? "border-brown bg-brown text-ivory"
                      : i < stepIdx
                        ? "border-olive bg-olive text-ivory"
                        : "border-khaki-light"
                  }`}
                >
                  {i < stepIdx ? <Check size={11} strokeWidth={2} /> : i + 1}
                </span>
                {s.label}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* form */}
          <div className="rounded-md bg-ivory p-7 md:p-9">
            {step === "contact" && (
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  label="Email"
                  value={form.email}
                  onChange={set("email")}
                  error={errors.email}
                  placeholder="you@example.com"
                  type="email"
                  className="sm:col-span-2"
                />
                <Field
                  label="First name"
                  value={form.firstName}
                  onChange={set("firstName")}
                  error={errors.firstName}
                />
                <Field
                  label="Last name"
                  value={form.lastName}
                  onChange={set("lastName")}
                  error={errors.lastName}
                />
              </div>
            )}
            {step === "delivery" && (
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  label="Street address"
                  value={form.address}
                  onChange={set("address")}
                  error={errors.address}
                  className="sm:col-span-2"
                />
                <Field
                  label="City"
                  value={form.city}
                  onChange={set("city")}
                  error={errors.city}
                />
                <Field
                  label="Postal code"
                  value={form.postal}
                  onChange={set("postal")}
                  error={errors.postal}
                />
                <Field
                  label="Country / Region"
                  value={form.country}
                  onChange={set("country")}
                  error={errors.country}
                  className="sm:col-span-2"
                />
                <p className="text-xs leading-relaxed text-charcoal/55 sm:col-span-2">
                  Every shipment travels fully insured and requires a signature.
                  Duties and taxes are included in your total.
                </p>
              </div>
            )}
            {step === "payment" && (
              <div className="grid gap-6 sm:grid-cols-2">
                <Field
                  label="Card number"
                  value={form.card}
                  onChange={set("card")}
                  error={errors.card}
                  placeholder="4242 4242 4242 4242"
                  className="sm:col-span-2"
                />
                <Field
                  label="Expiry"
                  value={form.expiry}
                  onChange={set("expiry")}
                  error={errors.expiry}
                  placeholder="MM / YY"
                />
                <Field
                  label="Security code"
                  value={form.cvc}
                  onChange={set("cvc")}
                  error={errors.cvc}
                  placeholder="CVC"
                />
                <p className="flex items-center gap-2 text-xs text-charcoal/55 sm:col-span-2">
                  <Lock size={12} strokeWidth={1.5} />
                  Sample checkout — no payment is processed and nothing is
                  stored.
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={advance}
              className="mt-9 w-full rounded-sm bg-brown py-4 text-[0.72rem] uppercase tracking-[0.2em] text-ivory transition-colors duration-500 hover:bg-olive"
            >
              {step === "payment" ? "Place Order" : "Continue"}
            </button>
          </div>

          {/* order summary */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-md bg-sand p-7">
              <h2 className="font-serif text-xl font-light text-charcoal">
                Order Summary
              </h2>
              <div className="mt-5 space-y-4">
                {lines.map((line) => (
                  <div key={line.id} className="flex justify-between gap-4 text-sm">
                    <div>
                      <p className="text-charcoal">
                        {line.product.name}
                        {line.quantity > 1 && ` × ${line.quantity}`}
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal/55">
                        {line.dial} · {line.strap} · {line.size} mm
                      </p>
                    </div>
                    <p className="shrink-0 text-charcoal">
                      {formatPrice(line.product.price * line.quantity)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex justify-between border-t border-khaki/50 pt-5">
                <span className="text-[0.72rem] uppercase tracking-[0.18em] text-charcoal/60">
                  Total
                </span>
                <span className="font-serif text-2xl text-charcoal">
                  {formatPrice(subtotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
