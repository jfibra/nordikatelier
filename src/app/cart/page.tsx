"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, Trash2, Tag } from "lucide-react";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const [promo, setPromo] = useState("");
  const [applied, setApplied] = useState(false);

  const discount = applied ? subtotal * 0.15 : 0;
  const shipping = subtotal >= 1500 || items.length === 0 ? 0 : 85;
  const total = subtotal - discount + shipping;

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-nordik text-5xl text-[#181817]">Shopping Bag</h1>

        {items.length === 0 ? (
          <div className="mt-10 rounded-3xl bg-[#F3F1ED] p-14 text-center">
            <p className="text-base text-[#66645F]">Your bag is empty.</p>
            <Link
              href="/shop"
              className="mt-5 inline-block rounded-full bg-[#1E3A2F] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-white"
            >
              Explore Catalog
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {items.map((item) => (
                <div
                  key={item.product.id + item.finish}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E7E4DD] p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-22 w-22 rounded-xl object-cover"
                    />
                    <div>
                      <h2 className="font-semibold text-[#181817]">
                        {item.product.name}
                      </h2>
                      <p className="text-xs text-[#66645F]">Finish: {item.finish}</p>
                      <p className="mt-1 text-sm font-medium">
                        ${item.product.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center rounded-full border border-[#E7E4DD]">
                      <button
                        type="button"
                        onClick={() => updateQty(item.product.id, item.finish, item.qty - 1)}
                        className="px-3 py-1.5"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-2 text-sm font-semibold">{item.qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.product.id, item.finish, item.qty + 1)}
                        className="px-3 py-1.5"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="w-24 text-right font-semibold">
                      ${(item.product.price * item.qty).toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id, item.finish)}
                      className="text-[#66645F] hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-[#F3F1ED] p-7 lg:col-span-4">
              <h2 className="font-nordik text-3xl text-[#181817]">Summary</h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (promo.trim().toUpperCase() === "NORDIK15") setApplied(true);
                }}
                className="mt-5 flex gap-2"
              >
                <div className="relative flex-1">
                  <Tag className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#66645F]" />
                  <input
                    type="text"
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="Code: NORDIK15"
                    className="h-10 w-full rounded-full border border-[#E0DDD5] bg-white pr-3 pl-9 text-xs outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-[#181817] px-4 text-xs font-semibold text-white"
                >
                  Apply
                </button>
              </form>
              {applied && (
                <p className="mt-2 text-xs font-medium text-[#1E3A2F]">
                  NORDIK15 applied — 15% off!
                </p>
              )}

              <dl className="mt-6 space-y-3 border-t border-[#E0DDD5] pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#66645F]">Subtotal</dt>
                  <dd className="font-semibold">${subtotal.toLocaleString()}</dd>
                </div>
                {applied && (
                  <div className="flex justify-between text-[#1E3A2F]">
                    <dt>Discount (15%)</dt>
                    <dd>-${discount.toLocaleString()}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#66645F]">White-Glove Delivery</dt>
                  <dd className="font-semibold">
                    {shipping === 0 ? "Complimentary" : `$${shipping}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#E0DDD5] pt-4 text-lg font-semibold text-[#181817]">
                  <dt>Total</dt>
                  <dd>${total.toLocaleString()}</dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="mt-7 flex h-12 w-full items-center justify-center rounded-full bg-[#1E3A2F] text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#C4785B]"
              >
                Proceed to Checkout
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
