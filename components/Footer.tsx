import Link from "next/link";
import { navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 pt-16 md:pt-20 pb-10 md:pb-12 bg-ink">
      <div className="container-px flex flex-col items-center text-center mb-10 md:mb-14">
        {/* Brand Logo */}
        <Link href="/" className="font-display text-3xl sm:text-4xl md:text-5xl tracking-wider text-cream mb-4 hover:opacity-90 transition-opacity">
          TRYS<span className="text-sand">T.</span>
        </Link>

        {/* Short Tagline */}
        <p className="text-cream/50 max-w-md text-xs sm:text-sm leading-relaxed mb-8 md:mb-10 px-4">
          A contemporary luxury agency representing elite talent worldwide with distinction and discretion.
        </p>

        {/* Horizontal Navigation Links */}
        <nav className="flex flex-wrap justify-center items-center gap-4 sm:gap-8 md:gap-10 text-[11px] sm:text-xs uppercase tracking-widest2">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-cream/70 hover:text-sand transition-colors duration-300 py-1 px-2"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      {/* Bottom Bar */}
      <div className="container-px pt-6 md:pt-8 border-t border-cream/10 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4 text-cream/40 text-[11px] sm:text-xs uppercase tracking-widest2">
        <p>&copy; {new Date().getFullYear()} Tryst Agency. All rights reserved.</p>

        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
          <Link href="/terms" className="hover:text-sand transition-colors py-1">
            Terms &amp; Conditions
          </Link>
          <span className="text-cream/20 hidden sm:inline">&bull;</span>
          <Link href="/privacy" className="hover:text-sand transition-colors py-1">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
