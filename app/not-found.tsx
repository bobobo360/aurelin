import Link from "next/link";
import WatchIllustration from "@/components/WatchIllustration";

export default function NotFound() {
  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <div className="mx-auto max-w-xl px-5 text-center md:px-8">
        <div className="mx-auto w-40 opacity-80">
          <WatchIllustration
            dial="#DDD3BF"
            strap="#A89877"
            view="front"
            className="h-auto w-full"
          />
        </div>
        <p className="mt-6 text-[0.68rem] uppercase tracking-[0.24em] text-olive">404</p>
        <h1 className="mt-3 font-serif text-4xl font-light text-charcoal">
          This hour doesn&rsquo;t exist.
        </h1>
        <p className="mt-4 leading-relaxed text-charcoal/70">
          The page you&rsquo;re looking for has moved on. The collection, however, is
          exactly where you left it.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="rounded-sm bg-brown px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-ivory transition-colors duration-500 hover:bg-olive"
          >
            Return Home
          </Link>
          <Link
            href="/watches"
            className="rounded-sm border border-brown/40 px-7 py-3.5 text-[0.7rem] uppercase tracking-[0.18em] text-brown transition-colors duration-500 hover:border-brown"
          >
            Explore Watches
          </Link>
        </div>
      </div>
    </div>
  );
}
