import type { Metadata } from "next";
import { Inter, Space_Grotesk, Instrument_Serif } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getAllServiceDetails } from "@/lib/service-store";
import { connection } from "next/server";

export const instant = false;

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const accent = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-accent",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vision Clicks | Powerful Software Solutions That Scale",
  description:
    "Vision Clicks provides custom software development, enterprise applications, mobile solutions, web development and digital transformation services.",
  keywords: [
    "software development",
    "enterprise applications",
    "mobile apps",
    "web development",
    "digital transformation",
    "Vision Clicks",
  ],
  authors: [{ name: "Vision Clicks" }],
  openGraph: {
    title: "Vision Clicks | Powerful Software Solutions That Scale",
    description:
      "Custom software development, enterprise applications, mobile solutions and digital transformation services.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await connection();
  const services = await getAllServiceDetails();

  return (
      <html
        lang="en"
        suppressHydrationWarning
        data-scroll-behavior="smooth"
        className={`${inter.variable} ${display.variable} ${accent.variable} h-full scroll-smooth`}
      >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-[#f5f8ff] font-sans text-[#101828] antialiased"
      >
        <Navbar services={services} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
