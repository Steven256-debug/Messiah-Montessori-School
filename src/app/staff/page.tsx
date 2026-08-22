import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import { User } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Guides | Messiah Montessori School",
  description: "Meet the highly trained professionals and Montessori guides dedicated to observing and serving your child.",
};

export default function Staff() {
  const staffMembers = [
    {
      name: "Mrs. [Head of School Name]",
      role: "Head of School",
      credentials: "B.Ed, Montessori Diploma",
      bio: "Our Head of School brings years of dedicated experience in early childhood education. She is passionate about upholding the authentic Montessori method and ensuring a nurturing environment for every child.",
      hasImage: false
    },
    {
      name: "Mr. [Primary Lead Name]",
      role: "Primary Lead Guide",
      credentials: "AMI Primary Diploma",
      bio: "With a calm demeanor and deep respect for the child's natural pace, our Primary Lead Guide ensures the classroom is a haven for deep concentration and joyful learning.",
      hasImage: false
    },
    {
      name: "Ms. [Early Childhood Lead Name]",
      role: "Early Childhood Lead Guide",
      credentials: "Early Childhood Diploma",
      bio: "Specializing in language acquisition and motor development, our Early Childhood Guide is deeply passionate about partnering with parents to lay a strong educational foundation.",
      hasImage: false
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
                <div className="w-40 h-40 mx-auto rounded-full overflow-hidden bg-stone-100 border-4 border-stone-200 mb-6 flex items-center justify-center text-stone-300">
                  <User className="w-20 h-20" />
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
