'use client';

import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import RecruiterFeatureGrid from '@/components/startups/RecruiterFeatureGrid';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

export default function StartupsPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Problem Section */}
      <ProblemSection />
      
      {/* Solution Section */}
      <SolutionSection />
      
      {/* Feature Grid Infographic */}
      <RecruiterFeatureGrid />
      
      {/* How It Works */}
      <HowItWorksSection />
      
      {/* Benefits Section */}
      <BenefitsSection />
      
      {/* Partner Startups */}
      <PartnerStartupsSection />
      
      {/* Final CTA */}
      <FinalCTA />
      
      <Footer />
    </main>
  );
}

// Hero Section
function HeroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [currentMetric, setCurrentMetric] = useState(0);
  const [mounted, setMounted] = useState(false);
  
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
    { label: 'Startup Partners', value: '200+', icon: '🚀' },
    { label: 'Interns Placed', value: '5,000+', icon: '👥' },
    { label: 'Retention Rate', value: '92%', icon: '📈' },
  ];

  return (
    <section ref={ref} className="relative min-h-[90vh] bg-gradient-to-br from-primary via-primary/90 to-primary-dark overflow-hidden">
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

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="startup-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#startup-grid)" />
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
            {/* Startup Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center space-x-3 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-8 border border-white/30"
            >
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
                </svg>
              </div>
              <div className="text-left">
                <div className="text-white font-bold text-sm">For Startups & Companies</div>
                <div className="text-white/80 text-xs">Hire Pre-Trained Talent</div>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
            >
              Hire Ready-to-Contribute
              <br />
              <span className="text-primary-light">Engineering Talent</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="text-xl text-white/90 mb-8 leading-relaxed"
            >
              Access trained, project-ready engineering interns. Skip months of training and onboard talent that adds value from day one.
            </motion.p>

            {/* Animated Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
              className="grid grid-cols-3 gap-6 mb-10"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-white">200+</div>
                <div className="text-sm text-white/70">Startups</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">5K+</div>
                <div className="text-sm text-white/70">Interns</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-white">92%</div>
                <div className="text-sm text-white/70">Retained</div>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a 
                href="https://www.freshtern.com" 
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-white text-primary font-bold rounded-xl overflow-hidden transition-all hover:scale-105"
              >
                <span className="relative z-10">Hire on Freshtern</span>
                <div className="absolute inset-0 bg-primary-light transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  Hire on Freshtern →
                </span>
              </a>
              <Link 
                href="/contact" 
                className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white font-bold rounded-xl border-2 border-white/30 hover:bg-white/20 transition-all"
              >
                Partner With Us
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
              <div className="text-white/80 text-sm font-bold mb-4">Live Hiring Metrics</div>
              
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
                  <div className="text-white/60 text-xs mb-2">Time to Hire</div>
                  <div className="text-white text-2xl font-bold">2 Weeks</div>
                  <div className="h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-success"
                      initial={{ width: 0 }}
                      animate={{ width: "85%" }}
                      transition={{ duration: 1.5, delay: 1 }}
                    />
                  </div>
                </div>
                <div className="bg-white/5 rounded-xl p-4">
                  <div className="text-white/60 text-xs mb-2">Quality Score</div>
                  <div className="text-white text-2xl font-bold">4.8/5</div>
                  <div className="h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                    <motion.div
                      className="h-full bg-warning"
                      initial={{ width: 0 }}
                      animate={{ width: "96%" }}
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

// Problem Section
function ProblemSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const problems = [
    {
      icon: '⏱️',
      title: 'Long Training Periods',
      description: 'Fresh graduates need 3-6 months of training before becoming productive'
    },
    {
      icon: '💸',
      title: 'High Hiring Costs',
      description: 'Recruitment, onboarding, and training consume significant resources'
    },
    {
      icon: '🎯',
      title: 'Skill Mismatches',
      description: 'Engineering graduates lack practical skills needed for real-world projects'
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
          <div className="text-primary text-sm font-bold uppercase tracking-wider mb-4">The Challenge</div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-4">
            Why Hiring Fresh Talent is Hard
          </h2>
          <p className="text-text text-lg">
            Growing startups face unique challenges when building their engineering teams
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-background-muted rounded-xl p-8 text-center"
            >
              <div className="text-5xl mb-4">{problem.icon}</div>
              <h3 className="font-bold text-xl text-text-strong mb-3">{problem.title}</h3>
              <p className="text-text">{problem.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Solution Section
function SolutionSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="section-padding bg-background-muted">
      <div className="container-responsive">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
              </svg>
              <span className="text-primary font-bold text-sm">Our Solution</span>
            </div>

            <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
              Pre-Trained, Project-Ready Talent
            </h2>

            <p className="text-text text-lg mb-8 leading-relaxed">
              We partner with engineering colleges to train students with real-world skills through hands-on projects. 
              By the time they reach you, they're ready to contribute from day one.
            </p>

            <div className="space-y-4 mb-8">
              {[
                'Trained in DYKA (Arduino) & PICO (Raspberry Pi) programs',
                'Completed real hardware projects with documentation',
                'Experienced in prototyping, troubleshooting, and collaboration',
                'Pre-screened for technical skills and soft skills'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-start space-x-3"
                >
                  <svg className="w-6 h-6 text-success flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                  </svg>
                  <span className="text-text">{item}</span>
                </motion.div>
              ))}
            </div>

            <Link 
              href="/programs/dyka" 
              className="inline-flex items-center text-primary font-bold hover:text-primary-dark transition-colors"
            >
              See Our Training Programs
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h3 className="font-bold text-2xl text-text-strong mb-6">Talent Quality Metrics</h3>
              
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-text font-bold">Hands-on Project Experience</span>
                    <span className="text-primary font-bold">100%</span>
                  </div>
                  <div className="h-3 bg-background-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "100%" } : {}}
                      transition={{ duration: 1.5, delay: 0.5 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-text font-bold">Technical Screening Pass Rate</span>
                    <span className="text-success font-bold">95%</span>
                  </div>
                  <div className="h-3 bg-background-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-success"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "95%" } : {}}
                      transition={{ duration: 1.5, delay: 0.7 }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-text font-bold">Retention After 6 Months</span>
                    <span className="text-warning font-bold">92%</span>
                  </div>
                  <div className="h-3 bg-background-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-warning"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: "92%" } : {}}
                      transition={{ duration: 1.5, delay: 0.9 }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// How It Works Section
function HowItWorksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: '01',
      title: 'Post Your Requirements',
      description: 'Tell us what roles you are hiring for and the skills you need',
      icon: '📋'
    },
    {
      number: '02',
      title: 'We Match & Screen',
      description: 'Our team identifies and screens candidates from our trained talent pool',
      icon: '🔍'
    },
    {
      number: '03',
      title: 'Interview & Hire',
      description: 'Interview pre-qualified candidates and hire the best fit for your startup',
      icon: '✅'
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
          <div className="text-primary text-sm font-bold uppercase tracking-wider mb-4">Simple Process</div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-4">
            How It Works
          </h2>
          <p className="text-text text-lg">
            Get quality engineering talent in three simple steps
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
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
                <div className="hidden md:block absolute top-16 left-full w-full h-1 bg-gradient-to-r from-primary to-primary/20 -translate-x-8 z-0" />
              )}
              
              <div className="relative z-10 bg-background-muted rounded-xl p-8 text-center hover:shadow-card-hover transition-all">
                <div className="text-6xl mb-4">{step.icon}</div>
                <div className="text-primary font-bold text-sm mb-3">{step.number}</div>
                <h3 className="font-bold text-xl text-text-strong mb-3">{step.title}</h3>
                <p className="text-text">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a 
            href="https://www.freshtern.com" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all hover:scale-105"
          >
            Get Started on Freshtern
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// Benefits Section
function BenefitsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const benefits = [
    {
      icon: '⚡',
      title: 'Faster Onboarding',
      description: 'Reduce onboarding time from 6 months to 2 weeks with pre-trained talent',
      color: 'primary'
    },
    {
      icon: '💰',
      title: 'Cost-Effective',
      description: 'Save on recruitment and training costs with ready-to-work interns',
      color: 'success'
    },
    {
      icon: '🎯',
      title: 'Quality Assured',
      description: 'All candidates are pre-screened for technical and soft skills',
      color: 'warning'
    },
    {
      icon: '🤝',
      title: 'Ongoing Support',
      description: 'We provide mentorship and support throughout the internship period',
      color: 'primary'
    }
  ];

  return (
    <section ref={ref} className="py-24 bg-background-muted">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="text-primary text-sm font-bold uppercase tracking-wider mb-4">Why Choose Us</div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-4">
            Benefits for Your Startup
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-8 hover:shadow-card-hover transition-all"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full text-4xl mb-4 ${
                benefit.color === 'primary' ? 'bg-primary/10' :
                benefit.color === 'success' ? 'bg-success/10' :
                'bg-warning/10'
              }`}>
                {benefit.icon}
              </div>
              <h3 className="font-bold text-xl text-text-strong mb-3">{benefit.title}</h3>
              <p className="text-text">{benefit.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Partner Startups Section
function PartnerStartupsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const startups = [
    { name: 'Skippi', logo: 'Skippi.webp' },
    { name: 'Beyond Water', logo: 'beyondwater.png' },
    { name: 'Wakao', logo: 'wakao.webp' },
    { name: 'Beyond Snack', logo: 'beyond snack.png' },
    { name: 'Blue Pine Foods', logo: 'bluepine foods.png' },
    { name: 'Good Good Piggy', logo: 'good good piggy.png' },
    { name: 'Hammer', logo: 'hammer.png' },
    { name: 'Kabira', logo: 'kabira.png' },
    { name: 'Stoned Santa', logo: 'stoned santa.png' }
  ];

  return (
    <section ref={ref} className="py-24 bg-white">
      <div className="container-responsive">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <div className="text-primary text-sm font-bold uppercase tracking-wider mb-4">Trusted By</div>
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-4">
            200+ Startup Partners
          </h2>
          <p className="text-text text-lg max-w-2xl mx-auto">
            From early-stage startups to Shark Tank-funded companies
          </p>
        </motion.div>

        <div className="grid grid-cols-3 md:grid-cols-5 gap-8 mb-12">
          {startups.map((startup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-center p-4 bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all"
            >
              <img 
                src={`/Assets/shark tank startups/${startup.logo}`}
                alt={startup.name}
                className="max-w-full max-h-16 object-contain"
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <p className="text-text-strong text-lg font-bold">
            Join 200+ startups hiring quality engineering talent through Sapientury
          </p>
        </motion.div>
      </div>
    </section>
  );
}

// Final CTA
function FinalCTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary to-primary-dark relative overflow-hidden">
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
            Ready to Hire Quality Talent?
          </h2>
          <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            Join 200+ startups building their teams with pre-trained, project-ready engineering interns
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://www.freshtern.com" 
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-5 bg-white text-primary font-bold rounded-lg text-lg overflow-hidden transition-all hover:scale-105"
            >
              <span className="relative z-10">Post on Freshtern</span>
              <div className="absolute inset-0 bg-warning transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-20">
                Post on Freshtern →
              </span>
            </a>
            <Link 
              href="/contact" 
              className="px-10 py-5 bg-white/10 backdrop-blur-sm text-white font-bold rounded-lg text-lg border-2 border-white/30 hover:bg-white/20 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

