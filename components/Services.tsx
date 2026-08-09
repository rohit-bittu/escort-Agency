import Reveal from "./Reveal";
import { services } from "@/lib/data";

export default function Services() {
  return (
    <section
      id="services"
      className="container-px py-28 md:py-36 bg-cream text-ink"
    >
      <div className="max-w-2xl mb-16">
        <Reveal>
          <p className="eyebrow text-stone mb-4">Our Services</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="section-heading">
            Premium Services Designed
            <br />
            Around Your Experience.
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mt-6 text-stone leading-relaxed max-w-xl">
            We provide discreet companion booking services with an emphasis on
            professionalism, privacy, and exceptional client care. Every
            reservation is handled with attention to detail for a seamless and
            comfortable experience.
          </p>
        </Reveal>
      </div>

      <div className="grid md:grid-cols-2 gap-x-14">
        {services.map((service, index) => (
          <Reveal key={service.number} delay={index * 0.08}>
            <div className="group border-t border-ink/10 py-10 flex gap-8 items-start">
              <span className="font-display text-2xl text-stone/50 group-hover:text-sand transition-colors">
                {service.number}
              </span>

              <div>
                <h3 className="font-display text-2xl md:text-3xl mb-3 group-hover:translate-x-1 transition-transform">
                  {service.title}
                </h3>

                <p className="text-ink/60 leading-relaxed max-w-md">
                  {service.description}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}