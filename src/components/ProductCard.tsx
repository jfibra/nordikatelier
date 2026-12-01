"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "./CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col justify-between">
      <div>
        <Link
          href={`/shop/${product.slug}`}
          className="relative block overflow-hidden rounded-2xl bg-[#F3F1ED]"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-80 w-full object-cover transition duration-700 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#181817]">
              {product.badge}
            </span>
          )}
        </Link>

        <div className="mt-4 flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[#66645F]">
              {product.category}
            </span>
            <h3 className="mt-0.5 text-base font-semibold text-[#181817] group-hover:text-[#1E3A2F]">
              <Link href={`/shop/${product.slug}`}>{product.name}</Link>
            </h3>
          </div>
          <div className="text-right">
            <span className="text-base font-semibold text-[#181817]">
              ${product.price.toLocaleString()}
            </span>
            {product.oldPrice && (
              <div className="text-xs text-[#66645F] line-through">
                ${product.oldPrice.toLocaleString()}
              </div>
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5">
          {product.finishes.map((f) => (
            <span
              key={f.name}
              title={f.name}
              className="h-3.5 w-3.5 rounded-full border border-black/15"
              style={{ backgroundColor: f.hex }}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => addToCart(product, product.finishes[0].name, 1)}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#181817]/20 py-2.5 text-xs font-semibold uppercase tracking-widest text-[#181817] transition hover:border-[#1E3A2F] hover:bg-[#1E3A2F] hover:text-white"
      >
        <ShoppingBag className="h-3.5 w-3.5" />
        Quick Add
      </button>
    </article>
  );
}
