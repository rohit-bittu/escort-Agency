import Link from "next/link";
import { navLinks, socials } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-cream/10 pt-20 pb-10">
      <div className="container-px grid md:grid-cols-3 gap-12 mb-16">
        <div>
          <Link href="/" className="font-display text-3xl">
            MODEL<span className="text-sand">O.</span>
          </Link>
          <p className="text-cream/50 mt-5 max-w-xs leading-relaxed">
            A contemporary modeling agency representing runway, editorial,
            commercial and beauty talent worldwide.
          </p>
        </div>

        <div>
          <p className="eyebrow mb-5">Navigate</p>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  className="text-cream/60 hover:text-sand transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow mb-5">Follow</p>
          <ul className="space-y-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  className="text-cream/60 hover:text-sand transition-colors"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-px flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-cream/10 text-cream/40 text-sm">
        <p>&copy; {new Date().getFullYear()} Modelo Agency. All rights reserved.</p>
        <p>Built with Next.js, Tailwind & Framer Motion</p>
      </div>
    </footer>
  );
}
