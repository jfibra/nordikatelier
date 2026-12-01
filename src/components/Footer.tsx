import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-[#E7E4DE] bg-[#F3F1ED] text-[#66645F]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <span className="font-nordik text-3xl text-[#191918]">
              Nordik <span className="italic text-[#1E3A2F]">Atelier</span>
            </span>
            <p className="mt-4 max-w-sm text-sm leading-relaxed">
              Heirloom Scandinavian furniture, sculptural lighting, and natural
              materials crafted in Copenhagen and shipped worldwide.
            </p>
            <p className="mt-4 text-xs text-[#8A8781]">
              Portfolio demo store — fictional products and simulated checkout.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#191918]">
              Shop
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/shop" className="hover:text-[#1E3A2F]">All Pieces</Link></li>
              <li><Link href="/categories" className="hover:text-[#1E3A2F]">Categories</Link></li>
              <li><Link href="/cart" className="hover:text-[#1E3A2F]">Shopping Bag</Link></li>
              <li><Link href="/checkout" className="hover:text-[#1E3A2F]">Checkout</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#191918]">
              Showroom
            </h4>
            <p className="mt-4 text-sm">Bredgade 45, 1260 København K</p>
            <p className="mt-1 text-sm">hello@nordik-atelier.demo</p>
          </div>
        </div>
        <div className="mt-12 border-t border-[#E7E4DE] pt-6 text-xs">
          © 2026 Nordik Atelier (Demo Portfolio). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
