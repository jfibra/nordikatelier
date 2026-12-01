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
    <div className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="font-nordik text-5xl text-[#181817]">Curated Collections</h1>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {COLLECTIONS.map((c) => (
            <Link
              key={c.name}
              href="/shop"
              className="group overflow-hidden rounded-3xl border border-[#E7E4DD] bg-[#F3F1ED]"
            >
              <div className="h-72 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h2 className="font-nordik text-3xl text-[#181817]">{c.name}</h2>
                <p className="mt-2 text-sm text-[#66645F]">{c.desc}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-[#1E3A2F]">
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
