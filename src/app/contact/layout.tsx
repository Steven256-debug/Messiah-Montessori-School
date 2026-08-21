import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Messiah Montessori School",
  description: "Get in touch with Messiah Montessori School in Manso-Antoakrom to schedule an observation or ask questions about our programs.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
