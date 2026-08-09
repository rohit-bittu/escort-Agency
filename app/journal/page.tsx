import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Journal from "@/components/Journal";

export const metadata: Metadata = {
  title: "Journal | Modelo Agency",
};

export default function JournalPage() {
  return (
    <main>
      <PageHeader eyebrow="The Journal" title="Stories & News." crumb="Journal" />
      <Journal />
    </main>
  );
}
