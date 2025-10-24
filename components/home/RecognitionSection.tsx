'use client';

import { motion } from 'framer-motion';
import PageSection from '../shared/PageSection';
import SectionHeader from '../shared/SectionHeader';

const awards = [
  {
    title: 'TiE Women Pitchfest 2021',
    description: 'Winner',
    icon: '🏆',
  },
  {
    title: 'IIE Global Social Impact Award',
    description: 'Recognized',
    icon: '🌍',
  },
  {
    title: 'Top 50 Startup India',
    description: 'Selected',
    icon: '🇮🇳',
  },
];

export default function RecognitionSection() {
  return (
    <PageSection background="surface">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SectionHeader
          eyebrow="Recognition"
          title="Awards & Achievements"
          subtitle="Validated by India&apos;s top incubators, competitions, and innovation communities."
        />
      </motion.div>

      {/* Awards - SLDS Style */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
          {awards.map((award, index) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-border rounded-xl p-6 text-center shadow-card overflow-hidden"
            >
              <div className="text-4xl mb-4">{award.icon}</div>
              <h3 className="font-bold text-lg text-text-strong mb-2">{award.title}</h3>
              <p className="text-base text-text">{award.description}</p>
            </motion.div>
          ))}
      </div>
    </PageSection>
  );
}
