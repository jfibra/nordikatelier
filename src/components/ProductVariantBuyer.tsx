"use client";

import React, { useState } from "react";
import { Plus, Minus, ShoppingBag } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "./CartContext";

export function ProductVariantBuyer({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [finish, setFinish] = useState(product.finishes[0].name);
  const [qty, setQty] = useState(1);

  return (
    <div className="mt-7 space-y-6">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-[#757575]">
          Finish: <span className="text-[#212121]">{finish}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {product.finishes.map((f) => (
            <button
              key={f.name}
              type="button"
              onClick={() => setFinish(f.name)}
              className={`flex items-center gap-2 rounded-xs border px-3.5 py-2 text-xs font-medium transition ${
                finish === f.name
                  ? "border-[#67AD5C] bg-[#67AD5C]/10 text-[#212121]"
                  : "border-neutral-300 text-[#757575] hover:border-[#212121]"
              }`}
            >
              <span
                className="h-3.5 w-3.5 rounded-full border border-black/15"
                style={{ backgroundColor: f.hex }}
              />
              {f.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-xs border border-neutral-300 bg-[#F5F5F5]">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-4 py-3 text-[#212121]"
            aria-label="Decrease"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center text-sm font-semibold text-[#212121]">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            className="px-4 py-3 text-[#212121]"
            aria-label="Increase"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product, finish, qty)}
          className="flex flex-1 items-center justify-center gap-2 rounded-xs bg-[#67AD5C] px-8 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#55964B]"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to Cart — ${(product.price * qty).toLocaleString()}
        </button>
      </div>
    </div>
  );
}
