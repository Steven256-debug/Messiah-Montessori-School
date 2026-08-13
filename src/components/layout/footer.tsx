import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-primary text-white py-16">
      <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="font-serif text-2xl font-bold mb-4">Messiah Montessori</h3>
          <p className="text-white/80 max-w-sm mb-6 text-lg">
            "Nyame Mma" &mdash; God's Gift/Grace.
          </p>
          <p className="text-white/80">
            Manso-Antoakrom<br />
            Ghana
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-accent uppercase tracking-wider text-sm">Explore</h4>
          <ul className="space-y-3 text-white/80">
            <li><Link href="/our-story" className="hover:text-white transition-colors">Our Story</Link></li>
            <li><Link href="/programs" className="hover:text-white transition-colors">Programs</Link></li>
            <li><Link href="/admissions" className="hover:text-white transition-colors">Admissions</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-accent uppercase tracking-wider text-sm">Contact</h4>
          <ul className="space-y-3 text-white/80">
            <li><a href="tel:0243763525" className="hover:text-white transition-colors">024 376 3525</a></li>
            <li><a href="tel:0552675206" className="hover:text-white transition-colors">055 267 5206</a></li>
            <li><a href="mailto:info@messiahmontessori.edu.gh" className="hover:text-white transition-colors">info@messiahmontessori.edu.gh</a></li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 mt-16 pt-8 border-t border-white/10 text-center md:text-left text-white/60 text-sm flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} Messiah Montessori School. All rights reserved.</p>
        <p>Built with purpose.</p>
      </div>
    </footer>
  );
}
