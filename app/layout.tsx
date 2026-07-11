import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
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
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased text-brand-dark">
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
