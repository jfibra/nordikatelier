import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Collections",
};

const COLLECTIONS = [
  {
    name: "Seating & Dining",
    desc: "Solid white-oak chairs and woven Danish paper-cord silhouettes.",
    image: "/images/prod-chair.jpg",
  },
  {
    name: "Architectural Lighting",
    desc: "Mouth-blown opal glass and brushed brass table lamps.",
    image: "/images/prod-lamp.jpg",
  },
  {
    name: "Living & Modular Sofas",
    desc: "Belgian linen sofas and solid walnut daybeds for serene spaces.",
    image: "/images/prod-sofa.jpg",
  },
];

export default function CategoriesPage() {
  return (
    <div className="bg-white py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="border-b border-neutral-200 pb-6">
          <div className="text-xs text-[#757575]">
            <Link href="/" className="hover:text-[#67AD5C]">Home</Link> / Categories
          </div>
          <h1 className="mt-1 text-3xl font-semibold text-[#212121] sm:text-4xl">
            Curated Collections
          </h1>
        </div>
        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.name}
              href="/shop"
              className="group overflow-hidden border border-neutral-200 bg-[#F5F5F5] transition hover:border-[#67AD5C]"
            >
              <div className="h-72 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="bg-white p-6">
                <h2 className="text-xl font-semibold text-[#212121] group-hover:text-[#67AD5C]">
                  {c.name}
                </h2>
                <p className="mt-2 text-sm text-[#757575]">{c.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#67AD5C]">
                  Explore Collection
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
