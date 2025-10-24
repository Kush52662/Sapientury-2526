'use client';

import { motion } from 'framer-motion';

/**
 * Student Pain Points Component
 * Highlights the problems students face
 * Version 1 inspired design
 */

const painPoints = [
  {
    id: 1,
    icon: "📚",
    title: "Theory-Heavy Curriculum",
    description: "Engineering colleges focus on theory, leaving students unprepared for real-world challenges.",
    stat: "85%"
  },
  {
    id: 2,
    icon: "💼",
    title: "Lack of Practical Skills",
    description: "No hands-on projects or industry-relevant experience during college years.",
    stat: "72%"
  },
  {
    id: 3,
    icon: "🎯",
    title: "Poor Job Readiness",
    description: "Graduates struggle in interviews due to lack of project portfolio and practical knowledge.",
    stat: "60%"
  },
  {
    id: 4,
    icon: "⏱️",
    title: "Limited Industry Exposure",
    description: "Minimal interaction with real technologies and industry best practices.",
    stat: "78%"
  }
];

export default function StudentPainPoints() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container-responsive">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-4">
            The Problem
          </span>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
            Why Most Engineering Students Struggle
          </h2>
          <p className="text-xl text-text-weak max-w-content mx-auto">
            Despite getting degrees from top universities, most engineering graduates are not industry-ready.
            Here's why.
          </p>
        </motion.div>

        {/* Pain Points Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1 
              }}
            >
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-background-muted border-2 border-border hover:border-primary rounded-2xl p-8 h-full flex flex-col transition-all duration-300"
              >
                {/* Icon and Stat */}
                <div className="flex items-start justify-between mb-6">
                  <div className="text-5xl">{point.icon}</div>
                  <div className="text-3xl font-bold text-primary">{point.stat}</div>
                </div>

                {/* Title */}
                <h3 className="font-bold text-xl text-text-strong mb-3">
                  {point.title}
                </h3>

                {/* Description */}
                <p className="text-base text-text-weak leading-relaxed flex-grow">
                  {point.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Call-out */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-2xl p-8 max-w-content mx-auto">
            <p className="text-xl text-text-strong font-semibold mb-2">
              That's where Sapientury comes in.
            </p>
            <p className="text-base text-text">
              We transform engineering students into industry-ready professionals through hands-on projects,
              real-world skills, and practical learning experiences.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
