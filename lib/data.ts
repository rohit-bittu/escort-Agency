export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Services", href: "/services" },
  // { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

export const socials = [
  { label: "Instagram", href: "#" },
  { label: "Twitter", href: "#" },
  { label: "Pinterest", href: "#" },
  { label: "Behance", href: "#" },
];

export type PortfolioCategory =
  | "Editorial"
  | "Runway"
  | "Commercial"
  | "Beauty";

export interface PortfolioItem {
  id: number;
  name: string;
  category: PortfolioCategory;
  image: string;
}

export const portfolioCategories: PortfolioCategory[] = [
  "Editorial",
  "Runway",
  "Commercial",
  "Beauty",
];

const pool = [
  "/images/model.png",
  "/images/model2.jpeg",
  "/images/model3.jpeg",
  "/images/model4.jpeg",
  "/images/model5.jpeg",
  "/images/model6.jpeg",
  "/images/model7.jpeg",
  "/images/model8.jpeg",
  "/images/model9.jpeg",
  "/images/model10.jpeg",
];

const names = [
  "Amelia Ross", "Noah Bennett", "Isla Moreau", "Leo Whitfield",
  "Sofia Laurent", "Elena Marchetti", "Julia Kensington", "Marco Delgado",
  "Ines Carvalho", "Oscar Lindqvist", "Camille Fontaine", "Theo Albrecht",
  "Nadia Petrov", "Lucas Ferreira", "Ava Sinclair", "Milo Andersson",
  "Freya Holt", "Gabriel Costa", "Talia Novak", "Adrian Voss",
  "Rosalind Blake", "Kenji Watanabe", "Mira Solberg", "Diego Ramos",
  "Charlotte Wren", "Felix Bergman", "Anais Dupree", "Samuel Okoro",
];

const cats: PortfolioCategory[] = ["Editorial", "Runway", "Commercial", "Beauty"];

export const portfolioItems: PortfolioItem[] = names.map((name, i) => ({
  id: i + 1,
  name,
  category: cats[i % cats.length],
  image: `${pool[i % pool.length]}?q=80&w=1200&auto=format&fit=crop&sig=${i}`,
}));

export const services = [
  {
    number: "01",
    title: "Private Bookings",
    description:
      "Discreet booking services with personalized arrangements and complete confidentiality.",
  },
  {
    number: "02",
    title: "Elite Companions",
    description:
      "Professionally presented companions selected for elegance, confidence, and exceptional social etiquette.",
  },
  {
    number: "03",
    title: "Luxury Experience",
    description:
      "Tailored experiences designed around your preferences, ensuring comfort, privacy, and premium service.",
  },
  {
    number: "04",
    title: "24/7 Concierge",
    description:
      "Our dedicated support team is available around the clock to assist with inquiries and reservations.",
  },
];
export const stats = [
  { value: 18, suffix: "+", label: "Years of Experience" },
  { value: 240, suffix: "+", label: "Models Represented" },
  { value: 60, suffix: "+", label: "Global Brand Partners" },
  { value: 1200, suffix: "+", label: "Campaigns Delivered" },
];

export const testimonials = [
  {
    quote:
      "Modelo placed our campaign faces in record time without ever compromising on quality. Their eye for casting is unmatched.",
    name: "Claire Dubois",
    role: "Creative Director, Maison Noir",
  },
  {
    quote:
      "Professional, fast and genuinely invested in getting the right look for our brand. The team feels like an extension of ours.",
    name: "Daniel Reyes",
    role: "Marketing Lead, Verve Studio",
  },
  {
    quote:
      "From first casting call to final delivery, Modelo made the entire production effortless. We keep coming back season after season.",
    name: "Hana Kobayashi",
    role: "Producer, Atlas Editorial",
  },
];

export const journal = [
  {
    title: "Behind the Scenes of Paris Fashion Week",
    date: "June 14, 2026",
    tag: "Runway",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Building a Portfolio That Books Jobs",
    date: "May 29, 2026",
    tag: "Advice",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    title: "Inside Our Spring Campaign Shoot",
    date: "May 02, 2026",
    tag: "Campaign",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=1200&auto=format&fit=crop",
  },
];
