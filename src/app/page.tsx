import Link from "next/link";
import { ShieldCheck, RotateCcw, Headphones, Truck, ArrowRight, Mail } from "lucide-react";
import { PRODUCTS } from "@/data/products";

const HOME_CATEGORIES = [
  { name: "Seating & Dining", count: "24 pieces", image: "/images/prod-chair.jpg" },
  { name: "Architectural Lighting", count: "18 pieces", image: "/images/prod-lamp.jpg" },
  { name: "Living & Modular Sofas", count: "15 pieces", image: "/images/prod-sofa.jpg" },
];

export default function HomePage() {
  const bestsellers = [...PRODUCTS].reverse().slice(0, 3);

  return (
    <>
      {/* Exact The7 Elementor Shop Bento Hero (2/3 Main Banner + 1/3 Two Stacked Banners) */}
      <section className="bg-white">
        <div className="grid lg:grid-cols-12">
          <div className="relative min-h-[440px] overflow-hidden lg:col-span-8 lg:min-h-[520px]">
            <img
              src="/images/hero-living.jpg"
              alt="Meet our new minimalistic furniture collection"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-center p-8 sm:p-14">
              <span className="inline-block w-fit rounded-xs bg-[#67AD5C] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                New Collection
              </span>
              <h1 className="mt-4 max-w-xl text-4xl leading-tight font-semibold text-white sm:text-5xl">
                Meet our new minimalistic furniture collection
              </h1>
              <p className="mt-3 max-w-md text-sm text-white/90 sm:text-base">
                Handcrafted solid white oak, Belgian linen, and sculptural
                lighting crafted in Copenhagen.
              </p>
              <div className="mt-7">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-xs bg-[#67AD5C] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#55964B]"
                >
                  Shop Collection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <Link
              href="/shop/solvik-opal-dome-lamp"
              className="group relative flex min-h-[250px] items-center overflow-hidden border-t border-white lg:border-t-0 lg:border-l"
            >
              <img
                src="/images/prod-lamp.jpg"
                alt="Exclusive interior items"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/45" />
              <div className="relative z-10 p-7 text-white">
                <h2 className="text-2xl font-semibold">Exclusive interior items</h2>
                <p className="mt-1 text-sm text-white/90">
                  Innovative forms &amp; premium materials
                </p>
              </div>
            </Link>

            <Link
              href="/shop"
              className="group relative flex min-h-[250px] items-center overflow-hidden border-t border-white lg:border-l"
            >
              <img
                src="/images/prod-sofa.jpg"
                alt="Up to 25% OFF home decor"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#6B4A2B]/55 transition group-hover:bg-[#6B4A2B]/65" />
              <div className="relative z-10 p-7 text-white">
                <h2 className="text-2xl font-semibold">Up to 25% OFF</h2>
                <p className="mt-1 text-sm text-white/90">
                  Use code NORDIK15 for home decor &amp; seating
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Exact 4-Column Trust Bar (The7 Elementor Shop) */}
      <section className="border-b border-neutral-200 bg-white py-7">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { icon: ShieldCheck, title: "Secure payments" },
            { icon: RotateCcw, title: "30 days return period" },
            { icon: Headphones, title: "24/7 customer support" },
            { icon: Truck, title: "Flexible shipping" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <item.icon className="h-5 w-5 shrink-0 text-neutral-400" />
              <span className="text-sm font-semibold text-[#212121]">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* What's New (Centered Title matching Seven Shop) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-[#212121]">What&apos;s new</h2>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <Link
                key={p.id}
                href={`/shop/${p.slug}`}
                className="group block overflow-hidden border border-neutral-200 bg-white transition hover:border-[#67AD5C] hover:shadow-md"
              >
                <div className="relative h-72 overflow-hidden bg-[#F5F5F5]">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  {p.badge && (
                    <span className="absolute top-3 left-3 rounded-xs bg-[#67AD5C] px-2.5 py-0.5 text-[11px] font-semibold uppercase text-white">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="p-5 text-center">
                  <div className="text-xs text-[#757575]">{p.category}</div>
                  <h3 className="mt-1 text-base font-semibold text-[#212121] transition group-hover:text-[#67AD5C]">
                    {p.name}
                  </h3>
                  <div className="mt-2 flex items-baseline justify-center gap-2">
                    <span className="text-base font-semibold text-[#212121]">
                      ${p.price.toLocaleString()}
                    </span>
                    {p.oldPrice && (
                      <span className="text-xs text-neutral-400 line-through">
                        ${p.oldPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section (Seven Shop) */}
      <section className="border-t border-neutral-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-[#212121]">Categories</h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {HOME_CATEGORIES.map((c) => (
              <Link
                key={c.name}
                href="/categories"
                className="group relative flex h-64 items-end overflow-hidden bg-[#F5F5F5]"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
                <div className="relative z-10 p-6 text-white">
                  <h3 className="text-xl font-semibold">{c.name}</h3>
                  <p className="text-xs text-white/80">{c.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Signature 2-Column Split Promo Banner (Lounge Chairs + Newsletter — Seven Shop) */}
      <section className="bg-white">
        <div className="grid md:grid-cols-2">
          <Link
            href="/shop"
            className="group relative flex min-h-[320px] items-center overflow-hidden bg-[#212121] p-10 text-white lg:p-16"
          >
            <img
              src="/images/prod-chair.jpg"
              alt="Lounge chairs collection"
              className="absolute inset-0 h-full w-full object-cover opacity-50 transition duration-700 group-hover:scale-105"
            />
            <div className="relative z-10 max-w-md">
              <h2 className="text-3xl font-semibold">Lounge chairs collection</h2>
              <p className="mt-2 text-sm text-white/90">
                Innovative silhouettes &amp; solid Scandinavian oak materials
              </p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-white underline underline-offset-4">
                Explore Seating <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>

          <div className="flex min-h-[320px] flex-col justify-center bg-[#EBECEE] p-10 text-[#212121] lg:p-16">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#67AD5C]">
                <Mail className="h-4 w-4" /> Exclusive Offers
              </div>
              <h2 className="mt-2 text-3xl font-semibold">Newsletter signup</h2>
              <p className="mt-2 text-sm text-[#757575]">
                Be the first to know about our new Copenhagen arrivals and seasonal offers. Use code <strong>NORDIK15</strong> at checkout.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-block rounded-xs bg-[#67AD5C] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#55964B]"
              >
                Shop New Arrivals
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-semibold text-[#212121]">Bestsellers</h2>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-3">
            {bestsellers.map((p) => (
              <Link
                key={p.id}
                href={`/shop/${p.slug}`}
                className="group block border border-neutral-200 bg-white transition hover:border-[#67AD5C]"
              >
                <div className="h-64 overflow-hidden bg-[#F5F5F5]">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="text-base font-semibold text-[#212121] group-hover:text-[#67AD5C]">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#757575]">
                    ${p.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
