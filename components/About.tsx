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
              Tryst is Kolkata's most trusted luxury escort agency, offering high-class
              female companions for elite gentlemen, corporate travelers, and VIP guests
              across Park Street, Salt Lake, New Town, Ballygunge, and top 5-star hotels.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-cream/70 leading-relaxed mb-10 max-w-lg">
              Every booking is handled with 100% confidentiality and prompt 5-star hotel outcall
              service, ensuring a smooth, sophisticated, and comfortable companion experience.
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