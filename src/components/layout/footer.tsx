import Link from 'next/link';
import { Mail } from "lucide-react";
import { FacebookIcon, InstagramIcon, YouTubeIcon, TikTokIcon, WhatsAppIcon } from "@/components/SocialIcons";

export function Footer() {
  return (
    <footer className="bg-primary text-stone-300 py-16 border-t border-primary-900">
      <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-8">
        
        <div className="md:col-span-2">
          <div className="flex items-center gap-5 mb-6">
            <div className="bg-white rounded-2xl p-1.5 shadow-xl shrink-0 flex items-center justify-center">
              <img src="/logo.png" alt="Messiah Montessori Logo" width={88} height={88} className="h-20 w-auto object-contain" />
            </div>
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-white mb-1">Messiah Montessori</h3>
              <p className="text-accent font-medium italic text-lg">&quot;Nyame mma&quot;</p>
            </div>
          </div>
          <p className="text-stone-400 font-light leading-relaxed max-w-sm mb-6">
            Empowering learners to discover their God-given talents and fulfill them in a conducive learning environment.
          </p>
        </div>
        
        <div>
          <h3 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Navigation</h3>
          <ul className="space-y-3 font-light">
            <li><Link href="/our-story" className="hover:text-accent transition-colors">Our Story</Link></li>
            <li><Link href="/programs" className="hover:text-accent transition-colors">Programs</Link></li>
            <li><Link href="/admissions" className="hover:text-accent transition-colors">Admissions</Link></li>
            <li><Link href="/news" className="hover:text-accent transition-colors">News & Updates</Link></li>
            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact Us</Link></li>
          </ul>
        </div>
        
        <div>
          <h3 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Visit Us</h3>
          <address className="not-italic space-y-3 font-light text-stone-400">
            <p>Manso-Antoakrom<br/>Ghana</p>
            <p className="pt-2">
              <a href="mailto:messiahms18@gmail.com" className="flex items-center hover:text-accent transition-colors mt-1">
                <Mail className="w-4 h-4 mr-2" /> messiahms18@gmail.com
              </a>
              <a href="tel:0243763525" className="block hover:text-accent transition-colors mt-2">024 376 352 5</a>
              <a href="tel:0552675206" className="block hover:text-accent transition-colors mt-1">055 267 520 6</a>
            </p>
            <div className="pt-4 flex gap-4">
              <a href="https://www.facebook.com/search/top?q=Messiah%20Montessori%20School" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors" title="Facebook">
                <FacebookIcon className="w-5 h-5" />
                <span className="sr-only">Facebook</span>
              </a>
              <a href="https://www.instagram.com/MessiahMontessoriSchool" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors" title="Instagram">
                <InstagramIcon className="w-5 h-5" />
                <span className="sr-only">Instagram</span>
              </a>
              <a href="https://www.youtube.com/results?search_query=Messiah+Montessori+School" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors" title="YouTube">
                <YouTubeIcon className="w-5 h-5" />
                <span className="sr-only">YouTube</span>
              </a>
              <a href="https://www.tiktok.com/@messiah_montessori" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors" title="TikTok">
                <TikTokIcon className="w-5 h-5" />
                <span className="sr-only">TikTok</span>
              </a>
              <a href="https://wa.me/233243763525" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-accent transition-colors" title="WhatsApp">
                <WhatsAppIcon className="w-5 h-5" />
                <span className="sr-only">WhatsApp</span>
              </a>
            </div>
          </address>
        </div>

      </div>
      
      <div className="container mx-auto px-4 lg:px-8 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-sm text-stone-500 font-light">
        <p>&copy; {new Date().getFullYear()} Messiah Montessori School. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Designed with precision.</p>
      </div>
    </footer>
  );
}
