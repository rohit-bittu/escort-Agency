import type { Metadata } from "next";
import About from "./About";

export const metadata: Metadata = {
  title: "About | Tryst Agency",
};

export default function Page() {
  return <About />;
}
