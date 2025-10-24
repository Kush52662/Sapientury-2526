'use client';

import { motion } from 'framer-motion';

const comparisonData = [
  {
    feature: 'Duration',
    dyka: '60 hours',
    pico: '40 hours',
  },
  {
    feature: 'Technology',
    dyka: 'Arduino Board',
    pico: 'Raspberry Pi Pico',
  },
  {
    feature: 'Programming Language',
    dyka: 'C/C++',
    pico: 'Python & MicroPython',
  },
  {
    feature: 'Price',
    dyka: '₹1,250 - ₹3,125',
    pico: 'Coming Soon',
  },
  {
    feature: 'Difficulty Level',
    dyka: 'Beginner Friendly',
    pico: 'Beginner to Intermediate',
  },
  {
    feature: 'Best For',
    dyka: 'First-time hardware learners',
    pico: 'Python enthusiasts & IoT builders',
  },
  {
    feature: 'Kit Included',
    dyka: 'Yes (Optional)',
    pico: 'Yes',
  },
  {
    feature: 'Certificate',
    dyka: 'Yes',
    pico: 'Yes',
  },
  {
    feature: 'Project Count',
    dyka: '20+ Projects',
    pico: '15+ Projects',
  },
];

export default function ProgramComparisonTable() {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center"
      >
        <div className="text-primary text-sm font-bold uppercase tracking-wider mb-4">Program Comparison</div>
        <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
          Choose Your Path
        </h2>
        <p className="text-text text-lg max-w-2xl mx-auto">
          Compare features to find the right program for your goals
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl border-2 border-border shadow-card overflow-hidden"
      >
        {/* Table Header */}
        <div className="grid grid-cols-3 bg-gradient-to-br from-primary via-primary/95 to-primary-dark text-white">
          <div className="p-4 lg:p-6 border-r border-white/20">
            <span className="font-bold text-sm lg:text-base">Feature</span>
          </div>
          <div className="p-4 lg:p-6 border-r border-white/20 text-center">
            <div className="text-2xl mb-2">🔧</div>
            <span className="font-bold text-sm lg:text-base">DYKA</span>
            <div className="text-xs text-white/70 mt-1">Arduino</div>
          </div>
          <div className="p-4 lg:p-6 text-center">
            <div className="text-2xl mb-2">🎯</div>
            <span className="font-bold text-sm lg:text-base">PICO</span>
            <div className="text-xs text-white/70 mt-1">Raspberry Pi</div>
          </div>
        </div>

        {/* Table Body */}
        {comparisonData.map((row, index) => (
          <motion.div
            key={row.feature}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className={`grid grid-cols-3 ${
              index % 2 === 0 ? 'bg-background-muted' : 'bg-white'
            } hover:bg-primary/5 transition-colors`}
          >
            <div className="p-4 lg:p-6 border-r border-border">
              <span className="font-semibold text-text-strong text-sm lg:text-base">
                {row.feature}
              </span>
            </div>
            <div className="p-4 lg:p-6 border-r border-border text-center">
              <span className="text-text text-sm lg:text-base">{row.dyka}</span>
            </div>
            <div className="p-4 lg:p-6 text-center">
              <span className="text-text text-sm lg:text-base">{row.pico}</span>
            </div>
          </motion.div>
        ))}

        {/* Footer with CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 bg-background-muted border-t-2 border-border">
          <div className="text-center">
            <a
              href="#dyka"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary text-white rounded-xl font-bold transition-all hover:bg-primary-dark hover:scale-105"
            >
              Learn More About DYKA
            </a>
          </div>
          <div className="text-center">
            <a
              href="#pico"
              className="inline-flex items-center justify-center w-full px-6 py-3 bg-white text-primary border-2 border-primary rounded-xl font-bold transition-all hover:bg-primary hover:text-white"
            >
              Learn More About PICO
            </a>
          </div>
        </div>
      </motion.div>

      {/* Help Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="bg-primary/5 border-2 border-primary/20 rounded-xl p-6 lg:p-8 text-center"
      >
        <h3 className="text-xl font-bold text-text-strong mb-3">
          Not Sure Which Program is Right for You?
        </h3>
        <p className="text-text mb-6 max-w-2xl mx-auto">
          Our team can help you choose the best program based on your background and career goals.
        </p>
        <a
          href="/contact"
          className="inline-flex items-center justify-center px-8 py-3 bg-primary text-white rounded-xl font-bold transition-all hover:bg-primary-dark hover:scale-105 shadow-card"
        >
          Get Guidance
        </a>
      </motion.div>
    </div>
  );
}
