'use client';

import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import PageSection from '@/components/shared/PageSection';
import SectionHeader from '@/components/shared/SectionHeader';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    type: 'university',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission - in real implementation, this would send to an API
    console.log('Form submitted:', formData);
    alert('Thank you for your interest! We will contact you within 24 hours.');
    setFormData({ name: '', email: '', organization: '', type: 'university', message: '' });
  };

  return (
    <main className="min-h-screen bg-neutral-50">
      <Navigation />
      
      {/* Hero */}
      <PageSection background="gradient" className="relative overflow-hidden" disablePadding>
        <div className="absolute inset-0 opacity-60">
          <div className="absolute top-24 left-10 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-24 right-10 w-[26rem] h-[26rem] bg-secondary/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 container-responsive pt-32 pb-24 text-center text-white">
          <p className="section-eyebrow text-white/70">Let&apos;s Talk</p>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Let&apos;s Connect
          </h1>
          <p className="text-xl lg:text-2xl text-white/80 max-w-content mx-auto">
            Universities, students, and startups — we would love to explore how Sapientury can partner with you.
          </p>
        </div>
      </PageSection>

      {/* Contact Section */}
      <section className="section-shell bg-surface-DEFAULT">
        <div className="container-responsive grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <SectionHeader
              align="left"
              eyebrow="Reach Out"
              title="Get in Touch"
              subtitle="We respond within 24 hours. For urgent requests, call us directly."
            />

            <div className="mt-10 space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">Email</h3>
                  <a href="mailto:contact@sapientury.com" className="text-accent hover:underline">
                    contact@sapientury.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-success/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">Phone</h3>
                  <a href="tel:+919876543210" className="text-accent hover:underline">
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-secondary-light/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-secondary-dark" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-primary mb-1">Social Media</h3>
                  <div className="flex gap-4">
                    <a href="https://www.linkedin.com/company/sapientury" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      LinkedIn
                    </a>
                    <a href="https://www.instagram.com/sapientury" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      Instagram
                    </a>
                    <a href="https://twitter.com/sapientury" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      Twitter
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-background-subtle rounded-xl border border-border-DEFAULT">
              <h3 className="font-semibold text-primary mb-2">Office</h3>
              <p className="text-neutral-600 text-sm">
                NSRCEL, IIM Bangalore<br />
                Bannerghatta Road<br />
                Bangalore, Karnataka 560076
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface-DEFAULT rounded-2xl shadow-card p-8 border border-border-DEFAULT"
          >
            <h3 className="font-heading text-2xl font-bold text-primary mb-6">
              Send us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 border border-border-DEFAULT rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent bg-surface-DEFAULT"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-border-DEFAULT rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent bg-surface-DEFAULT"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="organization" className="block text-sm font-medium text-neutral-700 mb-2">
                  Organization / University
                </label>
                <input
                  type="text"
                  id="organization"
                  value={formData.organization}
                  onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  className="w-full px-4 py-3 border border-border-DEFAULT rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent bg-surface-DEFAULT"
                  placeholder="Your institution name"
                />
              </div>

              <div>
                <label htmlFor="type" className="block text-sm font-medium text-neutral-700 mb-2">
                  I am a *
                </label>
                <select
                  id="type"
                  required
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-3 border border-border-DEFAULT rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent bg-surface-DEFAULT"
                >
                  <option value="university">University / Institution</option>
                  <option value="student">Student</option>
                  <option value="startup">Startup / Company</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-700 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border border-border-DEFAULT rounded-xl focus:ring-2 focus:ring-accent focus:border-transparent bg-surface-DEFAULT"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button
                type="submit"
                className="w-full px-8 py-4 bg-accent hover:bg-accent-dark text-white rounded-xl font-semibold text-lg transition-all transform hover:scale-105 shadow-md hover:shadow-lg"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
