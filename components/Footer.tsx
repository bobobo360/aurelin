import Link from "next/link";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <line x1="17.5" y1="6.5" x2="17.5" y2="6.5" />
    </svg>
  );
}

const COLUMNS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Collection",
    links: [
      { label: "Watches", href: "/watches" },
      { label: "Live Consultation", href: "/consultation" },
      { label: "Auctions", href: "/auctions" },
      { label: "Account", href: "/account" },
    ],
  },
  {
    title: "House",
    links: [
      { label: "About", href: "/about" },
      { label: "Craft", href: "/craft" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Care",
    links: [
      { label: "Warranty", href: "/warranty" },
      { label: "Returns", href: "/warranty#returns" },
      { label: "Shipping", href: "/warranty#shipping" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl tracking-[0.35em]">AURELIN</p>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
              Contemporary watches engineered for comfort, detail, and the
              rhythm of modern work.
            </p>
            <a
              href="https://instagram.com/aurelin.watches"
              target="_blank"
              rel="noreferrer"
              aria-label="AURELIN on Instagram"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/70 transition-colors duration-300 hover:border-khaki hover:text-khaki"
            >
              <InstagramIcon size={16} />
            </a>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-[0.68rem] uppercase tracking-[0.22em] text-khaki">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-ivory/65 transition-colors duration-300 hover:text-ivory"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-[0.72rem] text-ivory/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 AURELIN Watch Co. All rights reserved. Sample brand site.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors duration-300 hover:text-ivory/70">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors duration-300 hover:text-ivory/70">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
