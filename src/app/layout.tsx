import type { Metadata } from "next";
import { Quicksand, Lora } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { BackgroundBlobs } from "@/components/ui/BackgroundBlobs";
import { Toaster } from "sonner";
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
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://www.messiahmontessori.com'),
  title: {
    default: "Messiah Montessori School | Manso-Antoakrom",
    template: "%s | Messiah Montessori School"
  },
  description: "A premium, faith-based Montessori community in Manso-Antoakrom offering Creche, Nursery, Primary, and JHS education.",
  openGraph: {
    title: "Messiah Montessori School | Manso-Antoakrom",
    description: "A premium, faith-based Montessori community in Manso-Antoakrom offering Creche, Nursery, Primary, and JHS education.",
    url: "/",
    siteName: "Messiah Montessori School",
    locale: "en_GH",
    type: "website",
    images: [
      {
        url: "/gallery/school_fountain_new.jpg",
        width: 1200,
        height: 630,
        alt: "Messiah Montessori School Campus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Messiah Montessori School",
    description: "Empowering learners to discover their God-given talents and fulfill their purpose.",
    images: ["/gallery/school_fountain_new.jpg"],
  },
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
        <Toaster position="bottom-right" toastOptions={{ style: { background: 'white', color: '#1a1a1a', border: '1px solid #f5f5f4' } }} />
      </body>
    </html>
  );
}
