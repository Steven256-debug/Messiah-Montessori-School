"use client";

import Image from "next/image";
import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import { MapPin, Phone, Clock, MessageCircle, Mail, Globe } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Schedule an Observation/Tour",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message");
      }

      setSubmitStatus("success");
      setFormData({ name: "", email: "", subject: "Schedule an Observation/Tour", message: "" });
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Hero 
        title="Contact Us" 
        subtitle="We look forward to connecting with your family."
        imageUrl="/gallery/school_fountain_new.jpg"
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
                    <a href="https://wa.me/233243763525" target="_blank" rel="noopener noreferrer" className="inline-flex items-center mt-3 text-accent hover:text-primary transition-colors font-medium text-sm">
                      <Image src="/icons/whatsapp.jpg" alt="WhatsApp" width={18} height={18} className="mr-1.5 rounded-md object-contain" /> Message on WhatsApp
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-full text-accent">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Email</h3>
                  <p className="mt-1">
                    <a href="mailto:messiahms18@gmail.com" className="block text-foreground/70 hover:text-accent transition-colors">messiahms18@gmail.com</a>
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 rounded-full text-accent">
                  <Globe className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-lg">Social Media</h3>
                  <div className="mt-2 flex flex-col gap-2">
                    <a href="https://www.facebook.com/search/top?q=Messiah%20Montessori%20School" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-foreground/70 hover:text-accent transition-colors">
                      <Image src="/icons/facebook.jpg" alt="Facebook" width={18} height={18} className="mr-2 rounded-md object-contain" /> Messiah Montessori School
                    </a>
                    <a href="https://www.instagram.com/MessiahMontessoriSchool" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-foreground/70 hover:text-accent transition-colors">
                      <Image src="/icons/instagram.jpg" alt="Instagram" width={18} height={18} className="mr-2 rounded-md object-contain" /> MessiahMontessoriSchool
                    </a>
                    <a href="https://www.youtube.com/results?search_query=Messiah+Montessori+School" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-foreground/70 hover:text-accent transition-colors">
                      <Image src="/icons/youtube.jpg" alt="YouTube" width={18} height={18} className="mr-2 rounded-md object-contain" /> Messiah Montessori School
                    </a>
                    <a href="https://www.tiktok.com/@messiah_montessori" target="_blank" rel="noopener noreferrer" className="inline-flex items-center text-foreground/70 hover:text-accent transition-colors">
                      <Image src="/icons/tiktok.jpg" alt="TikTok" width={18} height={18} className="mr-2 rounded-md object-contain" /> messiah_montessori
                    </a>
                  </div>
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
              
              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200">
                  Thank you! Your message has been sent successfully. We will get back to you soon.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200">
                  {errorMessage}
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">Full Name</label>
                    <input type="text" id="name" required value={formData.name} onChange={handleChange} className="w-full px-5 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-primary mb-2">Email Address</label>
                    <input type="email" id="email" required value={formData.email} onChange={handleChange} className="w-full px-5 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all" placeholder="jane@example.com" />
                  </div>
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-primary mb-2">Inquiry Type</label>
                  <select id="subject" value={formData.subject} onChange={handleChange} className="w-full px-5 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-stone-700">
                    <option>Schedule an Observation/Tour</option>
                    <option>Admissions Question</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-primary mb-2">Message</label>
                  <textarea id="message" required rows={5} value={formData.message} onChange={handleChange} className="w-full px-5 py-3 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none" placeholder="How can we assist you?"></textarea>
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full bg-primary text-white font-medium py-4 rounded-xl hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 text-lg disabled:opacity-70 disabled:cursor-not-allowed">
                  {isSubmitting ? "Sending..." : "Submit Request"}
                </button>
              </form>
            </div>
          </FadeIn>
        </div>

      </main>
    </div>
  );
}
