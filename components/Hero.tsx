"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

const slides = [
  {
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1600&auto=format&fit=crop",
    eyebrow: "Kolkata Escort Agency",
    title: "Kolkata's Premier\nLuxury Companionship",
  },
  {
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1600&auto=format&fit=crop",
    eyebrow: "5-Star Hotel Outcalls",
    title: "Park Street & Salt Lake\nDiscreet Escort Services",
  },
  {
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1600&auto=format&fit=crop",
    eyebrow: "24/7 Verified Booking",
    title: "Unmatched Elegance\n& Total Privacy",
  },
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="relative h-screen min-h-[640px] w-full overflow-hidden">
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={slides[index].image}
            alt=""
            fill
            priority
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/60" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center container-px">
        <AnimatePresence mode="wait">
          <motion.p
            key={`eyebrow-${index}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6"
          >
            {slides[index].eyebrow}
          </motion.p>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.h1
            key={`title-${index}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl sm:text-6xl md:text-8xl leading-[1.02] whitespace-pre-line"
          >
            {slides[index].title}
          </motion.h1>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a href="/gallery" className="btn-outline">
            View Gallery
          </a>
          <a href="/contact" className="btn-outline border-sand bg-sand text-ink hover:bg-transparent hover:text-cream">
            Get In Touch
          </a>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-10 flex flex-col items-center gap-3">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-8 bg-sand" : "w-3 bg-cream/40"
                }`}
            />
          ))}
        </div>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="text-cream/70"
        >
          <ArrowDown size={18} />
        </motion.div>
      </div>
    </section>
  );
}
