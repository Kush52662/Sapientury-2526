'use client';

import { motion } from 'framer-motion';
import PageSection from '../shared/PageSection';
import SectionHeader from '../shared/SectionHeader';

const stats = [
  { value: '10,000+', label: 'Students Transformed', icon: '🎓' },
  { value: '45+', label: 'Universities', icon: '🏛️' },
  { value: '200+', label: 'Startup Partners', icon: '🚀' },
  { value: '5,000+', label: 'Internships', icon: '💼' },
];

const testimonials = [
  {
    quote: 'DYKA transformed how we teach embedded systems. Students are actually building projects now.',
    author: 'Dr. Kumar',
    role: 'HOD, Electronics Dept.',
    university: 'Top Engineering College',
    image: null,
  },
  {
    quote: 'The internship I got through Freshtern kickstarted my career. Real work, real experience.',
    author: 'Priya S.',
    role: 'Student',
    university: 'Bangalore University',
    image: null,
  },
  {
    quote: 'We hire exclusively from Freshtern now. The quality of candidates is outstanding.',
    author: 'Rahul M.',
    role: 'Founder',
    university: 'Tech Startup',
    image: null,
  },
];

const jackMaQuote = {
  quote: 'Education is the most powerful weapon which you can use to change the world.',
  author: 'Jack Ma',
  role: 'Founder, Alibaba Group',
  university: 'Education Visionary',
  image: '/Assets/Jack Ma Quote - New.png',
};

export default function ImpactDashboard() {
  return (
    <PageSection background="tinted">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <SectionHeader
          eyebrow="Impact"
          title="Proof That It Works"
          subtitle="Each number represents a learner, a campus, or a startup experiencing the Sapientury difference."
        />
      </motion.div>

      {/* Stats Grid - SLDS Style */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-border rounded-xl p-6 text-center shadow-card hover:shadow-card-hover transition-all overflow-hidden"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-2xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-text-weak truncate">{stat.label}</div>
            </motion.div>
          ))}
      </div>

      {/* Jack Ma Quote - Special Feature */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16"
      >
        <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all max-w-content mx-auto overflow-hidden">
          <div className="text-center mb-6">
            <img 
              src={jackMaQuote.image} 
              alt="Jack Ma Quote"
              className="w-full max-w-2xl mx-auto rounded-xl"
            />
          </div>
          <div className="text-center">
            <div className="font-bold text-text-strong text-lg">{jackMaQuote.author}</div>
            <div className="text-base text-text-weak">{jackMaQuote.role}</div>
            <div className="text-sm text-text-weak">{jackMaQuote.university}</div>
          </div>
        </div>
      </motion.div>

      {/* Testimonials - SLDS Style */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all overflow-hidden"
            >
              <div className="text-base text-text mb-4 italic line-clamp-3">
                "{testimonial.quote}"
              </div>
              <div className="border-t border-border pt-4">
                <div className="font-bold text-lg text-text-strong truncate">{testimonial.author}</div>
                <div className="text-sm text-text-weak truncate">{testimonial.role}</div>
                <div className="text-sm text-text-weak truncate">{testimonial.university}</div>
              </div>
            </motion.div>
          ))}
      </div>
    </PageSection>
  );
}
