import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import { CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Montessori Method | Messiah Montessori School",
  description: "Discover the scientifically grounded approach that values the human spirit and the development of the whole child.",
};

export default function MontessoriMethod() {
  const principles = [
    { title: "The Prepared Environment", desc: "Classrooms are carefully organized to encourage exploration, order, and independent learning. Everything is child-sized and accessible." },
    { title: "Self-Directed Activity", desc: "Children choose their work from a range of developmentally appropriate activities, fostering intrinsic motivation rather than relying on rewards." },
    { title: "Hands-on Learning", desc: "Specially designed materials help children learn complex concepts—from mathematics to grammar—through concrete, tactile experience." },
    { title: "Mixed Age Classrooms", desc: "Children learn from each other. Older children develop leadership skills, while younger ones observe and emulate their peers." },
    { title: "The Role of the Guide", desc: "Teachers observe each child and provide individualized lessons based on their readiness and interests, intervening only when necessary." },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="The Montessori Method" 
        subtitle="A scientifically grounded approach that values the human spirit and the development of the whole child."
        imageUrl="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2000&auto=format&fit=crop"
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <FadeIn>
          <div className="prose prose-stone lg:prose-xl prose-headings:font-serif prose-headings:text-primary max-w-none">
            <h2>Beyond Rote Memorization</h2>
            <p className="lead text-xl text-foreground/80 font-light">
              Developed by Dr. Maria Montessori over a century ago, this method is based on profound scientific observations of children from birth to adulthood. It is an approach that respects the child&apos;s natural psychological and physical development.
            </p>
            <p>
              In a traditional model, the teacher is the active giver of information, and the child is the passive receiver. In Montessori, the child is the active learner, and the guide facilitates that learning by preparing the environment.
            </p>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.2} className="mt-20">
          <h3 className="font-serif text-3xl text-primary mb-10">Core Principles</h3>
          <div className="space-y-8">
            {principles.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-6 bg-stone-50 rounded-2xl border border-stone-100 hover:border-accent/30 transition-colors">
                <CheckCircle2 className="w-8 h-8 text-accent shrink-0 mt-1" />
                <div>
                  <h4 className="text-xl font-bold text-primary mb-2">{item.title}</h4>
                  <p className="text-foreground/80 font-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.3} className="mt-20 border-t border-stone-200 pt-16">
          <div className="prose prose-stone lg:prose-xl prose-headings:font-serif prose-headings:text-primary max-w-none">
            <h2>The Outcomes</h2>
            <p className="text-foreground/80 font-light">
              Montessori education fosters deep independence, profound self-discipline, and a genuine love of learning. Students develop strong executive function skills, social grace, and the ability to focus and concentrate on tasks for extended periods. They are empowered to become proactive, compassionate members of their communities.
            </p>
          </div>
        </FadeIn>
      </main>
    </div>
  );
}
