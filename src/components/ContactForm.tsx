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
      className="rounded-2xl border border-brand-line bg-white p-8"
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
            className="mt-6 w-full rounded-md bg-brand-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-dark sm:w-auto"
          >
            Send Message
          </button>
        </>
      )}
    </form>
  );
}
