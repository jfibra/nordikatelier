"use client";

import React from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "./CartContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <article className="group flex flex-col justify-between border border-neutral-200 bg-white transition hover:border-[#67AD5C] hover:shadow-md">
      <div>
        <Link
          href={`/shop/${product.slug}`}
          className="relative block overflow-hidden bg-[#F5F5F5]"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-72 w-full object-cover transition duration-700 group-hover:scale-105"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 rounded-xs bg-[#67AD5C] px-2.5 py-0.5 text-[11px] font-semibold uppercase text-white">
              {product.badge}
            </span>
          )}
        </Link>

        <div className="p-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs text-[#757575]">{product.category}</span>
              <h3 className="mt-0.5 text-base font-semibold text-[#212121] group-hover:text-[#67AD5C]">
                <Link href={`/shop/${product.slug}`}>{product.name}</Link>
              </h3>
            </div>
            <div className="text-right">
              <span className="text-base font-semibold text-[#212121]">
                ${product.price.toLocaleString()}
              </span>
              {product.oldPrice && (
                <div className="text-xs text-neutral-400 line-through">
                  ${product.oldPrice.toLocaleString()}
                </div>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center gap-1.5">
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
      </div>

      <div className="px-5 pb-5">
        <button
          type="button"
          onClick={() => addToCart(product, product.finishes[0].name, 1)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xs border border-neutral-300 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#212121] transition hover:border-[#67AD5C] hover:bg-[#67AD5C] hover:text-white"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          Add to Cart
        </button>
      </div>
    </article>
  );
}
