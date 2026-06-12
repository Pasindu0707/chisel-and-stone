"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

const serviceOptions = [
  "Hand Carved Fireplaces",
  "Architectural Masonry",
  "Conservation & Restoration",
  "Memorials & Inscriptions",
  "Specialist Stone Cleaning",
  "Subcontracting & Site Work",
  "General Enquiry",
];

interface ContactFormProps {
  isQuoteForm?: boolean;
}

export default function ContactForm({ isQuoteForm = false }: ContactFormProps) {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    // Placeholder — wire up to an email API (e.g. Resend, Formspree) before going live
    await new Promise((r) => setTimeout(r, 1000));
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-stone-500/10 flex items-center justify-center mx-auto mb-4">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path
              d="M8 16l6 6L24 10"
              stroke="#9B8965"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="font-heading text-2xl text-charcoal-900 mb-2">Thank You!</h3>
        <p className="text-charcoal-400">
          We&apos;ve received your {isQuoteForm ? "quote request" : "message"} and will be in touch within 1–2 business days.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-charcoal-900 mb-1.5">
            Name <span className="text-stone-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            className="w-full border border-stone-200 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-200 focus:outline-none focus:border-stone-500 transition-colors"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-charcoal-900 mb-1.5">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            className="w-full border border-stone-200 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-200 focus:outline-none focus:border-stone-500 transition-colors"
            placeholder="07xxx xxxxxx"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-charcoal-900 mb-1.5">
          Email <span className="text-stone-500">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          className="w-full border border-stone-200 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-200 focus:outline-none focus:border-stone-500 transition-colors"
          placeholder="your@email.com"
        />
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-semibold text-charcoal-900 mb-1.5">
          Service {isQuoteForm && <span className="text-stone-500">*</span>}
        </label>
        <select
          id="service"
          name="service"
          required={isQuoteForm}
          value={form.service}
          onChange={handleChange}
          className="w-full border border-stone-200 bg-white px-4 py-3 text-sm text-charcoal-900 focus:outline-none focus:border-stone-500 transition-colors"
        >
          <option value="">Select a service…</option>
          {serviceOptions.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-charcoal-900 mb-1.5">
          {isQuoteForm ? "Project Description" : "Message"} <span className="text-stone-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          className="w-full border border-stone-200 bg-white px-4 py-3 text-sm text-charcoal-900 placeholder:text-charcoal-200 focus:outline-none focus:border-stone-500 transition-colors resize-none"
          placeholder={
            isQuoteForm
              ? "Tell us about your project — dimensions, stone type, style, timescale…"
              : "How can we help you?"
          }
        />
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full justify-center"
      >
        {status === "sending"
          ? "Sending…"
          : isQuoteForm
          ? "Request a Free Quote"
          : "Send Message"}
      </button>

      <p className="text-xs text-charcoal-200 text-center">
        We typically respond within 1–2 business days.
      </p>
    </form>
  );
}
