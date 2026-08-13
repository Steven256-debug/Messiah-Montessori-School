import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import { MapPin, Phone, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Contact Us" 
        subtitle="We look forward to connecting with your family."
        imageUrl="https://images.unsplash.com/photo-1516627145497-ae6968895b74?q=80&w=2000&auto=format&fit=crop"
      />
      
      <main className="flex-grow py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Contact Information */}
        <div className="lg:col-span-5">
          <FadeIn>
            <h2 className="font-serif text-4xl text-primary mb-6">Get in Touch</h2>
            <p className="text-foreground/70 text-lg font-light leading-relaxed mb-12">
              Whether you are inquiring about our admissions process, wish to schedule an observation, or have general questions, our administration team is here to assist you.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-full text-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Location</h3>
                  <p className="text-foreground/70 mt-1">Manso-Antoakrom, Ghana</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-full text-accent">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Phone</h3>
                  <p className="mt-1">
                    <a href="tel:0243763525" className="block text-foreground/70 hover:text-accent transition-colors">024 376 352 5</a>
                    <a href="tel:0552675206" className="block text-foreground/70 hover:text-accent transition-colors mt-1">055 267 520 6</a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-full text-accent">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Office Hours</h3>
                  <p className="text-foreground/70 mt-1">Monday - Friday<br/>7:30 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7" id="tour">
          <FadeIn delay={0.2} direction="left">
            <div className="bg-white p-10 md:p-12 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100">
              <h3 className="text-3xl font-serif text-primary mb-2">Send a Message</h3>
              <p className="text-stone-500 mb-8 font-light">Fill out the form below and we will get back to you shortly.</p>
              
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">Full Name</label>
                    <input type="text" id="name" className="w-full px-5 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">Email Address</label>
                    <input type="email" id="email" className="w-full px-5 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" placeholder="jane@example.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-primary mb-2">Inquiry Type</label>
                  <select id="subject" className="w-full px-5 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-stone-700">
                    <option>Schedule an Observation/Tour</option>
                    <option>Admissions Question</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">Message</label>
                  <textarea id="message" rows={5} className="w-full px-5 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none" placeholder="How can we assist you?"></textarea>
                </div>
                <button type="button" className="w-full bg-primary text-white font-medium py-4 rounded-xl hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 text-lg">
                  Submit Request
                </button>
              </form>
            </div>
          </FadeIn>
        </div>

      </main>
    </div>
  );
}
