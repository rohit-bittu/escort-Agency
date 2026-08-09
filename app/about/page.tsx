import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";

export const metadata: Metadata = {
  title: "About | Modelo Agency",
};

const timeline = [
  { year: "2008", text: "Modelo founded in Paris with a roster of 12 models." },
  { year: "2013", text: "Opened our first international office and signed our first global campaign." },
  { year: "2019", text: "Launched our digital-first casting platform for faster bookings." },
  { year: "2026", text: "Representing 240+ models across editorial, runway, commercial and beauty." },
];

export default function AboutPage() {
  return (
    <main>
      <PageHeader eyebrow="About The Agency" title="Crafted On Character." crumb="About" />

      <section className="container-px pb-28 md:pb-32">
        <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-center">
          <Reveal className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1200&auto=format&fit=crop"
                alt="Model portrait"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-6 md:-right-10 bg-sand text-ink px-8 py-6 max-w-[220px]">
              <p className="font-display text-4xl">18+</p>
              <p className="text-xs uppercase tracking-widest2 mt-1">
                Years shaping the industry
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="eyebrow mb-4">Our Story</p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="section-heading mb-8">
                A Modern Agency,
                <br />
                Built On Craft.
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-cream/70 leading-relaxed mb-6 max-w-lg">
                Modelo represents a curated roster of runway, editorial and
                commercial talent. We pair sharp scouting instincts with
                hands-on career development, connecting our models with the
                brands and photographers who define contemporary fashion.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="text-cream/70 leading-relaxed max-w-lg">
                From first test shoot to global campaign, our team manages
                every detail so our talent can focus on the work. We believe
                in long relationships built on trust, transparency and craft
                &mdash; with clients and with the people we represent.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="container-px pb-28 md:pb-32">
        <Reveal>
          <p className="eyebrow mb-4">Our Journey</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="section-heading mb-14">Milestones Along The Way.</h2>
        </Reveal>

        <div className="grid md:grid-cols-4 gap-8">
          {timeline.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.1}>
              <div className="border-t border-cream/15 pt-6">
                <p className="font-display text-3xl text-sand mb-3">{t.year}</p>
                <p className="text-cream/70 leading-relaxed">{t.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Stats />
      <Testimonials />
    </main>
  );
}
