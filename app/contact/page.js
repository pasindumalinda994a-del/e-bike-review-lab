"use client";

import { useState } from 'react';
import JsonLdSchema from '@/components/JsonLdSchema';
import { buildContactPageSchema } from '@/lib/metadata';

const CONTACT_EMAIL = 'pasindumalinda994a@gmail.com';

// Note: Metadata should be handled in a layout or parent component for client components
// This is a client component for form interactivity

export default function ContactPage() {
  const contactSchema = buildContactPageSchema({ email: CONTACT_EMAIL });
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    agreeToTerms: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ 
      ...prev, 
      [name]: type === 'checkbox' ? checked : value 
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('message', formData.message);

      const response = await fetch('/contact/submit', {
        method: 'POST',
        body: formDataToSend,
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitting(false);
        setSubmitStatus('success');
        setFormData({ name: '', email: '', message: '', agreeToTerms: false });
        
        // Reset success message after 5 seconds
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setIsSubmitting(false);
        setSubmitStatus('error');
        setTimeout(() => setSubmitStatus('idle'), 5000);
      }
    } catch (error) {
      console.error('Contact form submission error:', error);
      setIsSubmitting(false);
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };


  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-12 text-foreground md:px-12 lg:px-16 lg:py-20">
      <JsonLdSchema data={contactSchema} />
      
      {/* Header Section */}
      <header className="mb-12 text-center lg:mb-16">
        <h1 className="mx-auto max-w-3xl text-2xl font-bold tracking-tight text-foreground md:text-3xl lg:text-4xl mb-4">
          We're Here to Help You Grow.
        </h1>
        <p className="mx-auto text-sm leading-normal text-foreground sm:text-base text-center max-w-2xl mb-2">
          Have questions, ideas, or collaboration proposals?
        </p>
        <p className="mx-auto text-sm leading-normal text-foreground sm:text-base text-center max-w-2xl">
          Reach out and let's connect.
        </p>
      </header>

      {/* Contact Form */}
      <section className="mx-auto max-w-2xl">
        <div className="rounded-md border border-line bg-card p-8 md:p-10">

          {submitStatus === 'success' && (
            <div role="status" className="m-fade mb-6 rounded-md border border-link/30 bg-accent-tint p-4 flex items-start gap-3">
              <svg className="w-5 h-5 text-link mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="font-semibold text-foreground">Message sent successfully!</p>
                <p className="text-sm text-muted mt-1">We'll get back to you within 2 business days.</p>
              </div>
            </div>
          )}

          {submitStatus === 'error' && (
            <div role="alert" className="m-fade mb-6 rounded-md border border-error/30 bg-card p-4 flex items-start gap-3">
              <svg className="w-5 h-5 text-error mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <p className="font-semibold text-foreground">Something went wrong</p>
                <p className="text-sm text-error mt-1">Please try again or email us directly at {CONTACT_EMAIL}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                className="w-full rounded-sm border border-line bg-background px-4 py-3 text-base text-foreground placeholder:text-muted transition-colors focus:border-focus focus:outline-none focus:bg-card"
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@framer.com"
                className="w-full rounded-sm border border-line bg-background px-4 py-3 text-base text-foreground placeholder:text-muted transition-colors focus:border-focus focus:outline-none focus:bg-card"
              />
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message"
                className="w-full rounded-sm border border-line bg-background px-4 py-3 text-base text-foreground placeholder:text-muted transition-colors resize-y focus:border-focus focus:outline-none focus:bg-card"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting || !formData.agreeToTerms}
              className="btn-primary btn-base inline-flex items-center justify-center gap-2 relative overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed min-w-[140px]"
            >
              {isSubmitting ? 'Submitting...' : 'Submit'}
            </button>

            {/* Terms and Privacy Checkbox */}
            <div className="flex items-start gap-3">
              <input
                id="agreeToTerms"
                name="agreeToTerms"
                type="checkbox"
                required
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="mt-1 h-4 w-4 rounded border-line accent-foreground"
              />
              <label htmlFor="agreeToTerms" className="text-sm text-foreground leading-relaxed">
                By clicking the Subscribe button, you acknowledge that you have read and agree to our{' '}
                <a href="/privacy-policy" className="text-foreground underline hover:no-underline">
                  Privacy Policy
                </a>
                {' '}and{' '}
                <a href="/terms-of-use" className="text-foreground underline hover:no-underline">
                  Terms Of Use
                </a>
              </label>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}

