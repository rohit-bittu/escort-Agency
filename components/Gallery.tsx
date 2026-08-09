"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Loader2 } from "lucide-react";
import { portfolioItems, PortfolioItem } from "@/lib/data";

const BATCH_SIZE = 12;

export default function Gallery() {
  const [visibleCount, setVisibleCount] = useState<number>(BATCH_SIZE);
  const [active, setActive] = useState<PortfolioItem | null>(null);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  const visibleItems = portfolioItems.slice(0, visibleCount);
  const hasMore = visibleCount < portfolioItems.length;

  const loadMore = useCallback(() => {
    if (isLoadingMore || !hasMore) return;
    setIsLoadingMore(true);
    setTimeout(() => {
      setVisibleCount((prev) => Math.min(prev + BATCH_SIZE, portfolioItems.length));
      setIsLoadingMore(false);
    }, 300);
  }, [isLoadingMore, hasMore]);

  useEffect(() => {
    const target = loaderRef.current;
    if (!target || !hasMore) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          loadMore();
        }
      },
      { threshold: 0.1, rootMargin: "200px" }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  const openAt = (item: PortfolioItem) => setActive(item);

  const step = (dir: 1 | -1) => {
    if (!active) return;
    const idx = portfolioItems.findIndex((i) => i.id === active.id);
    const next = portfolioItems[(idx + dir + portfolioItems.length) % portfolioItems.length];
    setActive(next);
  };

  return (
    <section className="container-px pb-28 md:pb-36">
      <LayoutGroup>
        <motion.div layout className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item) => (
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
                  alt="Gallery image"
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      {/* Infinite Scroll Trigger & Loading Indicator */}
      <div ref={loaderRef} className="py-12 flex justify-center items-center text-cream/60">
        {hasMore ? (
          <div className="flex items-center gap-3 text-xs uppercase tracking-widest2 text-sand">
            <Loader2 className="animate-spin text-sand" size={18} />
            <span>Loading more models...</span>
          </div>
        ) : (
          <p className="text-xs uppercase tracking-widest2 text-sand/60">
            Showing all {portfolioItems.length} models
          </p>
        )}
      </div>

      {/* Lightbox Modal */}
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
                alt="Gallery preview"
                fill
                sizes="90vw"
                className="object-cover"
              />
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
