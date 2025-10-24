'use client';

import { motion } from 'framer-motion';
import PageSection from '../shared/PageSection';
import SectionHeader from '../shared/SectionHeader';

const timeline = [
  {
    year: '2021',
    title: 'The Beginning',
    description: 'Founded by IIM-Bangalore alum to solve India education crisis. Incubated at NSRCEL.',
    icon: '🌱',
  },
  {
    year: '2022',
    title: '$200K Seed Funding',
    description: 'Raised seed round to scale impact. Investors believed in the mission.',
    icon: '💰',
  },
  {
    year: '2022',
    title: 'Freshtern Born',
    description: 'Launched career success platform connecting students to real internships at 200+ startups.',
    icon: '🚀',
  },
  {
    year: '2023',
    title: 'SapienLMS Revolution',
    description: 'Built comprehensive LMS for universities. Complete digital transformation solution.',
    icon: '🎓',
  },
  {
    year: '2024',
    title: 'Complete Ecosystem',
    description: 'India only end-to-end EdTech ecosystem — from classroom to career.',
    icon: '🌟',
  },
];

export default function JourneyTimeline() {
  return (
    <PageSection background="surface">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SectionHeader
          eyebrow="Milestones"
          title="Our Journey"
          subtitle="From an idea sparked in a pandemic to India&apos;s only end-to-end EdTech ecosystem."
        />
      </motion.div>

      {/* Timeline - SLDS Style */}
      <div className="relative mt-16">
        {/* Vertical line - Brand Blue */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary hidden lg:block"></div>

        <div className="space-y-12">
          {timeline.map((item, index) => (
            <motion.div
              key={`${item.year}-${item.title}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`flex items-center ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } flex-col`}
            >
              {/* Content - SLDS Card */}
              <div className={`w-full lg:w-5/12 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'} text-center`}>
                <div className="bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all inline-block w-full max-w-md overflow-hidden">
                  <div className="text-4xl mb-3">{item.icon}</div>
                  <div className="text-sm font-bold text-primary mb-2 uppercase tracking-wider">{item.year}</div>
                  <h3 className="font-heading text-lg font-bold text-text-strong mb-2">{item.title}</h3>
                  <p className="text-text text-base line-clamp-2">{item.description}</p>
                </div>
              </div>

              {/* Timeline dot - SLDS Style */}
              <div className="hidden lg:flex w-2/12 justify-center my-4 lg:my-0">
                <div className="w-6 h-6 bg-primary rounded-full border-4 border-white shadow-card"></div>
              </div>

              {/* Spacer */}
              <div className="w-full lg:w-5/12"></div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom Quote */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 text-center"
      >
        <div className="bg-background-subtle border border-border rounded-2xl p-8 max-w-content mx-auto overflow-hidden">
          <p className="text-2xl font-bold text-primary mb-4">
            We did not just build a company. We built a movement.
          </p>
          <p className="text-base text-neutral-600">
            And we are just getting started.
          </p>
        </div>
      </motion.div>
    </PageSection>
  );
}
