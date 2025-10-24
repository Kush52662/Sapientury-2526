'use client';

import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function UniversitiesPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Animated Hero Section */}
      <AnimatedHero />
      
      {/* Minimal Service Overview */}
      <MinimalServiceOverview />
      
      {/* SapienLMS Deep Dive */}
      <SapienLMSSection />
      
      {/* Chiguru @ Karnataka - DEDICATED LARGE SECTION */}
      <ChiguruSection />
      
      {/* InternsFair Platform */}
      <InternsFairSection />
      
      {/* Bespoke Services */}
      <BespokeServicesSection />
      
      {/* Enhanced Partner Universities */}
      <PartnerUniversitiesSection />
      
      {/* Final CTA */}
      <FinalCTA />
      
      <Footer />
    </main>
  );
}

// Animated Hero Component
function AnimatedHero() {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-[90vh] bg-gradient-to-br from-primary via-primary/90 to-primary-dark overflow-hidden">
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {mounted && [...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * window.innerHeight 
            }}
            animate={{
              x: [null, Math.random() * window.innerWidth],
              y: [null, Math.random() * window.innerHeight],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      {/* Geometric Shapes */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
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
                <div className="text-white font-bold text-sm">Government Partnership</div>
                <div className="text-white/80 text-xs">KDEM & Govt. of Karnataka</div>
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
              <span className="text-primary-light">Institution</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-xl text-white/90 mb-8 leading-relaxed"
            >
              Complete digital transformation solutions for Engineering & Tech Higher Educational Institutes. Government-backed, NEP 2020 compliant.
            </motion.p>

            {/* Animated Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="grid grid-cols-3 gap-6 mb-10"
            >
              <AnimatedCounter end={45} suffix="+" label="Universities" />
              <AnimatedCounter end={10000} suffix="+" label="Students" />
              <AnimatedCounter end={98} suffix="%" label="Satisfaction" />
            </motion.div>

            {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/contact"
                className="group relative px-8 py-4 bg-white text-primary font-bold rounded-xl overflow-hidden transition-all hover:scale-105"
              >
                <span className="relative z-10">Schedule Demo</span>
                <div className="absolute inset-0 bg-primary-light transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  Schedule Demo →
                </span>
              </Link>
              <a
                href="#services" 
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
              >
                Explore Services
              </a>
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
              <div className="text-white/80 text-sm font-bold mb-4">Live Platform Metrics</div>
              
              {/* Cycling Metrics */}
              <CyclingMetrics />
              
              {/* Mini Charts */}
              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="text-white/60 text-xs mb-2">Student Engagement</div>
                  <div className="text-white text-2xl font-bold">94%</div>
                  <div className="h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-primary-light"
                      initial={{ width: 0 }}
                      animate={{ width: "94%" }}
                      transition={{ duration: 1.5, delay: 1 }}
                    />
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="text-white/60 text-xs mb-2">Course Completion</div>
                  <div className="text-white text-2xl font-bold">87%</div>
                  <div className="h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: "87%" }}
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

// Animated Counter Component
function AnimatedCounter({ end, suffix = '', label }: { end: number; suffix?: string; label: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
      let start = 0;
      const duration = 2000;
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [isInView, end, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl font-bold text-white">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-white/70">{label}</div>
    </div>
  );
}

// Cycling Metrics Component
function CyclingMetrics() {
  const metrics = [
    { label: 'Active Students', value: '8,547', icon: '👥' },
    { label: 'Courses Completed', value: '12,340', icon: '✅' },
    { label: 'Placement Rate', value: '92%', icon: '🎯' },
  ];
  
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % metrics.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-24">
      {metrics.map((metric, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 flex items-center justify-between"
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: current === index ? 1 : 0,
            y: current === index ? 0 : 20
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
  );
}

// Reimagined Service Overview - Modern & Engaging
function MinimalServiceOverview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeService, setActiveService] = useState(0);

  const services = [
    {
      name: 'SapienLMS',
      description: 'Mobile-First Learning Platform',
      tagline: 'Engage students anywhere, anytime with our native mobile LMS',
      stats: { key: 'Active Users', value: '8,500+' },
      gradient: 'from-blue-500 to-blue-600',
      emoji: '📱',
      color: 'blue'
    },
    {
      name: 'Chiguru @ Karnataka',
      description: 'Government-Backed Induction',
      tagline: '21-day student induction program certified by KDEM',
      stats: { key: 'Students Inducted', value: '10,000+' },
      gradient: 'from-green-500 to-emerald-600',
      emoji: '🌱',
      color: 'green'
    },
    {
      name: 'InternsFair',
      description: 'Placement Solutions',
      tagline: 'Connect students with 200+ startups for internships and jobs',
      stats: { key: 'Placements', value: '5,000+' },
      gradient: 'from-purple-500 to-purple-600',
      emoji: '💼',
      color: 'purple'
    },
    {
      name: 'Bespoke Services',
      description: 'Custom Solutions',
      tagline: 'Tailored digital solutions designed for your unique needs',
      stats: { key: 'Happy Clients', value: '45+' },
      gradient: 'from-orange-500 to-red-500',
      emoji: '⚙️',
      color: 'orange'
    }
  ];

  return (
    <section ref={ref} id="services" className="relative py-24 bg-gradient-to-b from-white via-primary/5 to-white overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-primary-light/10 rounded-full blur-3xl" />
      </div>

      <div className="container-responsive relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20 max-w-content mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block"
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-6 py-3 rounded-full mb-6">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span className="text-primary text-sm font-bold uppercase tracking-wider">Our Services</span>
            </div>
          </motion.div>
          <h2 className="font-heading text-2xl font-bold text-text-strong mb-6">
            Complete Digital Transformation Suite
          </h2>
          <p className="text-base text-text">
            Four integrated solutions working together to modernize your institution
          </p>
        </motion.div>

        {/* Interactive Service Cards - 2x2 Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              onMouseEnter={() => setActiveService(index)}
              className="group relative"
            >
              {/* Card */}
              <div className={`relative bg-white rounded-2xl p-8 border-2 transition-all duration-500 cursor-pointer overflow-hidden ${
                activeService === index 
                  ? 'border-primary shadow-2xl scale-105' 
                  : 'border-border hover:border-primary/50 shadow-card hover:shadow-card-hover'
              }`}>
                
                {/* Gradient Overlay - Appears on Active */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                />
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Icon & Badge */}
                  <div className="flex items-start justify-between mb-6">
                    <motion.div
                      className={`flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                    >
                      <span className="text-4xl">{service.emoji}</span>
                    </motion.div>
                    
                    {/* Live Indicator */}
                    {activeService === index && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex items-center space-x-1.5 bg-success/10 px-3 py-1.5 rounded-full"
                      >
                        <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
                        <span className="text-xs font-bold text-success">Active</span>
                      </motion.div>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-heading text-lg font-bold text-text-strong mb-2">
                    {service.name}
                  </h3>
                  <p className="text-sm text-text-weak mb-1 font-semibold">
                    {service.description}
                  </p>
                  <p className="text-base text-text mb-6 leading-relaxed">
                    {service.tagline}
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-between pt-6 border-t border-border/50">
                    <div>
                      <div className="text-xs text-text-weak mb-1">{service.stats.key}</div>
                      <div className="text-lg font-bold text-primary">{service.stats.value}</div>
                    </div>
                    
                    {/* Arrow */}
                    <motion.div
                      className="flex items-center justify-center w-10 h-10 rounded-full bg-primary/10 group-hover:bg-primary transition-colors"
                      whileHover={{ x: 5 }}
                    >
                      <svg className="w-5 h-5 text-primary group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </motion.div>
                  </div>
                </div>

                {/* Decorative Corner Element */}
                <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${service.gradient} opacity-10 rounded-full blur-2xl group-hover:opacity-20 transition-opacity`} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-base text-text-weak mb-6">
            Explore detailed information about each service below
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10"
          >
            <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// SapienLMS Deep Dive Section
function SapienLMSSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: '📱', title: 'Mobile-First Design', description: 'Native mobile app for iOS and Android with offline support' },
    { icon: '🎮', title: 'Gamification', description: 'Points, badges, leaderboards to boost engagement' },
    { icon: '📊', title: 'Advanced Analytics', description: 'Real-time insights on student progress and performance' },
    { icon: '👨‍🏫', title: 'Faculty Support', description: 'Comprehensive training and ongoing technical support' },
    { icon: '🔗', title: 'Integration Ready', description: 'Seamless integration with existing university systems' },
    { icon: '✅', title: 'NEP 2020 Compliant', description: 'Fully aligned with National Education Policy 2020' },
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="container-responsive">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10">
              <img 
                src="/Assets/SapienLMS/mobile.png" 
                alt="SapienLMS Mobile App" 
                className="w-full max-w-md mx-auto drop-shadow-2xl"
              />
            </div>
            
            {/* Floating Feature Cards */}
            <motion.div
              className="absolute top-10 -right-4 bg-primary text-white px-4 py-2 rounded-xl shadow-lg text-sm font-bold"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              📈 94% Engagement
            </motion.div>
            <motion.div
              className="absolute bottom-10 -left-4 bg-primary-light text-white px-4 py-2 rounded-lg shadow-lg text-sm font-bold"
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            >
              ✅ 87% Completion
            </motion.div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
              </svg>
              <span className="text-primary font-bold text-sm">University LMS Platform</span>
            </div>

            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
              SapienLMS
            </h2>

            <p className="text-text text-lg mb-8 leading-relaxed">
              A complete mobile-first Learning Management System designed specifically for engineering colleges. 
              Deliver courses, engage students, and track academic progress—all from one powerful platform.
            </p>

            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <div className="text-2xl">{feature.icon}</div>
                  <div>
                    <h4 className="font-bold text-text-strong text-sm mb-1">{feature.title}</h4>
                    <p className="text-text text-xs">{feature.description}</p>
                  </div>
            </motion.div>
          ))}
            </div>

            <Link 
              href="/contact" 
              className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all hover:scale-105"
            >
              Schedule Live Demo
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Chiguru @ Karnataka - DEDICATED LARGE SECTION
function ChiguruSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeModule, setActiveModule] = useState(0);

  const modules = [
    {
      number: 1,
      title: '7 Survival Skills for 21st Century',
      description: 'Globally encouraged survival skills to navigate modern challenges',
      icon: '🌟',
      color: 'from-primary to-primary-light'
    },
    {
      number: 2,
      title: 'Teen to Adult Transition',
      description: 'Essential Adult 101 topics like personal finance and time management',
      icon: '🎯',
      color: 'from-primary-light to-secondary'
    },
    {
      number: 3,
      title: 'Career-Based Education',
      description: 'Explore post-engineering options and career path preparation',
      icon: '💼',
      color: 'from-primary to-primary-light'
    },
    {
      number: 4,
      title: 'Engineering Essentials',
      description: 'Introduction to real engineering and terminology for 4-year journey',
      icon: '⚙️',
      color: 'from-primary to-primary-dark'
    },
    {
      number: '+1',
      title: "Let's Get Sprouting",
      description: '50-episode live talk show with industry professionals and role models',
      icon: '🎙️',
      color: 'from-primary-light to-primary',
      special: true
    }
  ];

  return (
    <section ref={ref} className="section-padding bg-gradient-to-b from-primary/5 to-white">
      <div className="container-responsive">
        {/* Hero Sub-section with Government Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 max-w-content mx-auto"
        >
          {/* Government Badge */}
          <div className="inline-flex flex-col items-center mb-8">
            <div className="flex items-center space-x-4 bg-white rounded-2xl shadow-xl px-8 py-6 border-2 border-primary mb-4">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                <svg className="w-10 h-10 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-primary font-bold text-sm uppercase tracking-wider">Government Certified</div>
                <div className="text-text-strong font-bold text-lg">Karnataka Digital Economy Mission</div>
              </div>
            </div>
            
            <div className="text-sm text-text italic">
              In partnership with Govt. of Karnataka
            </div>
          </div>

          <h2 className="font-heading text-5xl lg:text-6xl font-bold text-text-strong mb-6">
            Chiguru <span className="text-primary">@ Karnataka</span>
          </h2>
          
          <p className="text-xl text-text mb-8">
            21-Day Student Induction Program helping Engineering colleges across Karnataka 
            achieve faster technology adoption and enhanced virtual learning as prescribed by NEP 2020.
          </p>
        </motion.div>

        {/* Minister Inauguration Media Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="bg-gradient-to-br from-primary via-primary/90 to-primary-dark rounded-2xl overflow-hidden shadow-2xl border-4 border-white max-w-content-wide mx-auto"
        >
            <div className="aspect-video bg-primary/20 flex items-center justify-center relative overflow-hidden">
              {/* Placeholder for minister inauguration - would be actual image/video */}
              <div className="text-center p-12">
                <div className="w-32 h-32 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <svg className="w-20 h-20 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div className="text-white text-2xl font-bold mb-2">Program Launch Event</div>
                <div className="text-white/90 text-sm max-w-lg mx-auto">
                  Launched by the Hon. Minister of Higher Education, Government of Karnataka, 
                  in collaboration with Karnataka Digital Economy Mission (KDEM)
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-50" />
            </div>
            <div className="bg-white px-8 py-4 text-center border-t-2 border-primary">
              <p className="text-text-strong font-bold">
                Official Government Initiative • Free for All Karnataka Engineering Colleges
              </p>
            </div>
          </motion.div>

        {/* 4+1 Module Infographic */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-center mb-12"
          >
            <h3 className="font-heading text-3xl lg:text-4xl font-bold text-text-strong mb-4">
              4 + 1 Modules to Sprout Student Minds
            </h3>
            <p className="text-text text-lg">
              Comprehensive curriculum covering essential skills and knowledge
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {modules.slice(0, 4).map((module, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all cursor-pointer border-2 border-transparent hover:border-primary"
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`w-16 h-16 bg-gradient-to-br ${module.color} rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg`}>
                    {module.number}
                  </div>
                  <div className="text-4xl">{module.icon}</div>
                </div>
                <h4 className="font-bold text-lg text-text-strong mb-2">{module.title}</h4>
                <p className="text-text text-sm">{module.description}</p>
              </motion.div>
            ))}
            
            {/* Special Module - Spans full width on mobile, positioned specially */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="md:col-span-2 lg:col-span-3 bg-gradient-to-br from-primary-light via-primary to-primary-dark rounded-xl p-8 shadow-2xl text-white border-4 border-white"
            >
              <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                    +1
                  </div>
                  <div className="text-6xl">{modules[4].icon}</div>
                </div>
                <div className="flex-1 text-center md:text-left">
                  <div className="text-sm font-bold uppercase tracking-wider mb-2 opacity-90">Special Module</div>
                  <h4 className="font-bold text-2xl mb-2">{modules[4].title}</h4>
                  <p className="text-white/90">{modules[4].description}</p>
                </div>
                <div className="text-center">
                  <div className="text-5xl font-bold">50</div>
                  <div className="text-sm uppercase tracking-wider">Episodes</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Program Stats */}
        <div className="grid md:grid-cols-4 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-center bg-white rounded-xl p-6 shadow-card"
          >
            <div className="text-5xl font-bold text-primary mb-2">15</div>
            <div className="text-text-strong font-bold">Curated Courses</div>
            <div className="text-text text-sm">100 mins each</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-center bg-white rounded-xl p-6 shadow-card"
          >
            <div className="text-5xl font-bold text-primary mb-2">21</div>
            <div className="text-text-strong font-bold">Days Program</div>
            <div className="text-text text-sm">Complete induction</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-center bg-white rounded-xl p-6 shadow-card"
          >
            <div className="text-5xl font-bold text-primary mb-2">100%</div>
            <div className="text-text-strong font-bold">Free Access</div>
            <div className="text-text text-sm">For all colleges</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-center bg-white rounded-xl p-6 shadow-card"
          >
            <div className="flex items-center justify-center mb-2">
              <svg className="w-12 h-12 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
            </div>
            <div className="text-text-strong font-bold">NEP 2020</div>
            <div className="text-text text-sm">Fully compliant</div>
          </motion.div>
        </div>

        {/* LMS Preview and Features */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-heading text-3xl font-bold text-text-strong mb-6">
              Delivered via Mobile-First LMS
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-text-strong mb-1">Self-Paced Learning</h4>
                  <p className="text-text text-sm">Students learn at their own pace with flexible access</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-text-strong mb-1">Progress Tracking</h4>
                  <p className="text-text text-sm">Real-time analytics for faculty and administration</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-text-strong mb-1">Interactive Content</h4>
                  <p className="text-text text-sm">Videos, quizzes, assignments, and live sessions</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-text-strong mb-1">Certification</h4>
                  <p className="text-text text-sm">Digital certificates upon course completion</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <img 
              src="/Assets/SapienLMS/mobile.png" 
              alt="Chiguru LMS" 
              className="w-full max-w-sm mx-auto drop-shadow-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent pointer-events-none" />
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-12 text-white"
        >
          <h3 className="font-heading text-3xl font-bold mb-4">
            Bring Chiguru to Your Institution
          </h3>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Join 45+ Karnataka engineering colleges already transforming their student induction process
          </p>
          <Link 
            href="/contact" 
            className="inline-flex items-center px-8 py-4 bg-white text-primary font-bold rounded-xl hover:scale-105 transition-all"
          >
            Request Program Details
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// InternsFair Platform Section
function InternsFairSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: '01',
      title: 'Readiness Training',
      description: 'Comprehensive training programs to prepare students for internships and placements',
      icon: '📚',
      color: 'primary'
    },
    {
      number: '02',
      title: 'Smart Matching',
      description: 'AI-powered matching with 200+ startup partners based on skills and interests',
      icon: '🎯',
      color: 'primary'
    },
    {
      number: '03',
      title: 'Placement Success',
      description: 'End-to-end support through interviews, onboarding, and performance tracking',
      icon: '🚀',
      color: 'primary'
    }
  ];

  const companies = [
    { name: 'Skippi', ext: 'webp' },
    { name: 'beyondwater', ext: 'png' },
    { name: 'wakao', ext: 'webp' },
    { name: 'beyond snack', ext: 'png' },
    { name: 'bluepine foods', ext: 'png' },
    { name: 'good good piggy', ext: 'png' },
    { name: 'hammer', ext: 'png' },
    { name: 'kabira', ext: 'png' },
    { name: 'stoned santa', ext: 'png' }
  ];

  return (
    <section ref={ref} className="section-padding bg-background-muted">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16 max-w-content mx-auto"
        >
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
            </svg>
            <span className="text-primary font-bold text-sm">Campus Placement Solutions</span>
          </div>

          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
            InternsFair
          </h2>
          
          <p className="text-text text-lg">
            Complete internship and placement solution connecting your students with 200+ startups. 
            From training to placement, we handle the entire process.
          </p>
        </motion.div>

        {/* 3-Step Process */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.2 }}
              className="relative"
            >
              {/* Connection Line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-full w-full h-1 bg-gradient-to-r from-border to-transparent -translate-x-8 z-0" />
              )}
              
              <div className="relative z-10 bg-white rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 text-primary rounded-full text-3xl mb-4">
                  {step.icon}
                </div>
                <div className="text-primary font-bold text-sm mb-2">{step.number}</div>
                <h3 className="font-bold text-xl text-text-strong mb-3">{step.title}</h3>
                <p className="text-text text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Success Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="bg-white rounded-xl p-6 text-center shadow-card"
          >
            <div className="text-4xl font-bold text-primary mb-2">200+</div>
            <div className="text-text-strong font-bold text-sm">Startup Partners</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 text-center shadow-card"
          >
            <div className="text-4xl font-bold text-primary mb-2">5000+</div>
            <div className="text-text-strong font-bold text-sm">Students Placed</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 text-center shadow-card"
          >
            <div className="text-4xl font-bold text-primary mb-2">92%</div>
            <div className="text-text-strong font-bold text-sm">Placement Rate</div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-6 text-center shadow-card"
          >
            <div className="text-4xl font-bold text-primary mb-2">4.8/5</div>
            <div className="text-text-strong font-bold text-sm">Satisfaction Score</div>
          </motion.div>
        </div>

        {/* Startup Partners Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="bg-white rounded-2xl p-12 shadow-xl"
        >
          <h3 className="font-heading text-2xl font-bold text-text-strong mb-8 text-center">
            Our Startup Partners
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                className="flex items-center justify-center p-4 bg-white rounded-lg shadow-card hover:shadow-card-hover transition-all"
              >
                <img 
                  src={`/Assets/shark tank startups/${company.name}.${company.ext}`}
                  alt={company.name}
                  className="max-w-full max-h-16 object-contain"
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mt-12"
        >
          <a 
            href="https://www.freshtern.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all hover:scale-105"
          >
            Explore InternsFair Platform
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// Bespoke Services Section
function BespokeServicesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const services = [
    {
      icon: '🎤',
      title: 'Guest Lectures & Seminars',
      description: 'Industry experts and thought leaders sharing insights with your students',
      color: 'primary'
    },
    {
      icon: '📝',
      title: 'Content Development',
      description: 'Custom course content and curriculum design for your institution',
      color: 'primary'
    },
    {
      icon: '👨‍🏫',
      title: 'Faculty Development',
      description: 'Training programs to upskill your faculty in latest technologies',
      color: 'primary'
    },
    {
      icon: '📋',
      title: 'NEP 2020 Implementation',
      description: 'End-to-end support for National Education Policy compliance',
      color: 'primary'
    }
  ];

  return (
    <section ref={ref} className="section-padding bg-white">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16 max-w-content mx-auto"
        >
          <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
            <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"/>
            </svg>
            <span className="text-primary font-bold text-sm">Tailored Solutions</span>
          </div>

          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
            Bespoke Services
          </h2>
          
          <p className="text-text text-lg">
            Custom solutions designed to meet your institution's unique needs and challenges
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-background-muted rounded-xl p-8 hover:shadow-card-hover transition-all"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full text-3xl mb-4 bg-primary/10 text-primary">
                {service.icon}
            </div>
              <h3 className="font-bold text-xl text-text-strong mb-3">{service.title}</h3>
              <p className="text-text">{service.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Contact Form CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="bg-gradient-to-br from-primary to-primary-dark rounded-2xl p-12 text-white text-center"
        >
          <h3 className="font-heading text-3xl font-bold mb-4">
            Need a Custom Solution?
          </h3>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how we can tailor our services to meet your institution's specific requirements
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-white text-primary font-bold rounded-xl hover:scale-105 transition-all"
          >
            Schedule Consultation
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

// Enhanced Partner Universities Section
function PartnerUniversitiesSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const premierPartners = [
    { name: 'Bangalore University', logo: 'Bangalore_University_logo.png', ext: 'png' },
    { name: 'RVCE', logo: 'rvce.png', ext: 'png' },
    { name: 'BIT', logo: 'bit.jpg', ext: 'jpg' },
  ];

  const leadingPartners = [
    { name: 'BMSIT', logo: 'bmsitm.JPG', ext: 'JPG' },
    { name: 'NMIT', logo: 'nmit.JPG', ext: 'JPG' },
    { name: 'JSSATE', logo: 'jssate.png', ext: 'png' },
    { name: 'REVA University', logo: 'reva.JPG', ext: 'JPG' },
    { name: 'Acharya Institute', logo: 'acharya.png', ext: 'png' },
    { name: 'HKBK College', logo: 'HKBK-College-Logo.png', ext: 'png' },
    { name: 'New Horizon', logo: 'new-horizon-college of engineering.png', ext: 'png' },
    { name: 'Rajeswari College', logo: 'rajeswari.jpg', ext: 'jpg' },
    { name: 'Canara Engineering', logo: 'canara.png', ext: 'png' },
    { name: 'Brindavan College', logo: 'Brindavan college.JPG', ext: 'JPG' },
    { name: 'Nitte Meenakshi', logo: 'nitte.jpg', ext: 'jpg' },
    { name: 'GITAM', logo: 'gitam.jpg', ext: 'jpg' },
  ];

  return (
    <section ref={ref} className="section-padding bg-background-muted">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16 max-w-content mx-auto"
        >
          <div className="text-primary text-sm font-bold uppercase tracking-wider mb-4">Trusted By</div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-4">
            Partner Universities
          </h2>
          <p className="text-text text-lg">
            Leading institutions across Karnataka trust Sapientury for digital transformation
          </p>
        </motion.div>

        {/* Premier Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="mb-12"
        >
          <h3 className="font-bold text-xl text-text-strong text-center mb-8">Premier Partners</h3>
          <div className="grid md:grid-cols-3 gap-8 max-w-content-wide mx-auto">
            {premierPartners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="bg-white rounded-xl p-8 text-center shadow-lg border-2 border-primary hover:shadow-2xl transition-all"
              >
                <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center mx-auto mb-4 p-2">
                  <img 
                    src={`/Assets/partnered heis/${partner.logo}`}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="font-bold text-text-strong">{partner.name}</div>
                <div className="text-primary text-sm font-bold mt-2 flex items-center justify-center gap-1">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  Premier Partner
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Leading Partners */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-bold text-xl text-text-strong text-center mb-8">Leading Partners</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {leadingPartners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.05 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-lg p-4 text-center shadow-card hover:shadow-card-hover transition-all border border-border"
              >
                <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center mx-auto mb-3">
                  <img 
                    src={`/Assets/partnered heis/${partner.logo}`}
                    alt={partner.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="text-xs font-bold text-text-strong">{partner.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-2 text-text">
            <span className="text-4xl font-bold text-primary">45+</span>
            <span className="text-lg">Engineering Colleges Trust Sapientury</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Final CTA Section
function FinalCTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-primary via-primary/95 to-primary-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
        </div>

      <div className="container-responsive text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Institution?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 45+ leading institutions in Karnataka who trust Sapientury for complete 
            digital transformation. Schedule a demo to see our solutions in action.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="group relative px-10 py-5 bg-white text-primary font-bold rounded-lg text-lg overflow-hidden transition-all hover:scale-105"
            >
              <span className="relative z-10">Schedule Demo</span>
              <div className="absolute inset-0 bg-primary-light transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-20">
                Schedule Demo →
              </span>
            </Link>
            <a 
              href="tel:+91-9739935835" 
              className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white font-bold rounded-lg text-lg border-2 border-white/30 hover:bg-white/20 transition-all"
            >
              Call Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
