import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact | Modelo Agency",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader eyebrow="Get In Touch" title="Let's Work Together." crumb="Contact" />
      <Contact />
    </main>
  );
}
