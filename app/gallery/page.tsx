import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Gallery from "@/components/Gallery";

export const metadata: Metadata = {
  title: "Gallery | Modelo Agency",
};

export default function GalleryPage() {
  return (
    <main>
      <PageHeader
        eyebrow="Our Talent"
        title="The Full Gallery."
        crumb="Gallery"
      />
      <Gallery />
    </main>
  );
}
