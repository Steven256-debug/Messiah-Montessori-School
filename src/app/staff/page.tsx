import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Guides | Messiah Montessori School",
  description: "Meet the highly trained professionals and Montessori guides dedicated to observing and serving your child.",
};

export default function Staff() {
  const staffMembers = [
    {
      name: "Dr. Sarah Jenkins",
      role: "Head of School",
      credentials: "AMI Primary Diploma, Ph.D. Early Childhood Ed.",
      bio: "Sarah brings over two decades of Montessori leadership. Her vision ensures the authenticity of our prepared environments.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "David Mensah",
      role: "Primary Lead Guide",
      credentials: "AMI Primary Diploma",
      bio: "David's calm demeanor and deep respect for the child's natural pace make his classroom a haven for deep concentration.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Grace Osei",
      role: "Toddler Lead Guide",
      credentials: "AMI Assistants to Infancy Diploma",
      bio: "Grace is a specialist in language acquisition and motor development for children under three. She is deeply passionate about partnering with parents.",
      image: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98c?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Our Guides" 
        subtitle="Highly trained professionals dedicated to observing and serving the child."
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <FadeIn className="text-center max-w-3xl mx-auto mb-20">
          <p className="text-xl text-foreground/80 font-light leading-relaxed">
            In a Montessori environment, the teacher is known as a &quot;Guide&quot;. Their role is not to impart knowledge from the front of the room, but rather to meticulously prepare the environment, keenly observe each child, and connect them with the right materials at the exact right moment in their development.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {staffMembers.map((member, idx) => (
            <FadeIn key={idx} delay={idx * 0.15}>
              <div className="group bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden text-center p-10 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                <div className="w-40 h-40 mx-auto rounded-full overflow-hidden bg-stone-200 mb-6 ring-4 ring-background shadow-inner">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-1">{member.name}</h3>
                <p className="text-accent font-medium mb-1">{member.role}</p>
                <p className="text-xs text-stone-400 font-mono tracking-wider uppercase mb-6">{member.credentials}</p>
                <p className="text-foreground/70 font-light leading-relaxed">{member.bio}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </main>
    </div>
  );
}
