import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { portfolioItems } from "@/lib/data";

export default function PortfolioTeaser() {
  const items = portfolioItems.slice(0, 6);

  return (
    <section className="container-px py-28 md:py-36">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
        <div>
          <Reveal>
            <p className="eyebrow mb-4">Kolkata Models</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="section-heading">Featured Companions</h2>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <Link href="/gallery" className="btn-outline">
            View Full Gallery
            <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.06}>
            <Link
              href="/gallery"
              className="relative group aspect-[3/4] overflow-hidden block"
            >
              <Image
                src={item.image}
                alt="Featured companion"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
