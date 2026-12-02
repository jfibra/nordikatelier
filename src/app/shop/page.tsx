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
    <div className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-neutral-200 pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="text-xs text-[#757575]">
              <Link href="/" className="hover:text-[#67AD5C]">Home</Link> / Catalogue
            </div>
            <h1 className="mt-1 text-3xl font-semibold text-[#212121] sm:text-4xl">
              Shop Catalogue
            </h1>
            <p className="mt-1.5 text-sm text-[#757575]">
              {list.length} architectural objects crafted in Denmark.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {CATS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`rounded-xs px-4 py-2 text-xs font-semibold transition ${
                  cat === c
                    ? "bg-[#67AD5C] text-white"
                    : "border border-neutral-200 bg-[#F5F5F5] text-[#212121] hover:border-[#67AD5C]"
                }`}
              >
                {c}
              </button>
            ))}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "featured" | "asc" | "desc")}
              className="rounded-xs border border-neutral-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#212121] outline-none focus:border-[#67AD5C]"
            >
              <option value="featured">Featured</option>
              <option value="asc">Price: Low → High</option>
              <option value="desc">Price: High → Low</option>
            </select>
          </div>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <div
              key={p.id}
              className="group flex flex-col justify-between border border-neutral-200 bg-white transition hover:border-[#67AD5C] hover:shadow-md"
            >
              <div>
                <Link
                  href={`/shop/${p.slug}`}
                  className="block overflow-hidden bg-[#F5F5F5]"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs text-[#757575]">{p.category}</span>
                      <h2 className="mt-0.5 font-semibold text-[#212121] group-hover:text-[#67AD5C]">
                        <Link href={`/shop/${p.slug}`}>{p.name}</Link>
                      </h2>
                    </div>
                    <span className="font-semibold text-[#212121]">
                      ${p.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5">
                    {p.finishes.map((f) => (
                      <span
                        key={f.name}
                        title={f.name}
                        className="h-3.5 w-3.5 rounded-full border border-black/15"
                        style={{ backgroundColor: f.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-5 pb-5">
                <button
                  type="button"
                  onClick={() => addToCart(p, p.finishes[0].name, 1)}
                  className="w-full rounded-xs border border-neutral-300 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#212121] transition hover:border-[#67AD5C] hover:bg-[#67AD5C] hover:text-white"
                >
                  Add to Cart — {p.finishes[0].name}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
