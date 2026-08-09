"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { portfolioCategories, portfolioItems, PortfolioItem } from "@/lib/data";

type Filter = "All" | (typeof portfolioCategories)[number];

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [active, setActive] = useState<PortfolioItem | null>(null);

  const items =
    filter === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === filter);

  const openAt = (item: PortfolioItem) => setActive(item);

  const step = (dir: 1 | -1) => {
    if (!active) return;
    const idx = items.findIndex((i) => i.id === active.id);
    const next = items[(idx + dir + items.length) % items.length];
    setActive(next);
  };

  return (
    <section className="container-px pb-28 md:pb-36">
      <div className="flex flex-wrap gap-3 mb-12">
        {(["All", ...portfolioCategories] as Filter[]).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 text-xs uppercase tracking-widest2 border transition-colors duration-300 ${
              filter === cat
                ? "bg-sand text-ink border-sand"
                : "border-cream/25 text-cream/70 hover:border-sand hover:text-sand"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <LayoutGroup>
        <motion.div layout className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.button
                layout
                key={item.id}
                onClick={() => openAt(item)}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative group aspect-[3/4] overflow-hidden text-left"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/0 to-ink/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-5">
                  <p className="text-xs uppercase tracking-widest2 text-sand mb-1">
                    {item.category}
                  </p>
                  <p className="font-display text-xl">{item.name}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-ink/95 backdrop-blur-sm flex items-center justify-center p-6"
            onClick={() => setActive(null)}
          >
            <button
              className="absolute top-6 right-6 text-cream/70 hover:text-sand"
              onClick={() => setActive(null)}
              aria-label="Close"
            >
              <X size={28} />
            </button>

            <button
              className="absolute left-4 md:left-10 text-cream/70 hover:text-sand"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={34} />
            </button>

            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl aspect-[3/4]"
            >
              <Image
                src={active.image}
                alt={active.name}
                fill
                sizes="90vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/90 to-transparent p-6">
                <p className="text-xs uppercase tracking-widest2 text-sand mb-1">
                  {active.category}
                </p>
                <p className="font-display text-2xl">{active.name}</p>
              </div>
            </motion.div>

            <button
              className="absolute right-4 md:right-10 text-cream/70 hover:text-sand"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next"
            >
              <ChevronRight size={34} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
