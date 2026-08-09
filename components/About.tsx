import Image from "next/image";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="container-px py-28 md:py-36">
      <div className="grid md:grid-cols-2 gap-14 md:gap-20 items-center">
        <Reveal className="relative">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
            <Image
              src="/images/model.png"
              alt="Luxury companion"
              fill
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-8 -right-6 md:-right-10 bg-sand text-ink px-8 py-6 max-w-[220px]">
            <p className="font-display text-4xl">100%</p>
            <p className="text-xs uppercase tracking-widest2 mt-1">
              Private & Confidential
            </p>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="eyebrow mb-4">About Us</p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 className="section-heading mb-8">
              Kolkata's Premier
              <br />
              Luxury Escort Agency.
            </h2>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="text-cream/70 leading-relaxed mb-6 max-w-lg">
              We offer a premium companion booking service for adults seeking refined
              social company for dinners, events, travel, and exclusive occasions. Our
              focus is on professionalism, discretion, privacy, and personalized client
              experiences.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-cream/70 leading-relaxed mb-10 max-w-lg">
              Every booking is handled with complete confidentiality, ensuring a seamless
              experience from inquiry to reservation. Our commitment is to exceptional
              service, respect, and client satisfaction.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <a href="#services" className="btn-outline">
              Explore Services
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}