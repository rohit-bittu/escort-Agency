import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

export const viewport: Viewport = {
  themeColor: "#0D0D0D",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tryst-agency.com"),
  title: {
    default: "TRYST | Premier Kolkata Escort Agency | 5-Star Hotel Outcalls",
    template: "%s | TRYST Kolkata Escort Agency",
  },
  description:
    "Tryst is Kolkata's premier luxury escort agency offering 100% verified model companions, 5-star hotel outcall service, and total privacy across Park Street, Salt Lake, and New Town.",
  keywords: [
    "Kolkata Escort Agency",
    "Kolkata Escorts",
    "Tryst Escort Agency",
    "Park Street Escorts",
    "Salt Lake Escorts",
    "New Town Escorts",
    "5-Star Hotel Outcalls Kolkata",
    "VIP Escorts Kolkata",
  ],
  authors: [{ name: "Tryst Agency" }],
  creator: "Tryst Agency",
  openGraph: {
    title: "TRYST | Premier Kolkata Escort Agency | 5-Star Hotel Outcalls",
    description:
      "Tryst is Kolkata's premier luxury escort agency offering 100% verified model companions, 5-star hotel outcall service, and total privacy across Park Street, Salt Lake, and New Town.",
    url: "https://tryst-agency.com",
    siteName: "TRYST Kolkata Escort Agency",
    images: [
      {
        url: "/images/Escort/model1.jpeg",
        width: 1200,
        height: 630,
        alt: "TRYST Kolkata Escorts",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "TRYST | Premier Kolkata Escort Agency | 5-Star Hotel Outcalls",
    description:
      "Tryst is Kolkata's premier luxury escort agency offering 100% verified model companions, 5-star hotel outcall service, and total privacy across Park Street, Salt Lake, and New Town.",
    images: ["/images/Escort/model1.jpeg"],
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/apple-icon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans bg-ink text-cream antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
