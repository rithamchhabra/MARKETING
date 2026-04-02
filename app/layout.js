import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import StickyCTA from "@/components/StickyCTA";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "MarketingNiti | Premium Digital Marketing Agency",
  description: "MarketingNiti helps businesses scale with data-driven marketing, SEO, and premium technology solutions.",
  icons: {
    icon: "/favicon.jpg",
    shortcut: "/favicon.jpg",
    apple: "/favicon.jpg",
  },
};

import FloatingCTA from "@/components/FloatingCTA";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${outfit.variable}`}>
        {children}
        <FloatingCTA />
        <WhatsAppButton />
      </body>
    </html>
  );
}
