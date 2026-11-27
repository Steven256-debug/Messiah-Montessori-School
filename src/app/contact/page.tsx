"use client";

import Hero from "@/components/Hero";
import { FadeIn } from "@/components/ui/FadeIn";
import { MapPin, Phone, Clock, Mail, Globe } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/SocialIcons";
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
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
      setFormData({
        name: "",
        email: "",
        subject: "Schedule an Observation/Tour",
        message: "",
      });
    } catch (error) {
      setSubmitStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "An unexpected error occurred."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Hero
        eyebrow="Admissions & Inquiries"
        title="Contact Us"
        subtitle="We look forward to connecting with your family."
        imageUrl="/gallery/school_fountain_new.jpg"
        imageAlt="Messiah Montessori School courtyard fountain"
      />

      <section className="flex-grow py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
        {/* Contact Information */}
        <div className="lg:col-span-5">
          <FadeIn>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              Reach Out
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-primary mb-5">
              Get in Touch
            </h2>
            <p className="text-foreground/75 text-base sm:text-lg font-light leading-relaxed mb-10">
              Whether you are inquiring about our admissions process, wish to
              schedule an observation, or have general questions, our
              administration team is here to assist you.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4 rounded-2xl bg-white border border-stone-200/80 p-5 shadow-xs">
                <div className="p-3 bg-accent/15 rounded-2xl text-accent shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-base">Location</h3>
                  <p className="text-foreground/75 text-sm sm:text-base mt-1 font-light">
                    Manso-Antoakrom, Ashanti Region, Ghana
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-white border border-stone-200/80 p-5 shadow-xs">
                <div className="p-3 bg-accent/15 rounded-2xl text-accent shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-base">Phone</h3>
                  <div className="mt-1 space-y-1 text-sm sm:text-base font-light">
                    <a
                      href="tel:0243763525"
                      className="block text-foreground/75 hover:text-accent transition-colors"
                    >
                      024 376 352 5
                    </a>
                    <a
                      href="tel:0552675206"
                      className="block text-foreground/75 hover:text-accent transition-colors"
                    >
                      055 267 520 6
                    </a>
                    <a
                      href="https://wa.me/233243763525"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center pt-2 text-primary hover:text-accent transition-colors font-semibold text-sm"
                    >
                      <WhatsAppIcon className="w-4 h-4 mr-1.5 text-[#25D366]" />
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-white border border-stone-200/80 p-5 shadow-xs">
                <div className="p-3 bg-accent/15 rounded-2xl text-accent shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-base">Email</h3>
                  <p className="mt-1 text-sm sm:text-base font-light">
                    <a
                      href="mailto:messiahms18@gmail.com"
                      className="block text-foreground/75 hover:text-accent transition-colors break-all"
                    >
                      messiahms18@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-white border border-stone-200/80 p-5 shadow-xs">
                <div className="p-3 bg-accent/15 rounded-2xl text-accent shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-base">Office Hours</h3>
                  <p className="text-foreground/75 text-sm sm:text-base mt-1 font-light">
                    Monday - Friday: 7:30 AM - 4:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl bg-white border border-stone-200/80 p-5 shadow-xs">
                <div className="p-3 bg-accent/15 rounded-2xl text-accent shrink-0">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-primary text-base">Social Media</h3>
                  <div className="mt-2 flex flex-col gap-2 text-sm font-light">
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-foreground/75 hover:text-accent transition-colors"
                    >
                      <FacebookIcon className="w-4 h-4 mr-2 text-primary" />
                      Messiah Montessori School
                    </a>
                    <a
                      href="https://www.instagram.com/MessiahMontessoriSchool"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-foreground/75 hover:text-accent transition-colors"
                    >
                      <InstagramIcon className="w-4 h-4 mr-2 text-primary" />
                      MessiahMontessoriSchool
                    </a>
                    <a
                      href="https://www.youtube.com/results?search_query=Messiah+Montessori+School"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-foreground/75 hover:text-accent transition-colors"
                    >
                      <YouTubeIcon className="w-4 h-4 mr-2 text-primary" />
                      Messiah Montessori School
                    </a>
                    <a
                      href="https://www.tiktok.com/@messiah_montessori"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-foreground/75 hover:text-accent transition-colors"
                    >
                      <TikTokIcon className="w-4 h-4 mr-2 text-primary" />
                      messiah_montessori
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 scroll-mt-28" id="tour">
          <FadeIn delay={0.15}>
            <div className="bg-white p-8 sm:p-10 md:p-12 rounded-3xl shadow-[0_12px_40px_rgba(44,94,67,0.06)] border border-stone-200/80">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Schedule or Inquire
              </span>
              <h3 className="mt-2 text-3xl font-serif font-bold text-primary mb-2">
                Send a Message
              </h3>
              <p className="text-stone-500 mb-8 font-light">
                Fill out the form below to book a campus tour or ask a question
                and our team will respond shortly.
              </p>

              {submitStatus === "success" && (
                <div className="mb-6 p-4 bg-green-50 text-green-800 rounded-2xl border border-green-200 text-sm font-medium">
                  Thank you! Your message has been sent successfully. We will
                  get back to you soon.
                </div>
              )}

              {submitStatus === "error" && (
                <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-2xl border border-red-200 text-sm font-medium">
                  {errorMessage}
                </div>
              )}

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-primary mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-[#fafaf7] border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                      placeholder="Kwame Mensah"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-primary mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 bg-[#fafaf7] border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                      placeholder="kwame@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-primary mb-2"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-[#fafaf7] border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all text-foreground"
                  >
                    <option>Schedule an Observation/Tour</option>
                    <option>Admissions Question</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-primary mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 bg-[#fafaf7] border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                    placeholder="How can we assist your family?"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white font-semibold py-4 rounded-xl hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 text-base sm:text-lg disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Sending..." : "Submit Request"}
                </button>
              </form>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
