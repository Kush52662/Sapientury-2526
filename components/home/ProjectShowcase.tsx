'use client';

import { motion } from 'framer-motion';
import PageSection from '../shared/PageSection';
import SectionHeader from '../shared/SectionHeader';

const projects = [
  {
    id: 1,
    title: 'Smart Dustbin',
    student: 'Harshitha R',
    university: 'Bangalore University',
    description: 'IoT-enabled waste management system with automatic lid opening',
    image: '/Assets/Student work - Dyka & Pico/pico project_edited.png',
    video: '/Assets/Student work - Dyka & Pico/10 - Harshitha R_ Smart Dustbin Project (1).mp4',
    technologies: ['Arduino', 'Ultrasonic Sensor', 'Servo Motor'],
    category: 'IoT'
  },
  {
    id: 2,
    title: 'Social Distancing Device',
    student: 'Devika Renjith',
    university: 'RVCE',
    description: 'Wearable device that alerts when social distancing is violated',
    image: '/Assets/DYKA photos/arduino bot.webp',
    video: '/Assets/Student work - Dyka & Pico/03 - Arduino Social Distancing Device - Devika renjith.mp4',
    technologies: ['Arduino', 'Ultrasonic Sensor', 'Buzzer'],
    category: 'Safety'
  },
  {
    id: 3,
    title: 'Burglar Alarm Clock',
    student: 'G.Ajitha',
    university: 'BIT',
    description: 'Smart alarm system with motion detection and alert functionality',
    image: '/Assets/DYKA photos/tinker cad_edited.png',
    video: '/Assets/Student work - Dyka & Pico/09 - Burglur Alarm clock (1).mp4',
    technologies: ['Arduino', 'PIR Sensor', 'LCD Display'],
    category: 'Security'
  },
  {
    id: 4,
    title: 'LED Counter Display',
    student: 'Satwik Hegde',
    university: 'NMIT',
    description: 'Digital counter with LED display and buzzer notifications using Raspberry Pi Pico',
    image: '/Assets/DYKA photos/tinker cad app.webp',
    video: '/Assets/Student work - Dyka & Pico/06 - 9to0 with LEDnBuzzer _ Satwik hegde.mp4',
    technologies: ['Raspberry Pi Pico', 'MicroPython', 'LED Matrix'],
    category: 'Display'
  }
];

export default function ProjectShowcase() {
  return (
    <PageSection background="default">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader
          eyebrow="Student Projects"
          title="Real Projects, Real Impact"
          subtitle="See the amazing IoT solutions our students have built using Arduino and Raspberry Pi"
        />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8 mt-16">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-border rounded-xl shadow-card hover:shadow-card-hover transition-all overflow-hidden"
          >
            {/* Project Image/Video */}
            <div className="relative h-48 bg-background-subtle">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z"/>
                  </svg>
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full">
                  {project.category}
                </span>
                <span className="text-sm text-text-weak truncate">{project.university}</span>
              </div>

              <h3 className="font-bold text-lg text-text-strong mb-2 truncate">{project.title}</h3>
              <p className="text-base text-text mb-4 line-clamp-2">{project.description}</p>

              {/* Student Info */}
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-bold text-sm">👨‍💻</span>
                </div>
                <div>
                  <div className="text-base font-bold text-text-strong truncate">{project.student}</div>
                  <div className="text-sm text-text-weak">Student</div>
                </div>
              </div>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex}
                    className="px-2 py-1 bg-background-subtle text-text text-sm rounded-lg truncate"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-16 text-center"
      >
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 overflow-hidden">
          <h3 className="text-2xl font-bold text-text-strong mb-4">
            Ready to Build Your Own Project?
          </h3>
          <p className="text-base text-text mb-6 max-w-2xl mx-auto">
            Join thousands of students who are building real IoT solutions and landing their dream internships.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.freshtern.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base h-12 px-8"
            >
              Start Building
            </a>
            <a
              href="/programs/dyka"
              className="btn-secondary text-base h-12 px-8"
            >
              Explore DYKA
            </a>
          </div>
        </div>
      </motion.div>
    </PageSection>
  );
}
