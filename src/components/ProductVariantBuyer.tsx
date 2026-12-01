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
        <div className="text-xs font-semibold uppercase tracking-widest text-[#66645F]">
          Finish: <span className="text-[#181817]">{finish}</span>
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          {product.finishes.map((f) => (
            <button
              key={f.name}
              type="button"
              onClick={() => setFinish(f.name)}
              className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition ${
                finish === f.name
                  ? "border-[#1E3A2F] bg-[#1E3A2F]/5 text-[#181817]"
                  : "border-[#E7E4DD] text-[#66645F] hover:border-[#181817]"
              }`}
            >
              <span
                className="h-4 w-4 rounded-full border border-black/15"
                style={{ backgroundColor: f.hex }}
              />
              {f.name}
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <div className="flex items-center rounded-full border border-[#E7E4DD] bg-[#F3F1ED]">
          <button
            type="button"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-4 py-3"
            aria-label="Decrease"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center text-sm font-semibold">{qty}</span>
          <button
            type="button"
            onClick={() => setQty((q) => q + 1)}
            className="px-4 py-3"
            aria-label="Increase"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product, finish, qty)}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1E3A2F] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#C4785B]"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to Bag — ${(product.price * qty).toLocaleString()}
        </button>
      </div>
    </div>
  );
}
