import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { journal } from "@/lib/data";

export default function Journal() {
  return (
    <section id="journal" className="container-px py-28 md:py-36 bg-cream text-ink">
      <div className="max-w-2xl mb-16">
        <Reveal>
          <p className="eyebrow text-stone mb-4">The Journal</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-heading">Latest Stories & News.</h2>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-3 gap-8 md:gap-10">
        {journal.map((post, i) => (
          <Reveal key={post.title} delay={i * 0.1}>
            <a href="#" className="group block">
              <div className="relative aspect-[4/5] overflow-hidden mb-5">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <p className="text-xs uppercase tracking-widest2 text-stone mb-2">
                {post.tag} &middot; {post.date}
              </p>
              <h3 className="font-display text-2xl flex items-start justify-between gap-2 group-hover:text-sand transition-colors">
                {post.title}
                <ArrowUpRight
                  className="shrink-0 mt-1 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  size={22}
                />
              </h3>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
