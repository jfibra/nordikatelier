"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PRODUCTS, type Product } from "@/data/products";
import { useCart } from "@/components/CartContext";

const CATS: Array<"All" | Product["category"]> = ["All", "Seating", "Lighting", "Living"];

export default function ShopPage() {
  const { addToCart } = useCart();
  const [cat, setCat] = useState<"All" | Product["category"]>("All");
  const [sort, setSort] = useState<"featured" | "asc" | "desc">("featured");

  const list = PRODUCTS.filter((p) => cat === "All" || p.category === cat).sort((a, b) => {
    if (sort === "asc") return a.price - b.price;
    if (sort === "desc") return b.price - a.price;
    return 0;
  });

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E7E4DD] pb-8 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-nordik text-5xl text-[#181817]">Shop Catalog</h1>
            <p className="mt-2 text-sm text-[#66645F]">
              {list.length} architectural objects crafted in Denmark.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                  cat === c
                    ? "bg-[#1E3A2F] text-white"
                    : "bg-[#F3F1ED] text-[#181817] hover:bg-[#E7E4DD]"
                }`}
              >
                {c}
              </button>
            ))}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "featured" | "asc" | "desc")}
              className="rounded-full border border-[#E7E4DD] bg-white px-4 py-2 text-xs font-semibold outline-none"
            >
              <option value="featured">Featured</option>
              <option value="asc">Price: Low → High</option>
              <option value="desc">Price: High → Low</option>
            </select>
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <div key={p.id} className="group flex flex-col justify-between">
              <div>
                <Link
                  href={`/shop/${p.slug}`}
                  className="block overflow-hidden rounded-2xl bg-[#F3F1ED]"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="mt-4 flex items-start justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#66645F]">
                      {p.category}
                    </span>
                    <h2 className="font-semibold text-[#181817]">
                      <Link href={`/shop/${p.slug}`}>{p.name}</Link>
                    </h2>
                  </div>
                  <span className="font-semibold text-[#181817]">
                    ${p.price.toLocaleString()}
                  </span>
                </div>
                <div className="mt-2.5 flex items-center gap-1.5">
                  {p.finishes.map((f) => (
                    <span
                      key={f.name}
                      title={f.name}
                      className="h-4 w-4 rounded-full border border-black/15"
                      style={{ backgroundColor: f.hex }}
                    />
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => addToCart(p, p.finishes[0].name, 1)}
                className="mt-4 w-full rounded-full border border-[#181817] py-2.5 text-xs font-semibold uppercase tracking-widest text-[#181817] transition hover:bg-[#1E3A2F] hover:border-[#1E3A2F] hover:text-white"
              >
                Quick Add — {p.finishes[0].name}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
