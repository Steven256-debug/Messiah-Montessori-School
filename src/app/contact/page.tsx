"use client";

import Hero from "@/components/Hero";
import { ScrollImage } from "@/components/ui/ScrollImage";
import { CAMPUS_MEDIA } from "@/lib/media";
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
    <div className="flex flex-col">
      <Hero
        title="Contact Us"
        subtitle="Schedule a campus observation or speak directly with our admissions office in Manso-Antoakrom."
        image={CAMPUS_MEDIA.fountainStudents.src}
        imageAlt={CAMPUS_MEDIA.fountainStudents.alt}
        objectPosition={CAMPUS_MEDIA.fountainStudents.objectPosition}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="mms-container grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact Information & Campus Preview */}
          <div className="space-y-10 lg:col-span-5">
            <div data-reveal="heading">
              <h2 className="font-display font-bold text-primary">
                Get in Touch
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-2 sm:text-lg">
                Whether you are inquiring about our admissions process, wish to
                schedule an observation, or have general questions, our
                administration team is ready to help.
              </p>
            </div>

            <dl className="divide-y divide-rule border-y border-rule">
              <div className="flex items-start gap-3.5 py-5">
                <dt className="sr-only">Location</dt>
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <dd>
                  <p className="font-semibold text-primary">Location</p>
                  <p className="mt-1 text-sm text-ink-2">
                    Manso-Antoakrom, Ashanti Region, Ghana
                  </p>
                </dd>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <dt className="sr-only">Phone and WhatsApp</dt>
                <Phone className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <dd>
                  <p className="font-semibold text-primary">Phone</p>
                  <div className="mt-1 flex flex-col gap-1 text-sm text-ink-2">
                    <a
                      href="tel:0243763525"
                      className="w-fit transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                    >
                      024 376 352 5
                    </a>
                    <a
                      href="tel:0552675206"
                      className="w-fit transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                    >
                      055 267 520 6
                    </a>
                    <a
                      href="https://wa.me/233243763525"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex w-fit items-center gap-2 font-semibold text-primary underline decoration-accent decoration-2 underline-offset-4 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </dd>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <dt className="sr-only">Email</dt>
                <Mail className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <dd>
                  <p className="font-semibold text-primary">Email</p>
                  <a
                    href="mailto:messiahms18@gmail.com"
                    className="mt-1 block w-fit text-sm text-ink-2 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                  >
                    messiahms18@gmail.com
                  </a>
                </dd>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <dt className="sr-only">Office Hours</dt>
                <Clock className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <dd>
                  <p className="font-semibold text-primary">Office Hours</p>
                  <p className="mt-1 text-sm text-ink-2">
                    Monday to Friday, 7:30 AM to 4:00 PM
                  </p>
                </dd>
              </div>

              <div className="flex items-start gap-3.5 py-5">
                <dt className="sr-only">Social Media</dt>
                <Globe className="mt-1 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <dd>
                  <p className="font-semibold text-primary">Social Media</p>
                  <div className="mt-2 flex flex-col gap-2 text-sm text-ink-2">
                    <a
                      href="https://www.facebook.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                    >
                      <FacebookIcon className="h-4 w-4 shrink-0" />
                      <span>Messiah Montessori School</span>
                    </a>
                    <a
                      href="https://www.instagram.com/MessiahMontessoriSchool"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                    >
                      <InstagramIcon className="h-4 w-4 shrink-0" />
                      <span>MessiahMontessoriSchool</span>
                    </a>
                    <a
                      href="https://www.youtube.com/results?search_query=Messiah+Montessori+School"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                    >
                      <YouTubeIcon className="h-4 w-4 shrink-0" />
                      <span>Messiah Montessori School</span>
                    </a>
                    <a
                      href="https://www.tiktok.com/@messiah_montessori"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-2 transition-colors duration-[var(--dur-short)] hover:text-accent-text motion-reduce:transition-none"
                    >
                      <TikTokIcon className="h-4 w-4 shrink-0" />
                      <span>messiah_montessori</span>
                    </a>
                  </div>
                </dd>
              </div>
            </dl>

            <ScrollImage
              src={CAMPUS_MEDIA.bus.src}
              alt={CAMPUS_MEDIA.bus.alt}
              caption="Campus bus transport serves Manso-Antoakrom and surrounding towns."
              objectPosition={CAMPUS_MEDIA.bus.objectPosition}
              aspectClassName="aspect-[4/3]"
              sizes="(min-width: 1024px) 38vw, 100vw"
            />
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7" id="tour">
            <div
              data-reveal="card"
              className="rounded-[var(--radius-card)] bg-surface p-8 shadow-[var(--shadow-card)] sm:p-10 md:p-12"
            >
              <h2 className="font-display font-bold text-primary">
                Send a Message
              </h2>
              <p className="mt-2 text-base text-muted">
                Complete the inquiry form below and our office will respond
                within one school day.
              </p>

              <div className="mt-6 min-h-[1lh]" aria-live="polite">
                {submitStatus === "success" ? (
                  <div className="rounded-xl border border-success/35 bg-success-bg p-4 text-sm font-semibold text-success">
                    Thank you! Your message has been sent successfully. We will
                    get back to you soon.
                  </div>
                ) : null}

                {submitStatus === "error" ? (
                  <div className="rounded-xl border border-error/35 bg-error-bg p-4 text-sm font-semibold text-error">
                    {errorMessage}
                  </div>
                ) : null}
              </div>

              <form className="mt-6 space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-primary"
                    >
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete="name"
                      required
                      maxLength={120}
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Kwame Mensah"
                      className="min-h-12 w-full rounded-xl border border-muted bg-paper px-4 py-3 text-base text-ink placeholder:text-muted outline-2 -outline-offset-3 outline-transparent transition-[background-color,border-color] duration-[var(--dur-short)] hover:bg-paper-2 focus-visible:border-primary focus-visible:outline-focus motion-reduce:transition-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-primary"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      className="min-h-12 w-full rounded-xl border border-muted bg-paper px-4 py-3 text-base text-ink placeholder:text-muted outline-2 -outline-offset-3 outline-transparent transition-[background-color,border-color] duration-[var(--dur-short)] hover:bg-paper-2 focus-visible:border-primary focus-visible:outline-focus motion-reduce:transition-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-semibold text-primary"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="min-h-12 w-full rounded-xl border border-muted bg-paper px-4 py-3 text-base text-ink outline-2 -outline-offset-3 outline-transparent transition-[background-color,border-color] duration-[var(--dur-short)] hover:bg-paper-2 focus-visible:border-primary focus-visible:outline-focus motion-reduce:transition-none"
                  >
                    <option>Schedule an Observation/Tour</option>
                    <option>Admissions Question</option>
                    <option>General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-primary"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    maxLength={4000}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share your child’s age level or preferred visit date."
                    className="min-h-32 w-full resize-y rounded-xl border border-muted bg-paper px-4 py-3 text-base text-ink placeholder:text-muted outline-2 -outline-offset-3 outline-transparent transition-[background-color,border-color] duration-[var(--dur-short)] hover:bg-paper-2 focus-visible:border-primary focus-visible:outline-focus motion-reduce:transition-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-accent px-8 py-3.5 text-base font-semibold text-accent-ink shadow-[var(--shadow-card)] transition-[background-color,transform] duration-[var(--dur-short)] ease-[var(--ease-out)] hover:bg-accent-hover active:translate-y-px disabled:cursor-not-allowed disabled:opacity-55 motion-reduce:transition-none"
                >
                  {isSubmitting ? "Sending…" : "Submit Request"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
