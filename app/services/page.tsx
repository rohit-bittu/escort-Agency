import type { Metadata } from "next";
import Services from "./Services";

export const metadata: Metadata = {
  title: "Services | Tryst Agency",
};

export default function Page() {
  return <Services />;
}
