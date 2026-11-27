import type { Metadata } from "next";
import { Figtree, Lora } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ScrollMotionProvider } from "@/components/motion/ScrollMotionProvider";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.messiahmontessorigh.com"),
  alternates: {
    canonical: "./",
  },
  title: {
    default: "Messiah Montessori School | Manso-Antoakrom",
    template: "%s | Messiah Montessori School",
  },
  description:
    "A nurturing, prepared-environment Montessori school in Manso-Antoakrom offering Creche, Nursery, Primary, and JHS with Day and Boarding options.",
  openGraph: {
    title: "Messiah Montessori School",
    description:
      "A nurturing Montessori community in Manso-Antoakrom offering Creche, Nursery, Primary, and JHS with Day and Boarding options.",
    url: "https://www.messiahmontessorigh.com",
    siteName: "Messiah Montessori School",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/media/school-students-campus.webp",
        width: 1200,
        height: 630,
        alt: "Messiah Montessori School Campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Messiah Montessori School",
    description:
      "A nurturing Montessori community in Manso-Antoakrom offering Creche, Nursery, Primary, and JHS.",
    images: ["/media/school-students-campus.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${figtree.variable} ${lora.variable} flex min-h-dvh flex-col bg-paper font-body text-ink antialiased`}
      >
        <a className="mms-skip" href="#main">
          Skip to content
        </a>
        <ScrollMotionProvider />
        <Header />
        <main id="main" className="flex-1">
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
