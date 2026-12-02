"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, CheckCircle2 } from "lucide-react";

export function Footer() {
  const [signedUp, setSignedUp] = useState(false);

  return (
    <footer className="border-t border-neutral-200 bg-[#F5F5F5] text-[#757575]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <span className="text-xl font-bold text-[#212121]">
              Nordik <span className="font-normal text-[#67AD5C]">Shop</span>
            </span>
            <p className="mt-3 text-sm leading-relaxed">
              Heirloom Scandinavian furniture, sculptural lighting, and natural
              materials crafted in Copenhagen.
            </p>
            <p className="mt-3 text-xs text-neutral-500">
              Bredgade 45, 1260 København K
            </p>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-[#67AD5C]">About</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/categories" className="hover:text-[#212121]">Collections</Link></li>
              <li><Link href="/shop" className="hover:text-[#212121]">Design Studio</Link></li>
              <li><Link href="/shop" className="hover:text-[#212121]">Sustainability</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-[#67AD5C]">Customer info</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/cart" className="hover:text-[#212121]">Shopping Bag</Link></li>
              <li><Link href="/checkout" className="hover:text-[#212121]">Checkout</Link></li>
              <li><Link href="/shop" className="hover:text-[#212121]">Shipping &amp; Returns</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-sm font-semibold text-[#67AD5C]">Catalogue</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/shop" className="hover:text-[#212121]">Seating</Link></li>
              <li><Link href="/shop" className="hover:text-[#212121]">Lighting</Link></li>
              <li><Link href="/shop" className="hover:text-[#212121]">Living Room</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-[#212121]">
              <Mail className="h-4 w-4 text-[#67AD5C]" />
              Newsletter signup
            </h4>
            <p className="mt-2 text-xs leading-relaxed">
              Be the first to know about our new arrivals and exclusive offers!
            </p>
            {signedUp ? (
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-[#67AD5C]">
                <CheckCircle2 className="h-4 w-4" />
                Subscribed! Use code NORDIK15.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSignedUp(true);
                }}
                className="mt-3 space-y-2"
              >
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="h-9 w-full rounded-xs border border-neutral-300 bg-white px-3 text-xs text-[#212121] outline-none focus:border-[#67AD5C]"
                />
                <button
                  type="submit"
                  className="h-9 w-full rounded-xs bg-[#67AD5C] text-xs font-semibold text-white transition hover:bg-[#55964B]"
                >
                  Sign me up!
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-200 bg-[#EFEFEF]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-neutral-500 sm:flex-row sm:px-6 lg:px-8">
          <span>© 2026 Nordik Atelier (Portfolio Demo). All rights reserved.</span>
          <div className="flex items-center gap-2 text-[11px] font-semibold">
            <span className="rounded-xs border border-neutral-300 bg-white px-2 py-0.5">VISA</span>
            <span className="rounded-xs border border-neutral-300 bg-white px-2 py-0.5">MC</span>
            <span className="rounded-xs border border-neutral-300 bg-white px-2 py-0.5">AMEX</span>
            <span className="rounded-xs border border-neutral-300 bg-white px-2 py-0.5">PayPal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
