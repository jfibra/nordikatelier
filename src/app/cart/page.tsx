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
    <div className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-neutral-200 pb-6">
          <div className="text-xs text-[#757575]">
            <Link href="/" className="hover:text-[#67AD5C]">Home</Link> / Shopping Cart
          </div>
          <h1 className="mt-1 text-3xl font-semibold text-[#212121] sm:text-4xl">
            Shopping Cart
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="mt-10 border border-neutral-200 bg-[#F5F5F5] p-14 text-center">
            <p className="text-base text-[#757575]">Your cart is empty.</p>
            <Link
              href="/shop"
              className="mt-5 inline-block rounded-xs bg-[#67AD5C] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#55964B]"
            >
              Explore Catalogue
            </Link>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-8">
              {items.map((item) => (
                <div
                  key={item.product.id + item.finish}
                  className="flex flex-col justify-between gap-4 border border-neutral-200 p-5 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="h-20 w-20 object-cover"
                    />
                    <div>
                      <h2 className="font-semibold text-[#212121]">
                        {item.product.name}
                      </h2>
                      <p className="text-xs text-[#757575]">Finish: {item.finish}</p>
                      <p className="mt-1 text-sm font-medium text-[#212121]">
                        ${item.product.price.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-neutral-300">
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
                    <span className="w-24 text-right font-semibold text-[#212121]">
                      ${(item.product.price * item.qty).toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(item.product.id, item.finish)}
                      className="text-neutral-400 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-neutral-200 bg-[#F5F5F5] p-7 lg:col-span-4">
              <h2 className="text-xl font-semibold text-[#212121]">Order Summary</h2>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (promo.trim().toUpperCase() === "NORDIK15") setApplied(true);
                }}
                className="mt-5 flex gap-2"
              >
                <div className="relative flex-1">
                  <Tag className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="Code: NORDIK15"
                    className="h-10 w-full rounded-xs border border-neutral-300 bg-white pr-3 pl-9 text-xs outline-none focus:border-[#67AD5C]"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-xs bg-[#212121] px-4 text-xs font-semibold text-white hover:bg-[#67AD5C]"
                >
                  Apply
                </button>
              </form>
              {applied && (
                <p className="mt-2 text-xs font-semibold text-[#67AD5C]">
                  NORDIK15 applied — 15% off!
                </p>
              )}

              <dl className="mt-6 space-y-3 border-t border-neutral-200 pt-5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#757575]">Subtotal</dt>
                  <dd className="font-semibold text-[#212121]">${subtotal.toLocaleString()}</dd>
                </div>
                {applied && (
                  <div className="flex justify-between text-[#67AD5C]">
                    <dt>Discount (15%)</dt>
                    <dd>-${discount.toLocaleString()}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-[#757575]">White-Glove Delivery</dt>
                  <dd className="font-semibold text-[#212121]">
                    {shipping === 0 ? "Complimentary" : `$${shipping}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-neutral-200 pt-4 text-lg font-semibold text-[#212121]">
                  <dt>Total</dt>
                  <dd>${total.toLocaleString()}</dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="mt-7 flex h-11 w-full items-center justify-center rounded-xs bg-[#67AD5C] text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#55964B]"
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
