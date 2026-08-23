"use client";

import PageHeader from "@/components/PageHeader";
import ContactSection from "@/components/Contact";

export default function Contact() {
  return (
    <main>
      <PageHeader eyebrow="Get In Touch" title="Let's Work Together." crumb="Contact" />
      <ContactSection />
    </main>
  );
}
