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

const pool = Array.from({ length: 53 }, (_, i) => `/images/Escort/model${i + 1}.jpeg`);

const names = [
  "Amelia Ross", "Noah Bennett", "Isla Moreau", "Leo Whitfield",
  "Sofia Laurent", "Elena Marchetti", "Julia Kensington", "Marco Delgado",
  "Ines Carvalho", "Oscar Lindqvist", "Camille Fontaine", "Theo Albrecht",
  "Nadia Petrov", "Lucas Ferreira", "Ava Sinclair", "Milo Andersson",
  "Freya Holt", "Gabriel Costa", "Talia Novak", "Adrian Voss",
  "Rosalind Blake", "Kenji Watanabe", "Mira Solberg", "Diego Ramos",
  "Charlotte Wren", "Felix Bergman", "Anais Dupree", "Samuel Okoro",
  "Valerie Vance", "Soren Meyer", "Eliza Thorne", "Dante Rossi",
  "Sienna Miller", "Lucian Vance", "Giselle Blanc", "Julian Sterling",
  "Aurelia Vane", "Cassian Drake", "Seraphina Cross", "Dominic Cole",
  "Celeste Beauchamp", "Matteo Bellini", "Vivienne Westwood", "Roman Kane",
  "Isabella Rios", "Sebastian Cross", "Clara Oswald", "Tristan Wilde",
  "Genevieve Lebrun", "Elias Thorne", "Odette Swann", "Xander Ford",
  "Gwen Pendelton",
];

const cats: PortfolioCategory[] = ["Editorial", "Runway", "Commercial", "Beauty"];

export const portfolioItems: PortfolioItem[] = pool.map((imagePath, i) => ({
  id: i + 1,
  name: names[i % names.length],
  category: cats[i % cats.length],
  image: imagePath,
}));

export const services = [
  {
    number: "01",
    title: "5-Star Hotel Outcalls",
    description:
      "Discreet outcall companion services to leading 5-star hotels and luxury suites across Kolkata including Park Street, Salt Lake, New Town, and Airport area.",
  },
  {
    number: "02",
    title: "VIP Companion Booking",
    description:
      "Top-rated independent companions, air hostesses, and models selected for elegance, intelligence, and charming social etiquette.",
  },
  {
    number: "03",
    title: "Dinner & Event Escorts",
    description:
      "Sophisticated companions for high-end business dinners, corporate galas, private parties, and luxury weekend staycations.",
  },
  {
    number: "04",
    title: "24/7 Discreet Concierge",
    description:
      "Our dedicated WhatsApp and phone support team is available 24/7 for fast, private, and hassle-free reservations.",
  },
];

export const stats = [
  { value: 100, suffix: "%", label: "Confidential & Private" },
  { value: 50, suffix: "+", label: "Verified Models" },
  { value: 5, suffix: "★", label: "Hotel Outcall Service" },
  { value: 24, suffix: "/7", label: "Instant WhatsApp Booking" },
];

export const testimonials = [
  {
    quote:
      "Tryst provided exceptional outcall service to my hotel in Park Street. Discretion was top priority and the companion was stunning and educated.",
    name: "Rajesh V.",
    role: "Corporate Executive, Mumbai",
  },
  {
    quote:
      "The booking process over WhatsApp was fast, private, and smooth. Easily the most reliable luxury escort agency in Kolkata.",
    name: "Vikram S.",
    role: "Business Traveler, Delhi",
  },
  {
    quote:
      "Charming companion for a corporate dinner in Salt Lake Sector V. Highly professional and effortless service.",
    name: "Amitabh K.",
    role: "Tech Entrepreneur, Bangalore",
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
