import type { Metadata } from "next";
import Privacy from "./Privacy";

export const metadata: Metadata = {
  title: "Privacy Policy | Tryst Agency",
};

export default function Page() {
  return <Privacy />;
}
