"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/components/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [done, setDone] = useState(false);

  return (
    <div className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-neutral-200 pb-6">
          <div className="text-xs text-[#757575]">
            <Link href="/" className="hover:text-[#67AD5C]">Home</Link> / Checkout
          </div>
          <h1 className="mt-1 text-3xl font-semibold text-[#212121] sm:text-4xl">
            Checkout
          </h1>
          <p className="mt-1.5 text-xs text-[#757575]">
            Portfolio demo checkout — no real payment is processed.
          </p>
        </div>

        {done ? (
          <div className="mt-10 border border-neutral-200 bg-[#F5F5F5] p-12 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#67AD5C]" />
            <h2 className="mt-4 text-2xl font-semibold text-[#212121]">
              Thank You for Your Order
            </h2>
            <p className="mt-2 text-sm text-[#757575]">
              Your Nordik Atelier white-glove delivery confirmation has been
              recorded (demo).
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-xs bg-[#67AD5C] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Return to Shop
            </Link>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              clearCart();
              setDone(true);
            }}
            className="mt-10 grid gap-8 lg:grid-cols-12"
          >
            <div className="space-y-4 border border-neutral-200 bg-[#F5F5F5] p-7 lg:col-span-7">
              <h2 className="text-xl font-semibold text-[#212121]">
                Shipping Details
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="First Name *" className="h-11 rounded-xs border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-[#67AD5C]" />
                <input required placeholder="Last Name *" className="h-11 rounded-xs border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-[#67AD5C]" />
              </div>
              <input required type="email" placeholder="Email Address *" className="h-11 w-full rounded-xs border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-[#67AD5C]" />
              <input required placeholder="Street Address *" className="h-11 w-full rounded-xs border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-[#67AD5C]" />
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="City *" className="h-11 rounded-xs border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-[#67AD5C]" />
                <input required placeholder="Postal Code *" className="h-11 rounded-xs border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-[#67AD5C]" />
              </div>
            </div>

            <div className="border border-neutral-200 bg-[#212121] p-7 text-white lg:col-span-5">
              <h2 className="text-xl font-semibold">Order Summary</h2>
              <div className="mt-5 space-y-3 border-b border-white/15 pb-5 text-sm">
                {items.length === 0 ? (
                  <p className="text-white/70">No items in cart (demo checkout ready).</p>
                ) : (
                  items.map((i) => (
                    <div key={i.product.id + i.finish} className="flex justify-between">
                      <span className="text-white/80">
                        {i.product.name} × {i.qty}
                      </span>
                      <span>${(i.product.price * i.qty).toLocaleString()}</span>
                    </div>
                  ))
                )}
              </div>
              <div className="mt-5 flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>${subtotal.toLocaleString()}</span>
              </div>
              <button
                type="submit"
                className="mt-7 h-11 w-full rounded-xs bg-[#67AD5C] text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#55964B]"
              >
                Place Demo Order
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
