'use client';

import React, { useState } from 'react';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { SpecularButton } from '@/components/ui/SpecularButton';

const SERVICE_OPTIONS = [
  'Web Development',
  'Search Engine Optimization (SEO)',
  'Social Media Marketing',
  'Google Ads',
  'Meta Ads',
  'Multi-Channel Growth Retainer',
] as const;

interface ContactFormProps {
  initialService?: string;
}

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

export function ContactForm({ initialService }: ContactFormProps) {
  const matchedOption =
    SERVICE_OPTIONS.find(
      (opt) =>
        initialService &&
        opt.toLowerCase().includes(initialService.toLowerCase())
    ) ?? '';

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    service: matchedOption,
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!form.service) {
      nextErrors.service = 'Please select a primary service of interest.';
    }
    if (form.message.trim().length < 12) {
      nextErrors.message =
        'Please share a brief note about your goals or timeline (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-rule bg-canvas-card p-8 sm:p-10"
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-6 text-2xl font-semibold tracking-tight text-ink">
          Thank you, {form.name}. Your inquiry has been received.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          A senior partner will review your notes regarding{' '}
          <span className="font-medium text-ink">{form.service}</span> and reply to{' '}
          <span className="font-medium text-ink">{form.email}</span> within one
          business day with consultation times.
        </p>
        <div className="mt-8">
          <SpecularButton
            type="button"
            variant="outline"
            size="md"
            onClick={() => {
              setSubmitted(false);
              setForm({
                name: '',
                email: '',
                company: '',
                service: '',
                message: '',
              });
            }}
          >
            Send another inquiry
          </SpecularButton>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-rule bg-canvas-card p-7 sm:p-10"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-ink"
          >
            Name <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            placeholder="Alex Rivera"
            className="mt-2 block w-full rounded-xl border border-rule bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-accent">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-sm font-medium text-ink"
          >
            Work Email <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            placeholder="alex@company.com"
            className="mt-2 block w-full rounded-xl border border-rule bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-accent">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-company"
            className="block text-sm font-medium text-ink"
          >
            Company
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Acme Logistics"
            className="mt-2 block w-full rounded-xl border border-rule bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="block text-sm font-medium text-ink"
          >
            Service of Interest{' '}
            <span className="text-accent" aria-hidden="true">*</span>
          </label>
          <select
            id="contact-service"
            name="service"
            required
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'contact-service-error' : undefined}
            className="mt-2 block w-full rounded-xl border border-rule bg-canvas px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
          >
            <option value="">Select a discipline...</option>
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id="contact-service-error" className="mt-1.5 text-xs text-accent">
              {errors.service}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <label
          htmlFor="contact-message"
          className="block text-sm font-medium text-ink"
        >
          Project &amp; Goals{' '}
          <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          placeholder="Tell us about your current website or campaigns, what is working, and what you want to improve over the next 3–6 months."
          className="mt-2 block w-full rounded-xl border border-rule bg-canvas px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-accent">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center">
        <p className="text-xs text-ink-subtle">
          We respond to all inquiries within one business day.
        </p>
        <SpecularButton type="submit" variant="primary" size="lg">
          <span>Request Consultation</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </SpecularButton>
      </div>
    </form>
  );
}
