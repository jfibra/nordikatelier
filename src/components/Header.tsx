"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ShoppingBag,
  Menu,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  Search,
  Headphones,
  User,
  HelpCircle,
  Truck,
} from "lucide-react";
import { useCart } from "./CartContext";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Catalogue", href: "/shop" },
  { label: "Collections", href: "/categories" },
  { label: "Cart", href: "/cart" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { items, drawerOpen, setDrawerOpen, updateQty, removeItem, totalCount, subtotal } =
    useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/shop");
  };

  return (
    <>
      {/* Top Utility Bar matching The7 Elementor Shop */}
      <div className="border-b border-slate-100 bg-[#F8F9F8] text-xs text-slate-600">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <span className="flex items-center gap-1.5 font-semibold text-[#5EA853]">
            <Headphones className="h-3.5 w-3.5" />
            Hotline: +45 33 14 28 90
          </span>
          <div className="hidden items-center gap-5 sm:flex">
            <Link href="/checkout" className="flex items-center gap-1 hover:text-[#5EA853]">
              <User className="h-3.5 w-3.5 text-[#5EA853]" /> Account
            </Link>
            <Link href="/categories" className="flex items-center gap-1 hover:text-[#5EA853]">
              <HelpCircle className="h-3.5 w-3.5 text-[#5EA853]" /> Collections
            </Link>
            <Link href="/cart" className="flex items-center gap-1 hover:text-[#5EA853]">
              <Truck className="h-3.5 w-3.5 text-[#5EA853]" /> Order tracking
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Header with Inline Search Pill & Live Cart Total */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5EA853]/15 text-[#5EA853]">
                <ShoppingBag className="h-5 w-5" />
              </span>
              <span className="text-xl font-bold tracking-tight text-[#181817]">
                Nordik <span className="font-semibold text-[#5EA853]">Shop</span>
              </span>
            </Link>

            <nav className="hidden items-center gap-6 lg:flex">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-sm font-medium transition ${
                    pathname === item.href
                      ? "font-semibold text-[#5EA853]"
                      : "text-[#181817] hover:text-[#5EA853]"
                  }`}
                >
                  {item.label}
                  {pathname === item.href && (
                    <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-[#5EA853]" />
                  )}
                </Link>
              ))}
            </nav>
          </div>

          {/* Wide Pill Search Input (Signature The7 Elementor Shop Element) */}
          <form onSubmit={handleSearch} className="relative hidden max-w-md flex-1 md:block">
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search furniture, lighting, sofas..."
              className="h-10 w-full rounded-full border border-slate-200 bg-white pr-10 pl-4 text-sm text-[#181817] outline-none focus:border-[#5EA853]"
            />
            <button
              type="submit"
              aria-label="Search"
              className="absolute top-1/2 right-3.5 -translate-y-1/2 text-slate-400 hover:text-[#5EA853]"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex items-center gap-2 text-right transition hover:opacity-80"
            >
              <span className="relative flex h-9 w-9 items-center justify-center text-[#181817]">
                <ShoppingBag className="h-5.5 w-5.5" />
                <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#5EA853] px-1 text-[10px] font-bold text-white">
                  {totalCount}
                </span>
              </span>
              <span className="hidden text-xs font-bold text-[#181817] sm:inline">
                ${subtotal.toFixed(2)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
              className="rounded-md border border-slate-200 p-2 text-[#181817] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="border-t border-slate-200 bg-white px-6 py-4 lg:hidden">
            <div className="flex flex-col space-y-3">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-semibold text-[#181817]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Slide-out Cart Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <h2 className="text-lg font-bold text-[#181817]">
                Shopping Bag ({totalCount})
              </h2>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close cart"
                className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="py-16 text-center text-sm text-slate-500">
                  Your bag is currently empty.
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <div
                      key={item.product.id + item.finish}
                      className="flex gap-4 border-b border-slate-100 pb-5"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-20 w-20 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h3 className="text-sm font-semibold text-[#181817]">
                              {item.product.name}
                            </h3>
                            <p className="text-xs text-slate-500">{item.finish}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.product.id, item.finish)}
                            className="text-slate-400 hover:text-red-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-slate-200">
                            <button
                              type="button"
                              onClick={() => updateQty(item.product.id, item.finish, item.qty - 1)}
                              className="px-2.5 py-1"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-2 text-xs font-semibold">{item.qty}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(item.product.id, item.finish, item.qty + 1)}
                              className="px-2.5 py-1"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-semibold text-[#181817]">
                            ${(item.product.price * item.qty).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-slate-200 bg-slate-50 p-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600">Subtotal</span>
                  <span className="font-bold text-[#181817]">${subtotal.toLocaleString()}</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <Link
                    href="/cart"
                    onClick={() => setDrawerOpen(false)}
                    className="flex h-11 items-center justify-center rounded-full border border-[#181817] text-xs font-semibold uppercase tracking-wider text-[#181817]"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setDrawerOpen(false)}
                    className="flex h-11 items-center justify-center gap-1.5 rounded-full bg-[#5EA853] text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1E3A2F]"
                  >
                    Checkout <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
