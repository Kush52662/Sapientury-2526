'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import PageSection from '../shared/PageSection';

export default function FinalCTA() {
  return (
    <PageSection background="surface" className="section-shell-tight">
      <div className="max-w-content mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-neutral-900 text-white rounded-2xl border border-border p-12 shadow-card-hover overflow-hidden"
        >
          <h2 className="font-heading text-2xl font-bold mb-4">
            Ready to Transform Education?
          </h2>
          <p className="text-base text-white/80 mb-8">
            Universities, students, and startups move faster when the journey lives under one brand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/solutions/universities"
              className="inline-flex items-center justify-center px-8 h-12 bg-primary text-white rounded-xl hover:bg-primary-dark transition-colors text-base font-bold"
            >
              Explore Solutions
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 h-12 border border-white/60 text-white rounded-xl hover:bg-white/10 transition-colors text-base font-bold"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </PageSection>
  );
}
