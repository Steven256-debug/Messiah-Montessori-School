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
  title: "Messiah Montessori School",
  description: "A minimalist, trust-first web presence for a growing Montessori community in Manso-Antoakrom",
};

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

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
      </body>
    </html>
  );
}
