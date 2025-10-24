'use client';

import { motion } from 'framer-motion';
import PageSection from '../shared/PageSection';
import SectionHeader from '../shared/SectionHeader';

const mediaFeatures = [
  { 
    outlet: 'Jack Ma Foundation', 
    topic: 'Education Vision',
    image: '/Assets/Jack Ma Quote - New.png',
    description: 'Featured quote from Jack Ma about the power of education to change the world.'
  },
  { 
    outlet: 'Shark Tank India', 
    topic: 'Startup Success',
    image: '/Assets/shark tank startups/Skippi.webp',
    description: 'Our students are being hired by Shark Tank featured startups.'
  },
  { 
    outlet: 'University Partners', 
    topic: 'Academic Recognition',
    image: '/Assets/partnered heis/rvce.png',
    description: 'Trusted by premier institutions across India.'
  },
  { 
    outlet: 'Student Success', 
    topic: 'Real Impact',
    image: '/Assets/Stock Photos of students/2.png',
    description: 'Thousands of students transformed into industry-ready professionals.'
  },
];

export default function MediaSection() {
  return (
    <PageSection background="tinted">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SectionHeader
          eyebrow="Media"
          title="In the Spotlight"
          subtitle="Leading publications cover our mission to build true engineers, not just degree holders."
        />
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {mediaFeatures.map((feature, index) => (
            <motion.div
              key={feature.outlet}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-border rounded-xl p-6 text-center shadow-card hover:shadow-card-hover transition-all overflow-hidden"
            >
              <div className="w-16 h-16 bg-background-subtle rounded-xl flex items-center justify-center mx-auto mb-4 overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.outlet}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="font-bold text-lg text-text-strong mb-2 truncate">{feature.outlet}</div>
              <div className="text-sm text-text-weak mb-3 truncate">{feature.topic}</div>
              <div className="text-sm text-text line-clamp-2">{feature.description}</div>
            </motion.div>
          ))}
      </div>
    </PageSection>
  );
}
