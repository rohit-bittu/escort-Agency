"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import Reveal from "./Reveal";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(
      () => setIndex((i) => (i + 1) % testimonials.length),
      6000
    );
    return () => clearInterval(t);
  }, []);

  return (
    <section className="container-px py-28 md:py-36 text-center">
      <Reveal>
        <Quote className="mx-auto mb-8 text-sand" size={36} />
      </Reveal>

      <div className="max-w-3xl mx-auto min-h-[200px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-display text-2xl md:text-4xl leading-snug mb-8">
              &ldquo;{testimonials[index].quote}&rdquo;
            </p>
            <p className="text-sand text-sm uppercase tracking-widest2">
              {testimonials[index].name}
            </p>
            <p className="text-cream/50 text-sm mt-1">
              {testimonials[index].role}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-center gap-2 mt-10">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Testimonial ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-8 bg-sand" : "w-3 bg-cream/25"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
