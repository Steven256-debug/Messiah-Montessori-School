import type { Metadata } from "next";
import { Quicksand, Lora } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BackgroundBlobs } from "@/components/ui/BackgroundBlobs";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  variable: "--font-sans",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.messiahmontessorigh.com'),
  alternates: {
    canonical: './',
  },
  title: {
    default: "Messiah Montessori School | Manso-Antoakrom",
    template: "%s | Messiah Montessori School"
  },
  description: "A minimalist, trust-first web presence for a growing Montessori community in Manso-Antoakrom",
  openGraph: {
    title: "Messiah Montessori School",
    description: "A minimalist, trust-first web presence for a growing Montessori community in Manso-Antoakrom",
    url: "https://www.messiahmontessorigh.com",
    siteName: "Messiah Montessori School",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/gallery/school_group_4.jpg",
        width: 1200,
        height: 630,
        alt: "Messiah Montessori School Campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Messiah Montessori School",
    description: "A minimalist, trust-first web presence for a growing Montessori community in Manso-Antoakrom",
    images: ["/gallery/school_group_4.jpg"],
  },
};

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${quicksand.variable} ${lora.variable} font-sans antialiased min-h-screen flex flex-col relative`}>
        <BackgroundBlobs />
        <Header />
        <main className="flex-1">
          {children}
        </main>
        <WhatsAppButton />
        <ScrollToTop />
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
