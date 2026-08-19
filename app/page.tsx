import Link from "next/link";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Services from "@/components/Services";
import PortfolioTeaser from "@/components/PortfolioTeaser";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <About />
      <Services />
      <PortfolioTeaser />
      <Stats />
      <Testimonials />

      <section className="container-px pb-28 md:pb-36 text-center">
        <Reveal>
          <h2 className="section-heading mb-8">
            Ready To Get Started
            <br />
            With Tryst?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/contact"
            className="btn-outline border-sand bg-sand text-ink hover:bg-transparent hover:text-cream"
          >
            Book Our Agency
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
