'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

/**
 * Project Video Showcase Component
 * CRITICAL: Videos are in PORTRAIT mode (9:16 aspect ratio)
 * Showcases at least 6 student projects with professional presentation
 */

const projectVideos = [
  {
    id: 1,
    title: "Smart Dustbin Project",
    student: "Harshitha R",
    university: "Bangalore University",
    technology: "Arduino + Ultrasonic Sensor",
    videoPath: "/Assets/Student work - Dyka & Pico/10 - Harshitha R_ Smart Dustbin Project (1).mp4",
    thumbnail: "/Assets/Stock Photos of students/1.png"
  },
  {
    id: 2,
    title: "Social Distancing Device",
    student: "Devika Renjith",
    university: "RVCE",
    technology: "Arduino + Sensors",
    videoPath: "/Assets/Student work - Dyka & Pico/03 - Arduino Social Distancing Device - Devika renjith.mp4",
    thumbnail: "/Assets/Stock Photos of students/2.png"
  },
  {
    id: 3,
    title: "Smart Alarm System",
    student: "G. Ajitha",
    university: "BIT",
    technology: "Arduino + PIR + LCD",
    videoPath: "/Assets/Student work - Dyka & Pico/07 - G.Ajitha project (1).mp4",
    thumbnail: "/Assets/Stock Photos of students/3.png"
  },
  {
    id: 4,
    title: "LED & Buzzer Timer",
    student: "Satwik Hegde",
    university: "National Institute of Engineering",
    technology: "Arduino + LED + Buzzer",
    videoPath: "/Assets/Student work - Dyka & Pico/06 - 9to0 with LEDnBuzzer _ Satwik hegde.mp4",
    thumbnail: "/Assets/Stock Photos of students/4.png"
  },
  {
    id: 5,
    title: "Burglar Alarm Clock",
    student: "Ameenula Hassan",
    university: "Bangalore Institute of Technology",
    technology: "Arduino + Motion Detection",
    videoPath: "/Assets/Student work - Dyka & Pico/09 - Burglur Alarm clock (1).mp4",
    thumbnail: "/Assets/Stock Photos of students/1.png"
  },
  {
    id: 6,
    title: "Arduino Engineering Project",
    student: "Anushkka Dhamija",
    university: "RVCE",
    technology: "Arduino + Mixed Components",
    videoPath: "/Assets/Student work - Dyka & Pico/04 - Anushkka Dhamija (1).mp4",
    thumbnail: "/Assets/Stock Photos of students/2.png"
  }
];

export default function ProjectVideoShowcase() {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);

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
            Student Success Stories
          </span>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
            Real Projects, Measurable Impact
          </h2>
          <p className="text-xl text-text-weak max-w-content mx-auto">
            Watch what our students have built. These are real engineering projects by real students,
            inspired by our{' '}
            <a 
              href="https://sapientury.wixsite.com/sukumar123/dyka-program" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              hands-on DYKA
            </a>
            {' '}and{' '}
            <a 
              href="https://sapientury.wixsite.com/sukumar123/pico-program" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              PICO programs
            </a>.
          </p>
        </motion.div>

        {/* Video Grid - PORTRAIT MODE (9:16) */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
          {projectVideos.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1 
              }}
            >
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white border-2 border-border hover:border-primary rounded-xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedVideo(project.id)}
              >
                {/* Video Container - PORTRAIT 9:16 aspect ratio */}
                <div className="relative w-full" style={{ aspectRatio: '9/16' }}>
                  <video
                    className="w-full h-full object-cover"
                    controls
                    preload="metadata"
                    poster={project.thumbnail}
                  >
                    <source src={project.videoPath} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>

                {/* Project Info */}
                <div className="p-4">
                  <h3 className="font-bold text-sm text-text-strong mb-1 line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-xs text-text-weak mb-2">
                    {project.student}
                  </p>
                  <div className="flex items-center text-xs text-primary font-medium">
                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                    </svg>
                    {project.university}
                  </div>
                  <div className="mt-2 pt-2 border-t border-border">
                    <span className="text-xs font-mono text-text-weak bg-background-muted px-2 py-1 rounded">
                      {project.technology}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">10,000+</div>
            <div className="text-sm text-text-weak uppercase tracking-wide font-medium">Students Trained</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-text-weak uppercase tracking-wide font-medium">Projects Built</div>
          </div>
          <div className="text-center">
            <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">45+</div>
            <div className="text-sm text-text-weak uppercase tracking-wide font-medium">Partner Universities</div>
          </div>
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="/solutions/students/stem-programs"
            className="inline-flex items-center px-8 py-4 bg-primary text-white rounded-xl font-bold text-lg hover:bg-primary-dark hover:scale-105 transition-all shadow-lg hover:shadow-xl"
          >
            Start Building Your Projects
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
