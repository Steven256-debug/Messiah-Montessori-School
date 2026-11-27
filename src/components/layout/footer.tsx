import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";

export function Footer() {
  return (
    <footer className="bg-primary text-stone-300 pt-16 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Brand Column */}
        <div className="sm:col-span-2 lg:col-span-5">
          <div className="flex items-center gap-4 mb-5">
            <div className="bg-white rounded-2xl p-1.5 shadow-xl shrink-0 flex items-center justify-center ring-1 ring-white/20">
              <Image
                src="/logo.png"
                alt="Messiah Montessori Logo"
                width={80}
                height={80}
                className="h-16 w-16 object-contain"
              />
            </div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-white font-bold tracking-tight">
                Messiah Montessori
              </h3>
              <p className="text-accent font-medium italic text-base mt-0.5">
                &ldquo;Nyame mma&rdquo;
              </p>
            </div>
          </div>
          <p className="text-stone-300/85 font-light leading-relaxed max-w-md mb-6 text-sm sm:text-base">
            Empowering learners in Manso-Antoakrom to discover their God-given
            talents and fulfill their purpose in a calm, nurturing Montessori
            community.
          </p>
          <Link
            href="/contact#tour"
            className="inline-flex items-center gap-2 rounded-full bg-accent text-primary px-5 py-2.5 text-sm font-semibold hover:bg-white hover:text-primary transition-all duration-300 shadow-md"
          >
            <span>Schedule a Campus Tour</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* School Links */}
        <div className="lg:col-span-2">
          <h4 className="font-semibold text-white mb-5 uppercase tracking-wider text-xs">
            School
          </h4>
          <ul className="space-y-3 font-light text-sm">
            <li>
              <Link href="/our-story" className="hover:text-accent transition-colors">
                Our Story
              </Link>
            </li>
            <li>
              <Link href="/method" className="hover:text-accent transition-colors">
                Montessori Method
              </Link>
            </li>
            <li>
              <Link href="/programs" className="hover:text-accent transition-colors">
                Programs &amp; Facilities
              </Link>
            </li>
            <li>
              <Link href="/staff" className="hover:text-accent transition-colors">
                Our Guides
              </Link>
            </li>
          </ul>
        </div>

        {/* Community Links */}
        <div className="lg:col-span-2">
          <h4 className="font-semibold text-white mb-5 uppercase tracking-wider text-xs">
            Community
          </h4>
          <ul className="space-y-3 font-light text-sm">
            <li>
              <Link href="/admissions" className="hover:text-accent transition-colors">
                Admissions
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-accent transition-colors">
                Campus Gallery
              </Link>
            </li>
            <li>
              <Link href="/news" className="hover:text-accent transition-colors">
                News &amp; Updates
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-accent transition-colors">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Socials */}
        <div className="lg:col-span-3">
          <h4 className="font-semibold text-white mb-5 uppercase tracking-wider text-xs">
            Visit Us
          </h4>
          <address className="not-italic space-y-3 font-light text-sm text-stone-300/90">
            <p className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <span>Manso-Antoakrom, Ashanti Region, Ghana</span>
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <a
                href="mailto:messiahms18@gmail.com"
                className="hover:text-accent transition-colors break-all"
              >
                messiahms18@gmail.com
              </a>
            </p>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-1">
                <a href="tel:0243763525" className="block hover:text-accent transition-colors">
                  024 376 352 5
                </a>
                <a href="tel:0552675206" className="block hover:text-accent transition-colors">
                  055 267 520 6
                </a>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-2.5">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-stone-200 hover:bg-accent hover:text-primary transition-all duration-200"
                title="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
                <span className="sr-only">Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/MessiahMontessoriSchool"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-stone-200 hover:bg-accent hover:text-primary transition-all duration-200"
                title="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/results?search_query=Messiah+Montessori+School"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-stone-200 hover:bg-accent hover:text-primary transition-all duration-200"
                title="YouTube"
              >
                <YouTubeIcon className="w-4 h-4" />
                <span className="sr-only">YouTube</span>
              </a>
              <a
                href="https://www.tiktok.com/@messiah_montessori"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-stone-200 hover:bg-accent hover:text-primary transition-all duration-200"
                title="TikTok"
              >
                <TikTokIcon className="w-4 h-4" />
                <span className="sr-only">TikTok</span>
              </a>
              <a
                href="https://wa.me/233243763525"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-stone-200 hover:bg-accent hover:text-primary transition-all duration-200"
                title="WhatsApp"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span className="sr-only">WhatsApp</span>
              </a>
            </div>
          </address>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 pt-7 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-stone-300/80 font-light">
        <p>
          &copy; {new Date().getFullYear()} Messiah Montessori School. All rights
          reserved.
        </p>
        <p>
          Designed with Precision by{" "}
          <span className="text-accent font-semibold tracking-wide">
            Solvatech
          </span>
          .
        </p>
      </div>
    </footer>
  );
}
