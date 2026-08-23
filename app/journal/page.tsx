import type { Metadata } from "next";
import Journal from "./Journal";

export const metadata: Metadata = {
  title: "Journal | Tryst Agency",
};

export default function Page() {
  return <Journal />;
}
