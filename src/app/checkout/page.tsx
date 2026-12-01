"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/components/CartContext";

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const [done, setDone] = useState(false);

  return (
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-nordik text-5xl text-[#181817]">Checkout</h1>
        <p className="mt-2 text-xs text-[#66645F]">
          Portfolio demo checkout — no real payment is processed.
        </p>

        {done ? (
          <div className="mt-10 rounded-3xl bg-[#F3F1ED] p-12 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#1E3A2F]" />
            <h2 className="mt-4 font-nordik text-3xl text-[#181817]">
              Thank You for Your Order
            </h2>
            <p className="mt-2 text-sm text-[#66645F]">
              Your Nordik Atelier white-glove delivery confirmation has been
              recorded (demo).
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-[#1E3A2F] px-7 py-3 text-xs font-semibold uppercase tracking-widest text-white"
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
            className="mt-10 grid gap-10 lg:grid-cols-12"
          >
            <div className="space-y-4 rounded-3xl bg-[#F3F1ED] p-7 lg:col-span-7">
              <h2 className="font-nordik text-3xl text-[#181817]">
                Shipping Details
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="First Name *" className="h-11 rounded-xl border border-[#E0DDD5] bg-white px-4 text-sm outline-none" />
                <input required placeholder="Last Name *" className="h-11 rounded-xl border border-[#E0DDD5] bg-white px-4 text-sm outline-none" />
              </div>
              <input required type="email" placeholder="Email Address *" className="h-11 w-full rounded-xl border border-[#E0DDD5] bg-white px-4 text-sm outline-none" />
              <input required placeholder="Street Address *" className="h-11 w-full rounded-xl border border-[#E0DDD5] bg-white px-4 text-sm outline-none" />
              <div className="grid gap-4 sm:grid-cols-2">
                <input required placeholder="City *" className="h-11 rounded-xl border border-[#E0DDD5] bg-white px-4 text-sm outline-none" />
                <input required placeholder="Postal Code *" className="h-11 rounded-xl border border-[#E0DDD5] bg-white px-4 text-sm outline-none" />
              </div>
            </div>

            <div className="rounded-3xl bg-[#1E3A2F] p-7 text-white lg:col-span-5">
              <h2 className="font-nordik text-3xl">Order Summary</h2>
              <div className="mt-5 space-y-3 border-b border-white/15 pb-5 text-sm">
                {items.length === 0 ? (
                  <p className="text-white/70">No items in bag (demo checkout ready).</p>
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
                className="mt-7 h-12 w-full rounded-full bg-[#C4785B] text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-white hover:text-[#1E3A2F]"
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
