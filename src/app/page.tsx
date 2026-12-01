import Link from "next/link";
import { ShieldCheck, RotateCcw, Headphones, Truck, ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";

export default function HomePage() {
  return (
    <>
      {/* Exact The7 Elementor Shop Bento Hero (2/3 Main Slideshow + 1/3 Two Stacked Banners) */}
      <section className="bg-white">
        <div className="grid lg:grid-cols-12">
          {/* Left 2/3 Hero Banner */}
          <div className="relative min-h-[460px] overflow-hidden lg:col-span-8 lg:min-h-[540px]">
            <img
              src="/images/hero-living.jpg"
              alt="Meet our new minimalistic furniture collection"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
            <div className="relative z-10 flex h-full flex-col justify-center p-8 sm:p-14">
              <span className="inline-block w-fit rounded bg-[#5EA853] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                New Collection
              </span>
              <h1 className="mt-4 max-w-xl text-4xl leading-tight font-bold text-white sm:text-5xl">
                Meet our new minimalistic furniture collection
              </h1>
              <p className="mt-3 max-w-md text-sm text-white/90 sm:text-base">
                Handcrafted solid white oak, Belgian linen, and sculptural
                lighting crafted in Copenhagen.
              </p>
              <div className="mt-7">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5EA853] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#1E3A2F]"
                >
                  Shop Collection <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 1/3 Two Stacked Promo Banners */}
          <div className="grid sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
            <Link
              href="/shop/solvik-opal-dome-lamp"
              className="group relative flex min-h-[260px] items-center overflow-hidden border-t border-white lg:border-t-0 lg:border-l"
            >
              <img
                src="/images/prod-lamp.jpg"
                alt="Exclusive interior items"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/35 transition group-hover:bg-black/45" />
              <div className="relative z-10 p-7 text-white">
                <h2 className="text-2xl font-bold">Exclusive interior items</h2>
                <p className="mt-1 text-sm text-white/90">
                  Innovative forms &amp; premium materials
                </p>
              </div>
            </Link>

            <Link
              href="/shop"
              className="group relative flex min-h-[260px] items-center overflow-hidden border-t border-white lg:border-l"
            >
              <img
                src="/images/prod-sofa.jpg"
                alt="Up to 25% OFF home decor"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#6B4A2B]/55 transition group-hover:bg-[#6B4A2B]/65" />
              <div className="relative z-10 p-7 text-white">
                <h2 className="text-2xl font-bold">Up to 25% OFF</h2>
                <p className="mt-1 text-sm text-white/90">
                  Use code NORDIK15 for home decor &amp; seating
                </p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Exact 4-Column Trust Bar (The7 Elementor Shop) */}
      <section className="border-b border-slate-200 bg-white py-8">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
          {[
            { icon: ShieldCheck, title: "Secure payments" },
            { icon: RotateCcw, title: "30 days return period" },
            { icon: Headphones, title: "24/7 customer support" },
            { icon: Truck, title: "Flexible shipping" },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <item.icon className="h-6 w-6 shrink-0 text-slate-400" />
              <span className="text-sm font-semibold text-[#181817]">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* What's New / Featured Products */}
      <section className="bg-white py-18 lg:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-[#181817]">What&apos;s new</h2>
              <p className="mt-1 text-sm text-slate-500">
                Minimalist Danish furniture &amp; lighting
              </p>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold text-[#5EA853] hover:underline"
            >
              View all products →
            </Link>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <Link
                key={p.id}
                href={`/shop/${p.slug}`}
                className="group block overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:shadow-lg"
              >
                <div className="relative h-72 overflow-hidden bg-[#F3F1ED]">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  {p.badge && (
                    <span className="absolute top-3 left-3 rounded bg-[#5EA853] px-2.5 py-0.5 text-[11px] font-bold uppercase text-white">
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500">{p.category}</div>
                  <h3 className="mt-1 text-base font-semibold text-[#181817] group-hover:text-[#5EA853]">
                    {p.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-base font-bold text-[#181817]">
                      ${p.price.toLocaleString()}
                    </span>
                    {p.oldPrice && (
                      <span className="text-xs text-slate-400 line-through">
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
    </>
  );
}
