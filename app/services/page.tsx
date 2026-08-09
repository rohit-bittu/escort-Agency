import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Services | Modelo Agency",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHeader eyebrow="What We Do" title="Services For Talent & Brands." crumb="Services" />
      <Services />
      <section className="container-px py-24 md:py-32 text-center">
        <Reveal>
          <h2 className="section-heading mb-8">
            Have A Project
            <br />
            In Mind?
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Link
            href="/contact"
            className="btn-outline border-sand bg-sand text-ink hover:bg-transparent hover:text-cream"
          >
            Start A Conversation
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
