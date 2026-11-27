"use client";

import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const message = encodeURIComponent(
    "Hello Messiah Montessori! I would like to make an inquiry."
  );
  const phoneNumber = "233243763525";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-6 right-6 z-[var(--z-sticky)] grid h-12 w-12 place-items-center rounded-full bg-whatsapp text-primary-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-whatsapp-hover active:translate-y-0 motion-reduce:transition-none"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg border border-rule bg-surface px-3 py-1.5 text-sm font-semibold text-ink opacity-0 shadow-[var(--shadow-card)] transition-opacity duration-[var(--dur-micro)] group-hover:opacity-100 group-hover:delay-[850ms] group-focus-visible:opacity-100 group-focus-visible:delay-0 sm:block motion-reduce:transition-none">
        Chat with us
      </span>
    </a>
  );
}
