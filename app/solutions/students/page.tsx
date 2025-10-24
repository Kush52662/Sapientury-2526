'use client';

import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import StudentPainPoints from '@/components/students/StudentPainPoints';
import StatsCounter from '@/components/students/StatsCounter';
import ValueProposition from '@/components/students/ValueProposition';
import StemProgramsPreview from '@/components/students/StemProgramsPreview';
import ProjectVideoShowcase from '@/components/students/ProjectVideoShowcase';
import JackMaQuote from '@/components/students/JackMaQuote';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

/**
 * Enterprise-Grade Students Page
 * 
 * References to previous versions:
 * - https://sapientury.wixsite.com/sukumar123
 * - https://sapientury.wixsite.com/sukumar123/dyka-program
 * - https://sapientury.wixsite.com/sukumar123/pico-program
 * 
 * Design Philosophy:
 * - Matches Universities page professionalism
 * - Incorporates authentic Sapientury DNA
 * - Enterprise-grade B2B SaaS aesthetic
 * - Conversion-optimized layout
 */

export default function StudentsPage() {
  return (
    <main className="min-h-screen bg-background-DEFAULT">
      <Navigation />

      {/* Hero Section - Enterprise Style (Matching Universities Page) */}
      <EnterpriseHero />

      {/* Stats Dashboard - Data-Driven Proof */}
      <StatsCounter />

      {/* Student Pain Points - Version 1 Inspired */}
      <StudentPainPoints />

      {/* Value Proposition - Watch, Build, Grow */}
      <ValueProposition />

      {/* STEM Programs Preview - DYKA & PICO */}
      <StemProgramsPreview />

      {/* Project Video Showcase - Real Student Work */}
      <ProjectVideoShowcase />

      {/* Success Stories - Enterprise Testimonials */}
      <SuccessStories />

      {/* University Partners & Trust Indicators */}
      <TrustSection />

      {/* Jack Ma Quote - Vision Statement */}
      <JackMaQuote />

      {/* Final CTA - Conversion Optimized */}
      <FinalCTA />

      <Footer />
    </main>
  );
}

// Enterprise Hero Component (Matching Universities Page)
function EnterpriseHero() {
  const [mounted, setMounted] = useState(false);
  const [currentMetric, setCurrentMetric] = useState(0);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentMetric((prev) => (prev + 1) % 3);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const metrics = [
    { label: 'Students Trained', value: '10,000+', icon: '👥' },
    { label: 'Projects Completed', value: '5,400+', icon: '⚙️' },
    { label: 'Placement Rate', value: '92%', icon: '🎯' },
  ];

  return (
    <section className="relative min-h-[90vh] bg-gradient-to-br from-primary via-primary/90 to-primary-dark overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {mounted && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            initial={{ 
              x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0, 
              y: typeof window !== 'undefined' ? Math.random() * window.innerHeight : 0
            }}
            animate={{
              x: [null, typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0],
              y: [null, typeof window !== 'undefined' ? Math.random() * window.innerHeight : 0],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Geometric Grid Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="student-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#student-grid)" />
        </svg>
      </div>

      <div className="container-responsive relative z-10 section-padding-spacious">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Government Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8 border border-white/30"
            >
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-sm">Trusted by 10,000+ Students</div>
                <div className="text-white/80 text-xs">45+ Top Universities</div>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
            >
              Transform Your
              <br />
              <span className="text-primary-light">Engineering Career</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-xl text-white/90 mb-8 leading-relaxed"
            >
              Build real projects. Master in-demand skills. Get hired faster. Join students who transformed from degree-holders to true engineers.
            </motion.p>

            {/* Animated Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="grid grid-cols-3 gap-6 mb-10"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white">10K+</div>
                <div className="text-sm text-white/70">Students</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">5.4K+</div>
                <div className="text-sm text-white/70">Projects</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">92%</div>
                <div className="text-sm text-white/70">Placed</div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/solutions/students/stem-programs"
                className="group relative px-8 py-4 bg-white text-primary font-bold rounded-xl overflow-hidden transition-all hover:scale-105"
              >
                <span className="relative z-10">Explore Programs</span>
                <div className="absolute inset-0 bg-primary-light transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  Explore Programs →
                </span>
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
              >
                Talk to Advisor
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: Animated Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl">
              <div className="text-white/80 text-sm font-bold mb-4">Live Student Metrics</div>
              
              {/* Cycling Metrics */}
              <div className="relative h-24 mb-6">
                {metrics.map((metric, index) => (
                  <motion.div
                    key={index}
                    className="absolute inset-0 flex items-center justify-between"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ 
                      opacity: currentMetric === index ? 1 : 0,
                      y: currentMetric === index ? 0 : 20
                    }}
                    transition={{ duration: 0.5 }}
                  >
                    <div>
                      <div className="text-white/60 text-sm mb-1">{metric.label}</div>
                      <div className="text-white text-4xl font-bold">{metric.value}</div>
                    </div>
                    <div className="text-5xl">{metric.icon}</div>
                  </motion.div>
                ))}
              </div>
              
              {/* Mini Charts */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="text-white/60 text-xs mb-2">Skills Mastered</div>
                  <div className="text-white text-2xl font-bold">8.2/10</div>
                  <div className="h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-primary-light"
                      initial={{ width: 0 }}
                      animate={{ width: "82%" }}
                      transition={{ duration: 1.5, delay: 1 }}
                    />
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="text-white/60 text-xs mb-2">Project Success</div>
                  <div className="text-white text-2xl font-bold">95%</div>
                  <div className="h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: "95%" }}
                      transition={{ duration: 1.5, delay: 1.2 }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <motion.div
              className="absolute -top-6 -right-6 w-24 h-24 bg-primary-light/20 rounded-full blur-2xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <motion.div
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-2xl"
              animate={{ scale: [1.2, 1, 1.2] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Success Stories Component
function SuccessStories() {
  const stories = [
    {
      id: 1,
      name: 'Priya Sharma',
      role: 'IoT Engineer',
      company: 'Zomato',
      salary: '₹8.5L',
      image: '/Assets/Stock Photos of students/2.png',
      quote: 'DYKA program gave me the hands-on experience that got me my dream job. The Arduino projects I built helped me stand out in interviews.',
      university: 'Bangalore University',
      program: 'DYKA'
    },
    {
      id: 2,
      name: 'Arjun Patel',
      role: 'Embedded Systems Engineer',
      company: 'Tech Startup',
      salary: '₹7.2L',
      image: '/Assets/Stock Photos of students/3.png',
      quote: 'The Raspberry Pi Pico projects during PICO helped me master Python and land my first engineering role.',
      university: 'RVCE',
      program: 'PICO'
    },
    {
      id: 3,
      name: 'Sneha Reddy',
      role: 'Software Developer',
      company: 'Product Company',
      salary: '₹9.1L',
      image: '/Assets/Stock Photos of students/4.png',
      quote: 'Sapientury transformed my career. From theory to real projects, I became industry-ready in just 3 months.',
      university: 'BIT',
      program: 'DYKA'
    },
  ];

  return (
    <section className="section-padding bg-background-muted">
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
            Career Transformations
          </span>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
            From Students to Engineers
          </h2>
          <p className="text-xl text-text-weak max-w-content mx-auto">
            Real stories from real students who transformed their careers through hands-on learning.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {stories.map((story, index) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.2 
              }}
            >
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white border-2 border-border hover:border-primary rounded-2xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 h-full flex flex-col"
              >
                {/* Quote Icon */}
                <div className="text-4xl text-primary/20 mb-4">"</div>

                {/* Quote */}
                <p className="text-base text-text leading-relaxed mb-6 flex-grow">
                  {story.quote}
                </p>

                {/* Student Info */}
                <div className="flex items-center pt-6 border-t border-border">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4 flex-shrink-0">
                    <Image
                      src={story.image}
                      alt={story.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-grow">
                    <div className="font-bold text-text-strong mb-1">{story.name}</div>
                    <div className="text-sm text-primary font-semibold mb-1">
                      {story.role} at {story.company}
                    </div>
                    <div className="text-xs text-text-weak">
                      {story.salary} • {story.university}
                    </div>
                    <div className="mt-2">
                      <span className="text-xs font-mono bg-primary/10 text-primary px-2 py-1 rounded">
                        {story.program}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Trust & Credibility Section
function TrustSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container-responsive">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
            Trusted by India's Leading Universities
          </h2>
          <p className="text-xl text-text-weak max-w-content mx-auto">
            45+ universities and 10,000+ students trust Sapientury for engineering education transformation.
          </p>
        </motion.div>

        {/* Recognition Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-2xl p-8 text-center"
          >
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="font-bold text-xl text-text-strong mb-2">IIE Global Award</h3>
            <p className="text-text-weak mb-4">Social Impact Winner across 16 countries</p>
            <div className="text-sm text-primary font-semibold">International Recognition</div>
          </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-2xl p-8 text-center"
          >
            <div className="text-5xl mb-4">🤝</div>
            <h3 className="font-bold text-xl text-text-strong mb-2">Government Partnership</h3>
            <p className="text-text-weak mb-4">Karnataka Digital Economy Mission (KDEM)</p>
            <div className="text-sm text-primary font-semibold">NEP 2020 Aligned</div>
            </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-2xl p-8 text-center"
          >
            <div className="text-5xl mb-4">📰</div>
            <h3 className="font-bold text-xl text-text-strong mb-2">Featured In Media</h3>
            <p className="text-text-weak mb-4">The Hindu, Times of India, Deccan Herald</p>
            <div className="text-sm text-primary font-semibold">National Coverage</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Final CTA Component
function FinalCTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary via-primary/95 to-primary-dark">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-content-wide mx-auto text-center text-white"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your Engineering Career?
          </h2>
          <p className="text-xl lg:text-2xl text-white/90 mb-10">
            Join 10,000+ students building real projects and landing dream jobs.
            Start your journey from degree-holder to true engineer today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <Link
              href="/solutions/students/stem-programs"
              className="px-10 py-5 bg-white text-primary rounded-xl font-bold text-xl hover:bg-primary-light hover:text-white hover:scale-105 transition-all shadow-2xl"
            >
              Explore Programs →
            </Link>
            <Link
              href="/contact"
              className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl font-bold text-xl hover:bg-white hover:text-primary transition-all"
            >
              Schedule a Demo
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/80">
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>45+ universities trust us</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>Government partnership</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
