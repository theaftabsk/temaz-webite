import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.teamz.in"),
  title: {
    default: "TEAMZ | Digital Product Development — Custom Software, UI/UX Design & App Development",
    template: "%s | TEAMZ",
  },
  description:
    "TEAMZ turns business requirements into custom software, intuitive UI/UX experiences, and mobile applications. We Understand. We Design. We Develop.",
  keywords: [
    "Custom Software Development Company",
    "Custom Software Development Services",
    "Business Software Development",
    "Web Application Development",
    "UI UX Design Company",
    "UI UX Design Services",
    "Mobile App Development Company",
    "TEAMZ",
  ],
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    title: "TEAMZ | Ideas to Digital Reality",
    description:
      "We turn business requirements into useful software, intuitive digital experiences, and mobile applications.",
    url: "https://www.teamz.in",
    siteName: "TEAMZ",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TEAMZ",
    url: "https://www.teamz.in",
    email: "info@teamz.in",
    telephone: "+91-88104-18647",
    description:
      "Digital product development company specialising in Custom Software Development, UI/UX Design, and App Development.",
    sameAs: ["https://www.teamz.in"],
  };

  return (
    <html lang="en" className={`${inter.variable} ${manrope.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-white text-[#10233E]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
