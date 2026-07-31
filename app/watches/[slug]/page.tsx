import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetail from "@/components/ProductDetail";
import InfoAccordion from "@/components/InfoAccordion";
import ProductCard from "@/components/ProductCard";
import FadeIn from "@/components/FadeIn";
import { getProduct, products } from "@/data/products";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Watch Not Found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  return (
    <div className="bg-soft-white pb-24 pt-28 md:pt-32">
      <ProductDetail product={product} />

      {/* information */}
      <section className="mx-auto mt-8 grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-2 lg:gap-20">
        <FadeIn>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
            The Reference
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-charcoal">
            In Detail
          </h2>
          <div className="mt-8">
            <InfoAccordion
              items={[
                { title: "Design", content: product.story.design },
                { title: "Comfort", content: product.story.comfort },
                { title: "Movement", content: product.story.movement },
                { title: "Materials", content: product.story.materials },
                {
                  title: "Warranty",
                  content:
                    "Every AURELIN is covered by a 3-year international warranty on the movement and case, with a complimentary first service check at two years.",
                },
                {
                  title: "Shipping & Returns",
                  content:
                    "Insured express delivery, 2–5 business days, signature on receipt. Thirty days to return in unworn condition for a full refund — details under Warranty & Returns.",
                },
              ]}
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <p className="text-[0.68rem] uppercase tracking-[0.24em] text-olive">
            Specifications
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light text-charcoal">
            Dimensions & Build
          </h2>
          <dl className="mt-8 divide-y divide-khaki-light/50 border-y border-khaki-light/50">
            {product.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-baseline justify-between gap-6 py-3.5"
              >
                <dt className="text-[0.7rem] uppercase tracking-[0.14em] text-charcoal/55">
                  {spec.label}
                </dt>
                <dd className="text-right text-sm text-charcoal">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </section>

      {/* related */}
      <section className="mx-auto mt-24 max-w-7xl px-5 md:px-8">
        <FadeIn>
          <h2 className="font-serif text-3xl font-light text-charcoal">
            Continue Exploring
          </h2>
        </FadeIn>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p, i) => (
            <FadeIn key={p.slug} delay={0.08 * i}>
              <ProductCard product={p} />
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
