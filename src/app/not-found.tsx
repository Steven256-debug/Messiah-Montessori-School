"use client";

import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] px-4 text-center">
      <FadeIn className="max-w-md w-full mx-auto flex flex-col items-center">
        <div className="w-24 h-24 relative mb-8">
          <Image src="/logo.png" alt="Messiah Montessori Logo" fill className="object-contain opacity-50 grayscale" />
        </div>
        <h1 className="text-6xl font-serif text-primary font-bold mb-4">404</h1>
        <h2 className="text-2xl font-serif text-primary mb-4">Page Not Found</h2>
        <p className="text-stone-500 mb-8 font-light">
          It looks like the page you are looking for does not exist or has been moved.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center justify-center px-8 py-3 bg-accent text-white font-medium rounded-full hover:bg-accent/90 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Return Home
        </Link>
      </FadeIn>
    </div>
  );
}
