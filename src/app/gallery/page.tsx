import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | Messiah Montessori School",
  description: "A visual exploration of the prepared environments and the joy of self-directed work at Messiah Montessori School.",
};

export default function Gallery() {
  const images = [
    { src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=800&auto=format&fit=crop", alt: "Focused work" },
    { src: "https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?q=80&w=800&auto=format&fit=crop", alt: "Arts and expression" },
    { src: "https://images.unsplash.com/photo-1576669801775-ff43c5bc079a?q=80&w=800&auto=format&fit=crop", alt: "Sensorial materials" },
    { src: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=800&auto=format&fit=crop", alt: "Outdoor play" },
    { src: "https://images.unsplash.com/photo-1532012197267-da84d127e765?q=80&w=800&auto=format&fit=crop", alt: "Reading area" },
    { src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop", alt: "Classroom instruction" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Inside the Classroom" 
        subtitle="A visual exploration of the prepared environment and the joy of self-directed work."
        imageUrl="https://images.unsplash.com/photo-1588075592446-265fd1e6e76f?q=80&w=2000&auto=format&fit=crop"
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="group aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 shadow-sm relative">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-500" />
              </div>
            </FadeIn>
          ))}
        </div>
      </main>
    </div>
  );
}
