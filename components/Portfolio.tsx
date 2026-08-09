"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import Reveal from "./Reveal";
import { portfolioCategories, portfolioItems } from "@/lib/data";

type Filter = "All" | (typeof portfolioCategories)[number];

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All");

  const items =
    filter === "All"
      ? portfolioItems
      : portfolioItems.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="container-px py-28 md:py-36">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">Our Talent</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-heading">Portfolio</h2>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="flex flex-wrap gap-3">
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
        </Reveal>
      </div>

      <LayoutGroup>
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative group aspect-[3/4] overflow-hidden"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/0 to-ink/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-5">
                  <p className="text-xs uppercase tracking-widest2 text-sand mb-1">
                    {item.category}
                  </p>
                  <p className="font-display text-xl">{item.name}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>
    </section>
  );
}
