'use client';

import { motion } from 'framer-motion';

/**
 * Value Proposition Component
 * Three-pillar approach from Version 1
 * Reference: https://sapientury.wixsite.com/sukumar123/dyka-program
 * 
 * Watch → Build → Grow model
 */

const pillars = [
  {
    id: 1,
    number: "01",
    icon: "📺",
    title: "WATCH",
    subtitle: "Interactive Learning",
    description: "Bite-sized micro-courses designed for agile learning. No boring lectures—just engaging, 10-minute animated videos.",
    features: [
      "1000+ minutes of content",
      "Self-paced learning",
      "Accessible anytime, anywhere"
    ],
    stat: "1000+",
    statLabel: "Minutes"
  },
  {
    id: 2,
    number: "02",
    icon: "🛠️",
    title: "BUILD",
    subtitle: "Hands-On Projects",
    description: "Get DIY hardware kits shipped to your doorstep. Build real engineering projects with Arduino, Raspberry Pi, and more.",
    features: [
      "25+ components in kit",
      "10+ hands-on experiments",
      "Real-world applications"
    ],
    stat: "20+",
    statLabel: "Projects"
  },
  {
    id: 3,
    number: "03",
    icon: "🌱",
    title: "GROW",
    subtitle: "Career Ready",
    description: "Earn industry-recognized certificates, build your portfolio, and get placement support to land your dream engineering job.",
    features: [
      "Program completion certificate",
      "Portfolio of projects",
      "95% placement success rate"
    ],
    stat: "95%",
    statLabel: "Success Rate"
  }
];

export default function ValueProposition() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container-responsive">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-4">
            How It Works
          </span>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-text-strong mb-6">
            How We Transform Your Career
          </h2>
          <p className="text-base text-text-weak max-w-content mx-auto">
            Our proven three-pillar approach, inspired by{' '}
            <a 
              href="https://sapientury.wixsite.com/sukumar123/dyka-program" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              our successful DYKA program
            </a>
            , takes you from theory to industry-ready engineer.
          </p>
        </motion.div>

        {/* Three Pillars */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2 
              }}
              className="relative"
            >
              {/* Connection Line - Desktop Only */}
              {index < 2 && (
                <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary to-primary/20 z-0"></div>
              )}

              <div className="relative bg-white border-2 border-border hover:border-primary rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 h-full">
                {/* Number Badge */}
                <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {pillar.number}
                </div>

                {/* Icon */}
                <div className="text-5xl mb-4 mt-2">{pillar.icon}</div>

                {/* Title */}
                <h3 className="text-3xl font-bold text-primary mb-2">{pillar.title}</h3>
                <p className="text-sm font-semibold text-text-weak uppercase tracking-wide mb-4">
                  {pillar.subtitle}
                </p>

                {/* Description */}
                <p className="text-base text-text leading-relaxed mb-6">
                  {pillar.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {pillar.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <svg className="w-5 h-5 text-primary mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                      </svg>
                      <span className="text-text-strong">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Stat */}
                <div className="pt-6 border-t border-border">
                  <div className="text-4xl font-bold text-primary mb-1">{pillar.stat}</div>
                  <div className="text-sm font-medium text-text-weak uppercase tracking-wide">{pillar.statLabel}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Agile Learning Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-2xl p-8 lg:p-12 text-center max-w-content mx-auto"
        >
          <div className="text-3xl mb-4">💡</div>
          <h3 className="text-2xl lg:text-3xl font-bold text-text-strong mb-4">
            "Be Agile and Less Fragile!"
          </h3>
          <p className="text-lg text-text leading-relaxed">
            Our agile learning methodology focuses on{' '}
            <span className="font-semibold text-primary">bite-sized personalized information</span>,{' '}
            <span className="font-semibold text-primary">emotion-rich hands-on experiences</span>, and{' '}
            <span className="font-semibold text-primary">learn-by-doing through flipped classroom</span> approach.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

