"use client";

import { useRef, useState } from "react";
import { Search, Star } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES } from "@/lib/menu-data";
import { gsap, useGSAP } from "@/lib/gsap";

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("Hot Coffee");
  const [searchQuery, setSearchQuery] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = searchQuery ? true : item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  useGSAP(
    () => {
      if (!listRef.current) return;
      gsap.fromTo(
        ".menu-item",
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.04, ease: "power2.out" }
      );
    },
    { dependencies: [activeCategory, searchQuery], scope: listRef }
  );

  return (
    <section id="menu" className="px-6 py-20">
      <div className="mb-2">
        <span className="mb-3 block font-pixel text-[10px] uppercase tracking-widest text-accent">
          Fuel Up
        </span>
        <h2 className="text-3xl font-display font-bold leading-tight">
          Cafe <span className="text-primary">Menu</span>
        </h2>
      </div>
      <p className="mb-8 text-sm text-muted">
        Coffee, tea &amp; snacks to keep your table going all night.
      </p>

      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="text"
          placeholder="Search the menu..."
          className="h-12 w-full rounded-xl border-none bg-white/5 pl-12 pr-4 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-accent"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="no-scrollbar mb-6 flex gap-2 overflow-x-auto">
        {MENU_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all ${
              activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-white/5 text-foreground"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div ref={listRef} className="flex flex-col gap-2">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="menu-item flex items-center justify-between rounded-2xl bg-white/5 px-5 py-4"
          >
            <div className="flex flex-col">
              <span className="font-display text-base">{item.name}</span>
              {item.isSignature && (
                <span className="mt-0.5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-accent">
                  <Star className="h-2.5 w-2.5 fill-accent" /> Signature
                </span>
              )}
            </div>
            <span className="font-medium text-accent">{item.price} EGP</span>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="rounded-2xl bg-white/5 py-16 text-center">
            <p className="text-muted">No items found.</p>
          </div>
        )}
      </div>
    </section>
  );
}
