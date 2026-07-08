"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-3xl border border-brand-line/70 bg-white p-8 shadow-[0_16px_48px_rgba(20,24,31,0.06)] md:p-10"
    >
      {submitted ? (
        <div className="py-10 text-center">
          <h3 className="font-heading text-lg font-bold text-brand-ink">
            Thank you for reaching out
          </h3>
          <p className="mt-2 text-sm text-brand-body">
            Our team will respond promptly with guidance tailored to your
            needs.
          </p>
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                Full Name
              </label>
              <input
                required
                type="text"
                className="mt-2 w-full rounded-md border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-primary focus:bg-white focus:outline-none"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                Email
              </label>
              <input
                required
                type="email"
                className="mt-2 w-full rounded-md border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-primary focus:bg-white focus:outline-none"
                placeholder="you@example.com"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
              Inquiry Type
            </label>
            <select className="mt-2 w-full rounded-md border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-ink focus:border-brand-primary focus:bg-white focus:outline-none">
              <option>Journal Submission</option>
              <option>Book Publishing</option>
              <option>Editorial Services</option>
              <option>Conferences</option>
              <option>Academic Collaboration</option>
              <option>Other</option>
            </select>
          </div>

          <div className="mt-5">
            <label className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
              Message
            </label>
            <textarea
              required
              rows={5}
              className="mt-2 w-full resize-none rounded-md border border-brand-line bg-brand-surface px-4 py-3 text-sm text-brand-ink placeholder:text-brand-muted focus:border-brand-primary focus:bg-white focus:outline-none"
              placeholder="How can we help?"
            />
          </div>

          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-brand-primary px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-primary/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-primary-dark sm:w-auto"
          >
            Send Message
          </button>
        </>
      )}
    </form>
  );
}
