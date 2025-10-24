'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

/**
 * Jack Ma Quote Section
 * Positioning Sapientury's educational philosophy
 */

export default function JackMaQuote() {
  return (
    <section className="py-24 lg:py-32 bg-gradient-to-br from-primary/5 to-primary/10 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="quote-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
              <circle cx="30" cy="30" r="2" fill="currentColor" className="text-primary"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#quote-pattern)" />
        </svg>
      </div>

      <div className="container-responsive relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-content mx-auto"
        >
          <div className="bg-white border-2 border-primary/20 rounded-3xl p-12 lg:p-16 shadow-2xl">
            {/* Quote Icon */}
            <div className="text-6xl lg:text-7xl text-primary/20 mb-8 leading-none">"</div>

            {/* Quote Text */}
            <blockquote className="text-3xl lg:text-4xl font-bold text-text-strong leading-relaxed mb-8 text-center">
              Education is not about{' '}
              <span className="text-primary">memorising</span>,
              <br />
              it's about{' '}
              <span className="text-primary">thinking</span>
              {' '}and{' '}
              <span className="text-primary">creating</span>.
            </blockquote>

            {/* Author */}
            <div className="text-center mb-8">
              <div className="font-bold text-xl text-text-strong mb-1">— Jack Ma</div>
              <div className="text-text-weak">Founder, Alibaba Group</div>
            </div>

            {/* Divider */}
            <div className="w-24 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 mx-auto mb-8"></div>

            {/* Context */}
            <div className="max-w-content mx-auto text-center">
              <p className="text-lg lg:text-xl text-text leading-relaxed mb-6">
                This philosophy has driven everything we do at Sapientury since our founding.
                We believe in <span className="font-semibold text-primary">hands-on learning</span>,{' '}
                <span className="font-semibold text-primary">practical skills</span>, and{' '}
                <span className="font-semibold text-primary">real-world projects</span> over rote memorization.
              </p>
              <div className="inline-flex items-center px-6 py-3 bg-primary/10 border border-primary/30 rounded-full">
                <svg className="w-5 h-5 text-primary mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span className="font-semibold text-primary text-sm">
                  Proudly Made in India 🇮🇳
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

