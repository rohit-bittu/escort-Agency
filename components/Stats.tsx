import Reveal from "./Reveal";
import Counter from "./Counter";
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="relative py-28 md:py-32 bg-[url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center bg-fixed">
      <div className="absolute inset-0 bg-ink/85" />
      <div className="relative container-px grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1}>
            <Counter value={s.value} suffix={s.suffix} />
            <p className="mt-3 text-xs uppercase tracking-widest2 text-cream/60">
              {s.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
