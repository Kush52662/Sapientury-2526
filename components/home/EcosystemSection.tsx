'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import PageSection from '../shared/PageSection';
import SectionHeader from '../shared/SectionHeader';

const ecosystemItems = [
  {
    id: 'student',
    title: 'Are you a Student?',
    description: "Looking to intern with high-growth startups? We'll train, guide, and place you into the best startup for your role!",
    buttonText: "I'm a Student!",
    buttonLink: '/solutions/students',
    image: '/Assets/Stock Photos of students/2.png',
    imageAlt: 'Student with backpack and phone',
    imagePosition: 'right',
  },
  {
    id: 'startup',
    title: 'Are you a Startup?',
    description: "Growing startup needing hands on deck? We'll match trained interns to your specific needs!",
    buttonText: "I'm a Startup!",
    buttonLink: '/solutions/startups',
    image: '/Assets/Stock Photos of students/3.png',
    imageAlt: 'Professional with backpack',
    imagePosition: 'left',
  },
  {
    id: 'university',
    title: 'Are you a University?',
    description: "Digital transformation with SapienLMS, Chiguru induction, and placement support to modernize your institution.",
    buttonText: "Partner With Us",
    buttonLink: '/solutions/universities',
    image: '/Assets/DSC_3095.jpg',
    imageAlt: 'University campus and students',
    imagePosition: 'right',
  },
];

export default function EcosystemSection() {
  return (
    <PageSection id="ecosystem" background="surface">
      <div className="container-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeader
            eyebrow="Solutions"
            title="Who Are You?"
            subtitle="Tailored solutions for students and startups in our ecosystem"
          />
        </motion.div>
      </div>

      <div className="container-responsive space-y-8 mt-16">
        {ecosystemItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15, duration: 0.6 }}
            className="bg-white border-2 border-border rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:border-primary"
          >
            <div className={`grid lg:grid-cols-2 gap-0 items-center ${
              item.imagePosition === 'right' ? 'lg:grid-flow-dense' : ''
            }`}>
              {/* Image Side */}
              <div className={`relative h-80 lg:h-96 ${
                item.imagePosition === 'right' ? 'lg:col-start-2' : ''
              }`}>
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content Side */}
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <h3 className="font-heading text-2xl font-bold text-text-strong mb-4">
                  {item.title}
                </h3>
                <p className="text-text text-base mb-6 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
                <Link
                  href={item.buttonLink}
                  className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white rounded-xl font-bold text-base hover:bg-primary-dark hover:scale-105 transition-all shadow-lg w-fit"
                >
                  {item.buttonText}
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </PageSection>
  );
}
