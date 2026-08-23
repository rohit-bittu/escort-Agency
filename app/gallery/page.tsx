import type { Metadata } from "next";
import Gallery from "./Gallery";

export const metadata: Metadata = {
  title: "Gallery | Tryst Agency",
};

export default function Page() {
  return <Gallery />;
}
