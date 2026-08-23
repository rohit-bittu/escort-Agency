import Reveal from "./Reveal";
import Counter from "./Counter";
import { stats } from "@/lib/data";

export default function Stats() {
  return (
    <section className="relative py-28 md:py-32 bg-[url('https://c4.wallpaperflare.com/wallpaper/821/503/731/bikini-4k-hd-wallpaper-preview.jpg')] bg-cover bg-center bg-fixed">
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
