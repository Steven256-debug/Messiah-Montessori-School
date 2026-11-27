import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";
import { BRAND_CREST } from "@/lib/media";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-surface="dark"
      className="border-t border-primary-ink/15 bg-primary-deep text-primary-ink"
    >
      <div className="mms-container py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-primary-ink/15 pb-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface p-1 shadow-[var(--shadow-card)]">
                <Image
                  src={BRAND_CREST}
                  alt="Messiah Montessori School crest"
                  width={76}
                  height={76}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-primary-ink md:text-3xl">
                  Messiah Montessori
                </p>
                <p className="mt-1 font-display text-lg italic text-accent">
                  &ldquo;Nyame mma&rdquo;
                </p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-base leading-relaxed text-primary-ink/85">
              Guiding learners in Manso-Antoakrom to build character,
              independent inquiry, and academic mastery in a prepared Montessori
              community.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-primary-ink/25 text-primary-ink/85 transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 hover:text-primary-ink motion-reduce:transition-none"
                aria-label="Facebook"
                title="Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/MessiahMontessoriSchool"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-primary-ink/25 text-primary-ink/85 transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 hover:text-primary-ink motion-reduce:transition-none"
                aria-label="Instagram"
                title="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.youtube.com/results?search_query=Messiah+Montessori+School"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-primary-ink/25 text-primary-ink/85 transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 hover:text-primary-ink motion-reduce:transition-none"
                aria-label="YouTube"
                title="YouTube"
              >
                <YouTubeIcon className="h-4 w-4" />
              </a>
              <a
                href="https://www.tiktok.com/@messiah_montessori"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-primary-ink/25 text-primary-ink/85 transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 hover:text-primary-ink motion-reduce:transition-none"
                aria-label="TikTok"
                title="TikTok"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/233243763525"
                target="_blank"
                rel="noopener noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full border border-primary-ink/25 text-primary-ink/85 transition-colors duration-[var(--dur-short)] hover:border-primary-ink hover:bg-primary-ink/15 hover:text-primary-ink motion-reduce:transition-none"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-body text-sm font-semibold text-accent">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-primary-ink/85">
              <li>
                <Link
                  href="/our-story"
                  className="inline-block py-1 transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  href="/method"
                  className="inline-block py-1 transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  Montessori Method
                </Link>
              </li>
              <li>
                <Link
                  href="/programs"
                  className="inline-block py-1 transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  Programs &amp; Facilities
                </Link>
              </li>
              <li>
                <Link
                  href="/admissions"
                  className="inline-block py-1 transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  Admissions
                </Link>
              </li>
              <li>
                <Link
                  href="/staff"
                  className="inline-block py-1 transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  Our Guides
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="inline-block py-1 transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  Campus Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="inline-block py-1 transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  News &amp; Updates
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-block py-1 transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="font-body text-sm font-semibold text-accent">
              Visit Us
            </h3>
            <address className="mt-4 space-y-4 text-sm not-italic text-primary-ink/85">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>Manso-Antoakrom, Ashanti Region, Ghana</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <a
                  href="mailto:messiahms18@gmail.com"
                  className="transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                >
                  messiahms18@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:0243763525"
                    className="transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                  >
                    024 376 352 5
                  </a>
                  <a
                    href="tel:0552675206"
                    className="transition-colors duration-[var(--dur-short)] hover:text-accent motion-reduce:transition-none"
                  >
                    055 267 520 6
                  </a>
                </div>
              </div>
              <p className="text-primary-ink/75">
                Office hours: Monday to Friday, 7:30 AM to 4:00 PM
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 pt-8 text-sm text-primary-ink/75 sm:flex-row sm:items-center">
          <p>&copy; {year} Messiah Montessori School</p>
          <p>Manso-Antoakrom, Ghana</p>
        </div>
      </div>
    </footer>
  );
}
