"use client";

import PageHeader from "@/components/PageHeader";
import GallerySection from "@/components/Gallery";

export default function Gallery() {
  return (
    <main>
      <PageHeader
        eyebrow="Our Talent"
        title="The Full Gallery."
        crumb="Gallery"
      />
      <GallerySection />
    </main>
  );
}
