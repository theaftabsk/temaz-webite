import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TEAMZ | Business Growth & Digital Transformation Partner",
  description:
    "We Don't Build Campaigns. We Build Businesses. TEAMZ helps ambitious category leaders grow faster through digital transformation, branding, high-converting custom websites, AI automation, and performance-driven marketing.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "TEAMZ | Business Growth & Digital Transformation Partner",
    description: "We Don't Build Campaigns. We Build Businesses. Engineering category leaders.",
    url: "https://teamz.agency",
    siteName: "TEAMZ Agency",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen" style={{ background: "#FFFFFF", color: "#0B0F1A", fontFamily: "'Outfit', -apple-system, sans-serif" }}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
