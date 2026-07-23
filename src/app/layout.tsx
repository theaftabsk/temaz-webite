import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "TEAMZ | Business Growth & Digital Transformation Partner",
  description:
    "We Don't Build Campaigns. We Build Businesses. TEAMZ helps ambitious category leaders grow faster through digital transformation, branding, high-converting custom websites, AI automation, and performance-driven marketing.",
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
      <body className="antialiased bg-background-custom text-body-custom min-h-screen">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
