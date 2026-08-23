import type { Metadata } from "next";
import Contact from "./Contact";

export const metadata: Metadata = {
  title: "Contact | Tryst Agency",
};

export default function Page() {
  return <Contact />;
}
