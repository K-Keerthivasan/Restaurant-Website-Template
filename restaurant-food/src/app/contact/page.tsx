"use client";

import { useState } from "react";
import { FadeIn } from "@/components/restaurant/fade-in";
import { PublicLayout } from "@/components/restaurant/public-layout";
import { SectionHeading } from "@/components/restaurant/section-heading";
import { openingHours, restaurantInfo } from "@/lib/mock-data";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <PublicLayout>
      {/* Header */}
      <section className="section-pad pb-0">
        <div className="page-shell">
          <FadeIn>
            <SectionHeading
              eyebrow="Get in Touch"
              title="We'd love to hear from you."
              description="Private events, press enquiries, catering requests, or just a question — drop us a line."
            />
          </FadeIn>
        </div>
      </section>

      {/* Contact grid */}
      <section className="section-pad">
        <div className="page-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Form */}
          <FadeIn>
            <div className="paper-panel p-8 md:p-10">
              {submitted ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gold/20">
                    <Mail className="h-6 w-6 text-gold" />
                  </div>
                  <h3 className="text-3xl font-semibold">Message Sent</h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Thank you for reaching out. Our team will get back to you
                    within one business day.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 text-sm text-gold underline underline-offset-4 transition hover:text-foreground"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <p className="gold-script text-xl">Send a Message</p>
                  <h2 className="mt-1 text-3xl font-semibold">Contact Form</h2>
                  <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Marco"
                          className="rounded-xl border border-border bg-input px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20"
                        />
                      </div>
                      <div className="flex flex-col gap-2">
                        <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                          Last Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="Valenti"
                          className="rounded-xl border border-border bg-input px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20"
                        />
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@example.com"
                        className="rounded-xl border border-border bg-input px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Subject
                      </label>
                      <select className="rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20">
                        <option>General Enquiry</option>
                        <option>Private Event / Buyout</option>
                        <option>Catering Request</option>
                        <option>Press & Media</option>
                        <option>Feedback</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                        Message
                      </label>
                      <textarea
                        required
                        rows={5}
                        placeholder="Tell us what's on your mind…"
                        className="rounded-xl border border-border bg-input px-4 py-3 text-sm placeholder:text-muted-foreground/60 focus:border-gold/60 focus:outline-none focus:ring-2 focus:ring-gold/20"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full rounded-full bg-foreground py-3 text-sm font-semibold uppercase tracking-[0.2em] text-background transition hover:opacity-85"
                    >
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </FadeIn>

          {/* Info panels */}
          <div className="flex flex-col gap-6">
            <FadeIn delay={0.06}>
              <div className="paper-panel p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <MapPin className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Address
                    </p>
                    <p className="mt-1 font-medium">{restaurantInfo.address[0]}</p>
                    <p className="text-sm text-muted-foreground">
                      {restaurantInfo.address[1]}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="paper-panel p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <Phone className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Phone
                    </p>
                    <p className="mt-1 font-medium">{restaurantInfo.phone}</p>
                    <p className="text-sm text-muted-foreground">
                      Reservations &amp; general inquiries
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.14}>
              <div className="paper-panel p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <Mail className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Email
                    </p>
                    <p className="mt-1 font-medium">{restaurantInfo.email}</p>
                    <p className="text-sm text-muted-foreground">
                      We respond within one business day
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.18}>
              <div className="paper-panel p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/15">
                    <Clock className="h-5 w-5 text-gold" />
                  </div>
                  <div className="w-full">
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      Opening Hours
                    </p>
                    <div className="mt-3 space-y-2">
                      {openingHours.map((entry) => (
                        <div
                          key={entry.day}
                          className="flex justify-between text-sm"
                        >
                          <span className="font-medium">{entry.day}</span>
                          <span className="text-muted-foreground">
                            {entry.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Google Maps embed */}
      <section className="section-pad pt-0">
        <div className="page-shell">
          <FadeIn>
            <div className="paper-panel overflow-hidden">
              <div className="relative h-[400px] w-full bg-surface-strong">
                {/*
                  Replace the src below with your Google Maps embed URL.
                  To get one: Google Maps → Share → Embed a map → Copy HTML
                  Then paste the `src` value from the iframe here.

                  Requires NEXT_PUBLIC_GOOGLE_MAPS_API_KEY in .env.local for
                  the @react-google-maps/api integration.
                */}
                <iframe
                  title="Casa Lucia location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2887.2693403453!2d-79.39305!3d43.64780!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x882b34d2d2d2d2d3%3A0x0!2s185%20King%20St%20W%2C%20Toronto%2C%20ON!5e0!3m2!1sen!2sca!4v1234567890"
                  width="100%"
                  height="400"
                  style={{ border: 0, filter: "grayscale(0.15) contrast(1.05)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="flex flex-col gap-1 border-t border-border/60 px-7 py-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-muted-foreground">
                  185 King Street West, Toronto, ON M5V 1J6
                </p>
                <a
                  href="https://maps.google.com/?q=185+King+St+W+Toronto"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-gold transition hover:underline"
                >
                  Open in Google Maps →
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PublicLayout>
  );
}
