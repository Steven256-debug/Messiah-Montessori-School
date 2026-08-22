import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Gallery | Messiah Montessori School",
  description: "A visual exploration of the prepared environments and the joy of self-directed work at Messiah Montessori School.",
};

export default function Gallery() {
  const images = [
    { src: "/gallery/school_fountain_1.jpg", alt: "Students by the fountain" },
    { src: "/gallery/school_fountain_new.jpg", alt: "Fountain view" },
    { src: "/gallery/school_mural_2.jpg", alt: "Students in front of mural" },
    { src: "/gallery/school_classroom_3.jpg", alt: "Classroom learning" },
    { src: "/gallery/school_bus_new.jpg", alt: "Our school bus" },
    { src: "/gallery/school_group_4.jpg", alt: "Group of students" },
    { src: "/gallery/school_fountain_side_5.jpg", alt: "Students near the fountain" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Inside the Classroom" 
        subtitle="A visual exploration of the prepared environment and the joy of self-directed work."
        imageUrl="/gallery/school_fountain_1.jpg"
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((img, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div className="group aspect-[4/3] rounded-xl overflow-hidden bg-stone-200 shadow-sm relative cursor-pointer">
                <Image 
                  src={img.src} 
                  alt={img.alt} 
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <span className="text-white font-serif text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{img.alt}</span>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </main>
    </div>
  );
}
