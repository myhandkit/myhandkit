import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdSlot from "@/components/AdSlot";

const displayFont = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "700"],
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const monoFont = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://myhandkit.com"),
  title: {
    default: "MyHandKit - Free Online Tools & Calculators",
    template: "%s | MyHandKit",
  },
  description:
    "Free, fast online tools and calculators: tip calculator, age calculator, word counter, password generator, percentage calculator, and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${displayFont.variable} ${bodyFont.variable} ${monoFont.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased text-ink">
        <Header />

        {/* Top banner ad - shown on every page */}
        <div className="px-4 pt-4">
          <AdSlot variant="banner" />
        </div>

        <main className="flex-1">{children}</main>

        {/* Bottom banner ad - shown on every page */}
        <div className="px-4 pb-4">
          <AdSlot variant="banner" />
        </div>

        <Footer />
      </body>
    </html>
  );
}
