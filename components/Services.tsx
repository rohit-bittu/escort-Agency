import Reveal from "./Reveal";
import { services } from "@/lib/data";
import { ArrowUpRight, ShieldCheck, Star, Calendar, Clock } from "lucide-react";
import Link from "next/link";

const icons = [Star, ShieldCheck, Calendar, Clock];

export default function Services() {
  return (
    <section
      id="services"
      className="w-full min-h-screen py-24 md:py-36 bg-cream text-ink flex flex-col justify-center"
    >
      <div className="container-px w-full">
        {/* Full-width Split Header */}
        <div className="grid lg:grid-cols-12 gap-8 md:gap-16 items-end mb-16 md:mb-20">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-stone mb-4">Our Services</p>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="section-heading text-ink">
                Premium Services Designed Around Your Experience.
              </h2>
            </Reveal>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start lg:items-end justify-between gap-6">
            <Reveal delay={0.2}>
              <p className="text-stone leading-relaxed text-base md:text-lg max-w-lg">
                We provide discreet companion booking services with an emphasis on
                professionalism, privacy, and exceptional client care across Kolkata.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <Link href="/contact" className="btn-outline border-ink text-ink hover:bg-ink hover:text-cream">
                Reserve A Companion
                <ArrowUpRight size={16} />
              </Link>
            </Reveal>
          </div>
        </div>

        {/* Full-width 4-Column Services Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={service.number} delay={index * 0.08}>
                <div className="group relative bg-stone/5 hover:bg-stone/10 border border-ink/10 p-8 md:p-10 h-full flex flex-col justify-between transition-all duration-500 rounded-sm">
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <span className="font-display text-3xl text-sand">
                        {service.number}
                      </span>
                      <Icon size={22} className="text-stone/60 group-hover:text-sand transition-colors" />
                    </div>

                    <h3 className="font-display text-2xl mb-4 group-hover:translate-x-1 transition-transform">
                      {service.title}
                    </h3>

                    <p className="text-ink/70 text-sm leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-4 border-t border-ink/10 flex items-center gap-2 text-xs uppercase tracking-widest2 text-sand opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Learn More</span>
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}