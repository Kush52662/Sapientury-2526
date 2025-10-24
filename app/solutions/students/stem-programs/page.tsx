'use client';

import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

export default function StemProgramsPage() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);

  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative section-padding-spacious bg-gradient-to-br from-primary via-primary/95 to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="stem-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#stem-grid)" />
          </svg>
        </div>

        <div className="container-responsive relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-content mx-auto text-center text-white px-4"
          >
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-wider bg-white/20 backdrop-blur-sm px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6 border border-white/30">
              Industry-Ready STEM Programs
            </span>
            <h1 className="font-heading text-2xl md:text-3xl sm:text-3xl md:text-2xl md:text-3xl lg:text-7xl font-bold mb-4 sm:mb-6 leading-tight">
              Master Hardware Engineering
            </h1>
            <p className="text-lg sm:text-xl lg:text-2xl text-white leading-relaxed mb-6 sm:mb-8">
              Build real projects with Arduino and Raspberry Pi through hands-on learning.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-6 sm:mb-8">
              <button 
                onClick={() => scrollToSection('dyka')}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white text-primary rounded-xl font-bold text-base sm:text-lg hover:bg-primary-light hover:text-white transition-all shadow-xl"
              >
                Learn DYKA ↓
              </button>
              <button 
                onClick={() => scrollToSection('pico')}
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl font-bold text-base sm:text-lg hover:bg-white hover:text-primary transition-all"
              >
                Learn PICO ↓
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Program Overview */}
      <section className="section-padding bg-white">
        <div className="container-responsive px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider mb-3 sm:mb-4">
              Choose Your Path
            </span>
            <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold text-text-strong mb-4 sm:mb-6">
              Two Paths to Engineering Excellence
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-text">
              Start with Arduino or dive into Raspberry Pi projects.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {/* DYKA Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-border hover:border-primary rounded-2xl p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="relative h-40 sm:h-48 mb-6 rounded-xl overflow-hidden bg-background-muted">
                <Image
                  src="/Assets/DYKA photos/Arduino board.webp"
                  alt="Arduino Board"
                  fill
                  className="object-contain p-6"
                />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-text-strong mb-3 sm:mb-4">DYKA Program</h3>
              <p className="text-base sm:text-lg text-text mb-4 sm:mb-6">
                Master Arduino, C programming, and build IoT projects.
              </p>
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">1000+</div>
                  <div className="text-xs text-text uppercase">Minutes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">10+</div>
                  <div className="text-xs text-text uppercase">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">25+</div>
                  <div className="text-xs text-text uppercase">Components</div>
                </div>
              </div>
              <button
                onClick={() => scrollToSection('dyka')}
                className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-primary-dark transition-all"
              >
                Explore DYKA →
              </button>
            </motion.div>

            {/* PICO Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white border-2 border-border hover:border-primary rounded-2xl p-6 sm:p-8 shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="relative h-40 sm:h-48 mb-6 rounded-xl overflow-hidden bg-background-muted">
                <Image
                  src="/Assets/Pico photos/raspberry-pi.png"
                  alt="Raspberry Pi Pico"
                  fill
                  className="object-contain p-6"
                />
              </div>
              <h3 className="font-heading text-2xl sm:text-3xl font-bold text-text-strong mb-3 sm:mb-4">PICO Program</h3>
              <p className="text-base sm:text-lg text-text mb-4 sm:mb-6">
                Learn Raspberry Pi, MicroPython, and create IoT systems.
              </p>
              <div className="grid grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">800+</div>
                  <div className="text-xs text-text uppercase">Minutes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">8+</div>
                  <div className="text-xs text-text uppercase">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl sm:text-3xl font-bold text-primary mb-1">Soon</div>
                  <div className="text-xs text-text uppercase">Status</div>
                </div>
              </div>
              <button
                onClick={() => scrollToSection('pico')}
                className="w-full py-3 bg-background-muted text-text-strong rounded-xl font-bold hover:bg-primary hover:text-white transition-all"
              >
                Explore PICO →
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DYKA Hero */}
      <section id="dyka" className="relative bg-white overflow-hidden scroll-mt-20">
        <div className="container-responsive px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[500px] lg:min-h-[600px] section-padding">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6 sm:space-y-8"
            >
              <div>
                <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
                  Beginner to Intermediate
                </span>
                <h2 className="font-heading text-2xl md:text-3xl sm:text-3xl md:text-2xl md:text-3xl lg:text-7xl font-bold text-text-strong mb-4 sm:mb-6 leading-tight">
                  DYKA
                </h2>
                <p className="text-2xl sm:text-3xl lg:text-2xl md:text-3xl font-bold text-primary mb-4 sm:mb-6">
                  Do You Know Arduino?
                </p>
                <p className="text-base sm:text-lg lg:text-xl text-text leading-relaxed">
                  Master Arduino through hands-on projects and practical skills.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                <div className="border-l-4 border-primary pl-3 sm:pl-4">
                  <div className="text-2xl sm:text-3xl font-bold text-text-strong mb-1">1000+</div>
                  <div className="text-xs sm:text-sm text-text">Minutes</div>
                </div>
                <div className="border-l-4 border-primary pl-3 sm:pl-4">
                  <div className="text-2xl sm:text-3xl font-bold text-text-strong mb-1">10+</div>
                  <div className="text-xs sm:text-sm text-text">Projects</div>
                </div>
                <div className="border-l-4 border-primary pl-3 sm:pl-4">
                  <div className="text-2xl sm:text-3xl font-bold text-text-strong mb-1">25+</div>
                  <div className="text-xs sm:text-sm text-text">Components</div>
                </div>
              </div>

              <div>
              <Link
                href="/contact"
                  className="inline-block w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-primary text-white rounded-xl font-bold text-lg sm:text-xl hover:bg-primary-dark hover:scale-105 transition-all shadow-xl text-center"
              >
                  Enroll Now →
              </Link>
            </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] sm:h-[500px] lg:h-[600px] order-first lg:order-last"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-3xl overflow-hidden">
                  <Image
                  src="/Assets/DYKA photos/DYKA KIT.webp"
                  alt="DYKA Kit"
                    fill
                  className="object-contain p-6 sm:p-8"
                  />
                </div>
              <div className="absolute -top-4 -right-4 w-24 sm:w-32 h-24 sm:h-32 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 sm:w-40 h-32 sm:h-40 bg-primary-light/20 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DYKA - What You'll Learn */}
      <section className="section-padding bg-background-muted">
        <div className="container-responsive px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider mb-3 sm:mb-4">
                DYKA Curriculum
              </span>
              <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold text-text-strong mb-4 sm:mb-6">
                What You'll Learn
              </h2>
              <p className="text-base sm:text-lg text-text leading-relaxed mb-6 sm:mb-8">
                Build <strong>real engineering projects</strong> with DIY hardware kits at home.
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🎯</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-text-strong mb-1 sm:mb-2 text-sm sm:text-base">Arduino Ecosystem fundamentals</h4>
                    <p className="text-sm sm:text-base text-text">Learn Arduino IDE, sensors, and code libraries.</p>
                  </div>
                </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">💻</span>
                    </div>
                    <div>
                    <h4 className="font-bold text-text-strong mb-1 sm:mb-2 text-sm sm:text-base">C Programming through projects</h4>
                    <p className="text-sm sm:text-base text-text">Build logic and programming skills for real applications.</p>
                    </div>
                  </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🛠️</span>
                    </div>
                    <div>
                    <h4 className="font-bold text-text-strong mb-1 sm:mb-2 text-sm sm:text-base">Hands-on hardware experiments</h4>
                    <p className="text-sm sm:text-base text-text">Work with sensors, motors, and electronic components.</p>
                    </div>
                  </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🎮</span>
                    </div>
                    <div>
                    <h4 className="font-bold text-text-strong mb-1 sm:mb-2 text-sm sm:text-base">TinkerCAD simulation projects</h4>
                    <p className="text-sm sm:text-base text-text">Build circuits on Autodesk's platform.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-first lg:order-last"
            >
              <div className="relative h-[350px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-white shadow-2xl">
                <Image
                  src="/Assets/DYKA photos/arduino bot.webp"
                  alt="Arduino Bot"
                  fill
                  className="object-contain p-6 sm:p-8"
                />
                    </div>
            </motion.div>
                    </div>
                  </div>
      </section>

      {/* DYKA - Kit Showcase */}
      <section className="section-padding bg-white">
        <div className="container-responsive px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-last lg:order-first"
            >
              <div className="relative h-[350px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-background-muted shadow-2xl">
                <Image
                  src="/Assets/DYKA photos/DYKA KIT ELEMENTS (1).webp"
                  alt="DYKA Kit Components"
                  fill
                  className="object-contain p-6 sm:p-8"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider mb-3 sm:mb-4">
                Complete DIY Kit
              </span>
              <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold text-text-strong mb-4 sm:mb-6">
                Everything You Need
              </h2>
              <p className="text-base sm:text-lg text-text leading-relaxed mb-6 sm:mb-8">
                Setup your Mini-Lab at home with our complete Arduino starter kit.
              </p>

              <div className="grid grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 sm:p-6">
                  <div className="text-3xl sm:text-2xl md:text-3xl font-bold text-primary mb-2">25+</div>
                  <div className="text-xs sm:text-sm text-text uppercase tracking-wide">Components</div>
                </div>
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 sm:p-6">
                  <div className="text-3xl sm:text-2xl md:text-3xl font-bold text-primary mb-2">4+</div>
                  <div className="text-xs sm:text-sm text-text uppercase tracking-wide">Sensors</div>
              </div>
            </div>

              <div className="space-y-2 sm:space-y-3">
                {[
                  'Arduino UNO Board',
                  'Sensors (Ultrasonic, PIR, IR)',
                  'DC & Servo Motors',
                  'LEDs & Breadboard',
                  'Wires & Power Supply'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary mr-2 sm:mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                          </svg>
                    <span className="text-text-strong text-sm sm:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* DYKA - Learning Tools */}
      <section className="section-padding bg-background-muted">
        <div className="container-responsive px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider mb-3 sm:mb-4">
                Learning Platforms
              </span>
              <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold text-text-strong mb-4 sm:mb-6">
                Industry-Standard Tools
              </h2>
              <p className="text-base sm:text-lg text-text leading-relaxed mb-6 sm:mb-8">
                Learn with professional tools used in the industry.
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="bg-white border-2 border-border rounded-xl p-4 sm:p-6">
                  <h4 className="font-bold text-text-strong mb-1 sm:mb-2 flex items-center text-sm sm:text-base">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-xl flex items-center justify-center mr-2 sm:mr-3 text-primary flex-shrink-0">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"/>
                      </svg>
                    </span>
                    TinkerCAD Simulation
                  </h4>
                  <p className="text-sm sm:text-base text-text">Test circuits virtually before building.</p>
                </div>

                <div className="bg-white border-2 border-border rounded-xl p-4 sm:p-6">
                  <h4 className="font-bold text-text-strong mb-1 sm:mb-2 flex items-center text-sm sm:text-base">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-xl flex items-center justify-center mr-2 sm:mr-3 text-primary flex-shrink-0">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                      </svg>
                    </span>
                    Arduino IDE
                  </h4>
                  <p className="text-sm sm:text-base text-text">Professional development environment.</p>
                </div>

                <div className="bg-white border-2 border-border rounded-xl p-4 sm:p-6">
                  <h4 className="font-bold text-text-strong mb-1 sm:mb-2 flex items-center text-sm sm:text-base">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-xl flex items-center justify-center mr-2 sm:mr-3 text-primary flex-shrink-0">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                        <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                      </svg>
                    </span>
                    Code Libraries
                  </h4>
                  <p className="text-sm sm:text-base text-text">Open-source resources and documentation.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-first lg:order-last"
            >
              <div className="relative h-[350px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-white shadow-2xl">
                <Image
                  src="/Assets/DYKA photos/tinker cad app.webp"
                  alt="TinkerCAD"
                  fill
                  className="object-contain p-6 sm:p-8"
                />
            </div>
          </motion.div>
          </div>
        </div>
      </section>

      {/* Student Projects - Portrait Videos */}
      <section className="section-padding bg-white">
        <div className="container-responsive px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider mb-3 sm:mb-4">
              Real Student Work
            </span>
            <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold text-text-strong mb-4 sm:mb-6">
              What DYKA Students Build
                </h2>
            <p className="text-base sm:text-lg lg:text-xl text-text max-w-content mx-auto">
              Watch real projects built by students.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {[
              {
                title: 'Social Distancing',
                student: 'Devika R',
                video: '/Assets/Student work - Dyka & Pico/03 - Arduino Social Distancing Device - Devika renjith.mp4'
              },
              {
                title: 'Smart Dustbin',
                student: 'Harshitha R',
                video: '/Assets/Student work - Dyka & Pico/10 - Harshitha R_ Smart Dustbin Project (1).mp4'
              },
              {
                title: 'Burglar Alarm',
                student: 'Student',
                video: '/Assets/Student work - Dyka & Pico/09 - Burglur Alarm clock (1).mp4'
              },
              {
                title: 'LED Counter',
                student: 'Satwik H',
                video: '/Assets/Student work - Dyka & Pico/06 - 9to0 with LEDnBuzzer _ Satwik hegde.mp4'
              },
              {
                title: 'Arduino Demo',
                student: 'G. Ajitha',
                video: '/Assets/Student work - Dyka & Pico/07 - G.Ajitha project (1).mp4'
              },
              {
                title: 'Project Sample',
                student: 'Ameenula H',
                video: '/Assets/Student work - Dyka & Pico/02 - Ameenula Hassan.mp4'
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => setSelectedVideo(project.video)}
                className="bg-white border-2 border-border hover:border-primary rounded-xl overflow-hidden cursor-pointer hover:shadow-card-hover transition-all group"
              >
                <div className="relative aspect-[9/16] bg-background-muted flex items-center justify-center">
                  <video className="w-full h-full object-cover">
                    <source src={project.video} type="video/mp4" />
                  </video>
                  <div className="absolute inset-0 bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-all">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-primary ml-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
                      </svg>
                    </div>
                  </div>
                </div>
                <div className="p-3 sm:p-4">
                  <h4 className="font-bold text-text-strong text-xs sm:text-sm mb-1">{project.title}</h4>
                  <p className="text-xs text-text">{project.student}</p>
                </div>
              </motion.div>
            ))}
          </div>
            </div>
      </section>

      {/* PICO Hero */}
      <section id="pico" className="relative bg-background-muted overflow-hidden scroll-mt-20">
        <div className="container-responsive px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[500px] lg:min-h-[600px] section-padding">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[400px] sm:h-[500px] lg:h-[600px] order-last lg:order-first"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary-light/5 rounded-3xl overflow-hidden">
                  <Image
                    src="/Assets/Pico photos/raspberry-pi.png"
                    alt="Raspberry Pi Pico"
                    fill
                  className="object-contain p-6 sm:p-8"
                  />
                </div>
              <div className="absolute -top-4 -left-4 w-24 sm:w-32 h-24 sm:h-32 bg-primary/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 sm:w-40 h-32 sm:h-40 bg-primary-light/20 rounded-full blur-3xl"></div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6 sm:space-y-8"
            >
              <div>
                <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider bg-primary/10 px-3 sm:px-4 py-2 rounded-full mb-4 sm:mb-6">
                  Coming Soon
                </span>
                <h2 className="font-heading text-2xl md:text-3xl sm:text-3xl md:text-2xl md:text-3xl lg:text-7xl font-bold text-text-strong mb-4 sm:mb-6 leading-tight">
                  PICO
                </h2>
                <p className="text-2xl sm:text-3xl lg:text-2xl md:text-3xl font-bold text-primary mb-4 sm:mb-6">
                  Get Set Go with Raspberry Pi!
                </p>
                <p className="text-base sm:text-lg lg:text-xl text-text leading-relaxed">
                  Master MicroPython and create intelligent IoT systems.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-6">
                <div className="border-l-4 border-primary pl-3 sm:pl-4">
                  <div className="text-2xl sm:text-3xl font-bold text-text-strong mb-1">800+</div>
                  <div className="text-xs sm:text-sm text-text">Minutes</div>
                  </div>
                <div className="border-l-4 border-primary pl-3 sm:pl-4">
                  <div className="text-2xl sm:text-3xl font-bold text-text-strong mb-1">8+</div>
                  <div className="text-xs sm:text-sm text-text">Projects</div>
                  </div>
                <div className="border-l-4 border-primary pl-3 sm:pl-4">
                  <div className="text-2xl sm:text-3xl font-bold text-text-strong mb-1">IoT</div>
                  <div className="text-xs sm:text-sm text-text">Systems</div>
                </div>
              </div>

              <div>
                <Link
                  href="/contact"
                  className="inline-block w-full sm:w-auto px-8 sm:px-10 py-4 sm:py-5 bg-primary text-white rounded-xl font-bold text-lg sm:text-xl hover:bg-primary-dark hover:scale-105 transition-all shadow-xl text-center"
                >
                  Join Waitlist →
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PICO - What You'll Learn */}
      <section className="section-padding bg-white">
        <div className="container-responsive px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider mb-3 sm:mb-4">
                PICO Curriculum
              </span>
              <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold text-text-strong mb-4 sm:mb-6">
                What You'll Learn
              </h2>
              <p className="text-base sm:text-lg text-text leading-relaxed mb-6 sm:mb-8">
                Build <strong>real engineering projects</strong> with Raspberry Pi Pico.
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🎯</span>
                    </div>
                    <div>
                    <h4 className="font-bold text-text-strong mb-1 sm:mb-2 text-sm sm:text-base">Raspberry Pi Pico fundamentals</h4>
                    <p className="text-sm sm:text-base text-text">Learn Thonny IDE, sensors, and IoT systems.</p>
                    </div>
                  </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🐍</span>
                    </div>
                    <div>
                    <h4 className="font-bold text-text-strong mb-1 sm:mb-2 text-sm sm:text-base">MicroPython programming</h4>
                    <p className="text-sm sm:text-base text-text">Build programs for real-world projects.</p>
                    </div>
                  </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">🛠️</span>
                    </div>
                    <div>
                    <h4 className="font-bold text-text-strong mb-1 sm:mb-2 text-sm sm:text-base">Hands-on hardware projects</h4>
                    <p className="text-sm sm:text-base text-text">Work with motors, LEDs, and sensors.</p>
                    </div>
                  </div>

                <div className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                    <span className="text-xl sm:text-2xl">💻</span>
                    </div>
                    <div>
                    <h4 className="font-bold text-text-strong mb-1 sm:mb-2 text-sm sm:text-base">WokWi simulation platform</h4>
                    <p className="text-sm sm:text-base text-text">Build circuits on the simulator.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-first lg:order-last"
            >
              <div className="relative h-[350px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-background-muted shadow-2xl">
                <Image
                  src="/Assets/Pico photos/raspberry-pi py.gif"
                  alt="Raspberry Pi Python"
                  fill
                  className="object-contain p-6 sm:p-8"
                  unoptimized
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* PICO - Hardware & Tools */}
      <section className="section-padding bg-background-muted">
        <div className="container-responsive px-4">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-last lg:order-first"
            >
              <div className="relative h-[350px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden bg-white shadow-2xl">
                <Image
                  src="/Assets/Pico photos/Raspberry_Pi_Pico_transfer.webp"
                  alt="Raspberry Pi Pico Board"
                  fill
                  className="object-contain p-6 sm:p-8"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider mb-3 sm:mb-4">
                Hardware & Software
              </span>
              <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold text-text-strong mb-4 sm:mb-6">
                Raspberry Pi Pico Ecosystem
              </h2>
              <p className="text-base sm:text-lg text-text leading-relaxed mb-6 sm:mb-8">
                Work with the latest Raspberry Pi Pico board and professional tools.
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="bg-white border-2 border-border rounded-xl p-4 sm:p-6">
                  <h4 className="font-bold text-text-strong mb-1 sm:mb-2 flex items-center text-sm sm:text-base">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-xl flex items-center justify-center mr-2 sm:mr-3 text-primary flex-shrink-0">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z"/>
                        <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z"/>
                      </svg>
                    </span>
                    Raspberry Pi Pico RP2040
                  </h4>
                  <p className="text-sm sm:text-base text-text">Powerful dual-core processor.</p>
                </div>

                <div className="bg-white border-2 border-border rounded-xl p-4 sm:p-6">
                  <h4 className="font-bold text-text-strong mb-1 sm:mb-2 flex items-center text-sm sm:text-base">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-xl flex items-center justify-center mr-2 sm:mr-3 text-primary flex-shrink-0">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd"/>
                      </svg>
                    </span>
                    Thonny IDE
                  </h4>
                  <p className="text-sm sm:text-base text-text">Python IDE with MicroPython support.</p>
                    </div>

                <div className="bg-white border-2 border-border rounded-xl p-4 sm:p-6">
                  <h4 className="font-bold text-text-strong mb-1 sm:mb-2 flex items-center text-sm sm:text-base">
                    <span className="w-7 h-7 sm:w-8 sm:h-8 bg-primary/10 rounded-xl flex items-center justify-center mr-2 sm:mr-3 text-primary flex-shrink-0">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"/>
                      </svg>
                    </span>
                    WokWi Simulator
                  </h4>
                  <p className="text-sm sm:text-base text-text">Test projects virtually.</p>
                  </div>
                </div>

              <div className="mt-6 sm:mt-8 bg-primary/10 border-2 border-primary/30 rounded-xl p-4 sm:p-6">
                <h4 className="font-bold text-text-strong mb-2 sm:mb-3">Program Status</h4>
                <p className="text-sm sm:text-base text-text mb-3 sm:mb-4">
                  Join our waitlist for enrollment notifications!
                  </p>
                  <Link
                    href="/contact"
                  className="inline-block px-5 sm:px-6 py-2 sm:py-3 bg-primary text-white rounded-xl font-bold text-sm sm:text-base hover:bg-primary-dark transition-all"
                  >
                    Join Waitlist
                  </Link>
              </div>
            </motion.div>
                </div>
              </div>
      </section>

      {/* Program Comparison */}
      <section className="section-padding bg-white">
        <div className="container-responsive px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 sm:mb-16"
          >
            <span className="inline-block text-xs sm:text-sm font-bold text-primary uppercase tracking-wider mb-3 sm:mb-4">
              Compare Programs
            </span>
            <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold text-text-strong mb-4 sm:mb-6">
              DYKA vs PICO
            </h2>
            <p className="text-base sm:text-lg lg:text-xl text-text max-w-content mx-auto">
              Both offer hands-on learning with unique focuses.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto"
          >
            <div className="bg-white border-2 border-border rounded-2xl overflow-hidden shadow-card overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-primary text-white">
                  <tr>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left font-bold text-sm sm:text-base">Feature</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left font-bold text-sm sm:text-base">DYKA</th>
                    <th className="px-4 sm:px-6 py-3 sm:py-4 text-left font-bold text-sm sm:text-base">PICO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="hover:bg-background-muted transition-colors">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-text-strong text-sm sm:text-base">Technology</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">Arduino UNO</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">Raspberry Pi Pico</td>
                  </tr>
                  <tr className="hover:bg-background-muted transition-colors">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-text-strong text-sm sm:text-base">Language</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">C/C++</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">MicroPython</td>
                  </tr>
                  <tr className="hover:bg-background-muted transition-colors">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-text-strong text-sm sm:text-base">Duration</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">1000+ minutes</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">800+ minutes</td>
                  </tr>
                  <tr className="hover:bg-background-muted transition-colors">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-text-strong text-sm sm:text-base">Projects</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">10+ experiments</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">8+ mini projects</td>
                  </tr>
                  <tr className="hover:bg-background-muted transition-colors">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-text-strong text-sm sm:text-base">Simulator</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">TinkerCAD</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">WokWi</td>
                  </tr>
                  <tr className="hover:bg-background-muted transition-colors">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-text-strong text-sm sm:text-base">Best For</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">First-time learners</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4 text-text text-sm sm:text-base">IoT enthusiasts</td>
                  </tr>
                  <tr className="hover:bg-background-muted transition-colors">
                    <td className="px-4 sm:px-6 py-3 sm:py-4 font-semibold text-text-strong text-sm sm:text-base">Status</td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <span className="inline-block px-2 sm:px-3 py-1 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-bold">
                        Available Now
                      </span>
                    </td>
                    <td className="px-4 sm:px-6 py-3 sm:py-4">
                      <span className="inline-block px-2 sm:px-3 py-1 bg-border text-text rounded-full text-xs sm:text-sm font-bold">
                        Coming Soon
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative section-padding bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>

        <div className="container-responsive relative z-10 px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-content-wide mx-auto text-center text-white"
          >
            <h2 className="font-heading text-3xl sm:text-2xl md:text-3xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
              Ready to Start Your Engineering Journey?
            </h2>
            <p className="text-lg sm:text-xl lg:text-2xl mb-8 sm:mb-10 leading-relaxed">
              Join 10,000+ students transforming their careers through hands-on learning.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 sm:px-10 py-4 sm:py-5 bg-white text-primary rounded-xl font-bold text-lg sm:text-xl hover:bg-white/90 hover:scale-105 transition-all shadow-2xl inline-flex items-center justify-center"
              >
                <span>Enroll in DYKA</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="px-8 sm:px-10 py-4 sm:py-5 bg-white/10 backdrop-blur-sm text-white border-2 border-white/30 rounded-xl font-bold text-lg sm:text-xl hover:bg-white hover:text-primary transition-all inline-flex items-center justify-center"
              >
                <span>Join PICO Waitlist</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && (
        <div 
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedVideo(null)}
        >
          <div className="max-w-content-wide w-full">
            <div className="relative rounded-2xl overflow-hidden bg-black">
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <video 
                controls 
                autoPlay 
                className="w-full"
              >
                <source src={selectedVideo} type="video/mp4" />
              </video>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
