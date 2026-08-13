import Link from 'next/link';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur-md border-b border-foreground/5">
      <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {/* Text-based logo for now */}
          <span className="font-serif text-xl md:text-2xl font-bold text-primary">
            Messiah Montessori
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 font-medium text-foreground/80">
          <Link href="/our-story" className="hover:text-primary transition-colors">Our Story</Link>
          <Link href="/programs" className="hover:text-primary transition-colors">Programs</Link>
          <Link href="/admissions" className="hover:text-primary transition-colors">Admissions</Link>
          <Link href="/news" className="hover:text-primary transition-colors">News</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link 
            href="/contact#tour"
            className="hidden md:inline-flex bg-accent text-white px-6 py-2.5 rounded-full font-medium hover:bg-accent/90 transition-colors"
          >
            Book a Tour
          </Link>
          {/* Mobile Menu Button placeholder */}
          <button className="md:hidden p-2 text-foreground" aria-label="Menu">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    </header>
  );
}
