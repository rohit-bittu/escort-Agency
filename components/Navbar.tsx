"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/data";

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* HEAT WAVE ALERT BANNER */}
      <AnimatePresence>
        {bannerOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed top-0 left-0 right-0 z-[70] overflow-hidden bg-cream"
          >
            <div className="relative container-px flex items-center justify-center py-3">
              <div className="flex flex-wrap items-center justify-center gap-3 text-center">
                <span className="font-display text-2xl md:text-3xl tracking-wide text-ink">
                  HEAT WAVE{" "}
                  <motion.span
                    className="text-red-600"
                    animate={{ opacity: [1, 0.25, 1] }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    ALERT!
                  </motion.span>
                </span>

                <span className="hidden md:block h-6 w-px bg-ink/30" />

                <span className="text-xs md:text-sm font-semibold uppercase tracking-wide leading-tight">
                  <span className="text-ink">Temperatures soar again, </span>
                  <span className="text-red-600">record highs expected!</span>
                </span>
              </div>

              <button
                onClick={() => setBannerOpen(false)}
                aria-label="Close alert"
                className="absolute right-4 md:right-6 text-ink hover:text-red-600 transition-colors"
              >
                <X size={22} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVBAR — offset dynamically based on banner state */}
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-ink/90 backdrop-blur-md py-4" : "bg-ink py-7"
          }`}
        style={{ top: bannerOpen ? "var(--banner-h, 52px)" : 0 }}
      >
        <div className="container-px flex items-center justify-between">
          <Link href="/" className="font-display text-2xl tracking-wide text-cream">
                  TRYS<span className="text-sand">T.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative text-xs uppercase tracking-widest2 transition-colors ${active ? "text-sand" : "text-cream/80 hover:text-sand"
                    }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-2 left-0 right-0 h-px bg-sand"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <Link href="/contact" className="hidden md:inline-flex btn-outline">
            Book Us
          </Link>

          <button
            className="md:hidden text-cream"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={26} />
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[60] bg-ink flex flex-col"
            >
              <div className="container-px flex items-center justify-between py-7">
                <span className="font-display text-2xl text-cream">
                        TRYS<span className="text-sand">T.</span>
                </span>
                <button onClick={() => setMenuOpen(false)} aria-label="Close menu">
                  <X size={26} className="text-cream" />
                </button>
              </div>
              <div className="flex flex-1 flex-col items-center justify-center gap-8">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08 * i }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="font-display text-4xl text-cream hover:text-sand transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* spacer so page content isn't hidden under the fixed header */}
      <div style={{ height: bannerOpen ? "calc(var(--banner-h, 52px) + 88px)" : "88px" }} />
    </>
  );
}