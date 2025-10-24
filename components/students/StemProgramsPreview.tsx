'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

/**
 * STEM Programs Preview Component
 * Showcases DYKA and PICO programs
 * References: 
 * - https://sapientury.wixsite.com/sukumar123/dyka-program
 * - https://sapientury.wixsite.com/sukumar123/pico-program
 */

const programs = [
  {
    id: 'dyka',
    name: 'DYKA',
    fullName: 'Do You Know Arduino?',
    tagline: 'Arduino Mastery Program',
    description: 'Learn C programming and circuit design with Arduino. Hands-on projects with DIY hardware kits.',
    image: '/Assets/DYKA photos/Arduino board.webp',
    altImage: '/Assets/DYKA photos/arduino bot.webp',
    duration: '1000+ minutes',
    projects: '10+ experiments',
    certificate: 'Yes',
    pricing: 'Starting ₹1,000',
    features: [
      'Arduino UNO Kit',
      'C Programming',
      'Sensors & Actuators',
      'TinkerCAD Simulation',
      '25+ Components',
      'One-on-one Mentorship'
    ],
    technologies: ['Arduino', 'C', 'TinkerCAD', 'Embedded Systems'],
    link: '/solutions/students/stem-programs#dyka',
    available: true,
    reference: 'https://sapientury.wixsite.com/sukumar123/dyka-program'
  },
  {
    id: 'pico',
    name: 'PICO',
    fullName: 'Get Set Go with PICO!',
    tagline: 'Raspberry Pi Mastery',
    description: 'Learn Python and IoT with Raspberry Pi Pico. Build intelligent systems with sensors.',
    image: '/Assets/Pico photos/raspberry-pi.png',
    altImage: '/Assets/Pico photos/Raspberry_Pi_Pico_transfer.webp',
    duration: '800+ minutes',
    projects: '8+ experiments',
    certificate: 'Yes',
    pricing: 'Coming Soon',
    features: [
      'Raspberry Pi Pico',
      'MicroPython Programming',
      'IoT Sensors',
      'WokWi Simulator',
      'Real-world Projects',
      'Expert Support'
    ],
    technologies: ['Raspberry Pi', 'Python', 'IoT', 'WokWi'],
    link: '/solutions/students/stem-programs#pico',
    available: false,
    reference: 'https://sapientury.wixsite.com/sukumar123/pico-program'
  }
];

export default function StemProgramsPreview() {
  return (
    <section className="py-16 lg:py-20 bg-background-muted">
      <div className="container-responsive">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-sm font-bold text-primary uppercase tracking-wider mb-4">
            Our Programs
          </span>
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-text-strong mb-4">
            Hands-On STEM Programs
          </h2>
          <p className="text-base text-text-weak max-w-content mx-auto">
            DIY kits, interactive courses, and real projects that transform you into an engineer.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto mb-12">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2 
              }}
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white border-2 border-border hover:border-primary rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 h-full"
              >
                {/* Image Section */}
                <div className="relative h-48 bg-gradient-to-br from-primary/5 to-primary/10 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="relative w-full h-full">
                      <Image
                        src={program.image}
                        alt={program.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                  {/* Badge */}
                  {!program.available && (
                    <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-bold">
                      Coming Soon
                    </div>
                  )}
                  {program.available && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                      Enroll Now
                    </div>
                  )}
                </div>

                {/* Content Section */}
                <div className="p-6">
                  {/* Title */}
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-primary mb-1">{program.name}</h3>
                    <p className="text-base font-semibold text-text mb-1">{program.fullName}</p>
                    <p className="text-xs text-text-weak uppercase tracking-wide">{program.tagline}</p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-text leading-relaxed mb-4">
                    {program.description}
                  </p>

                  {/* Quick Stats */}
                  <div className="flex gap-6 mb-4 pb-4 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">⏱️</span>
                      <div>
                        <div className="text-base font-bold text-primary">{program.duration}</div>
                        <div className="text-xs text-text-weak">Content</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">🎯</span>
                      <div>
                        <div className="text-base font-bold text-primary">{program.projects}</div>
                        <div className="text-xs text-text-weak">Projects</div>
                      </div>
                    </div>
                  </div>

                  {/* Key Features - Condensed */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {program.features.slice(0, 4).map((feature, idx) => (
                        <span 
                          key={idx}
                          className="text-xs bg-background-muted text-text-strong px-3 py-1 rounded-full border border-border"
                        >
                          ✓ {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-4 border-t border-border">
                    <Link
                      href={program.link}
                      className={`w-full block text-center px-6 py-3 rounded-xl font-bold transition-all ${
                        program.available
                          ? 'bg-primary text-white hover:bg-primary-dark hover:scale-105'
                          : 'bg-border text-text-weak cursor-not-allowed'
                      }`}
                    >
                      {program.available ? 'Learn More →' : 'Coming Soon'}
                    </Link>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Link
            href="/solutions/students/stem-programs"
            className="inline-flex items-center px-6 py-3 bg-white text-primary border-2 border-primary rounded-xl font-bold text-base hover:bg-primary hover:text-white transition-all"
          >
            View Full Curriculum →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
