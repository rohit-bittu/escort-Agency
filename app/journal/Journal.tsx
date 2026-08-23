"use client";

import PageHeader from "@/components/PageHeader";
import JournalSection from "@/components/Journal";

export default function Journal() {
  return (
    <main>
      <PageHeader eyebrow="The Journal" title="Stories & News." crumb="Journal" />
      <JournalSection />
    </main>
  );
}
