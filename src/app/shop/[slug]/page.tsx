import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductVariantBuyer } from "@/components/ProductVariantBuyer";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  return { title: product ? product.name : "Object" };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/shop"
          className="mb-8 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#66645F] hover:text-[#181817]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalog
        </Link>

        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="overflow-hidden rounded-3xl bg-[#F3F1ED] lg:col-span-7">
            <img
              src={product.image}
              alt={product.name}
              className="h-[460px] w-full object-cover sm:h-[560px]"
            />
          </div>

          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C4785B]">
              {product.category}
            </span>
            <h1 className="mt-2 font-nordik text-4xl text-[#181817] sm:text-5xl">
              {product.name}
            </h1>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#181817]">
                ${product.price.toLocaleString()}
              </span>
              {product.oldPrice && (
                <span className="text-base text-[#66645F] line-through">
                  ${product.oldPrice.toLocaleString()}
                </span>
              )}
            </div>
            <p className="mt-5 text-sm leading-relaxed text-[#66645F]">
              {product.description}
            </p>

            <ProductVariantBuyer product={product} />

            <dl className="mt-9 space-y-3 border-t border-[#E7E4DD] pt-6 text-sm">
              <div className="flex justify-between">
                <dt className="text-[#66645F]">Dimensions</dt>
                <dd className="font-medium text-[#181817]">{product.dimensions}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#66645F]">Materials</dt>
                <dd className="font-medium text-[#181817]">{product.material}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
