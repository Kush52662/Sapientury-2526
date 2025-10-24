'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative bg-background-subtle overflow-hidden">
      <div className="container-responsive section-padding-spacious">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 bg-background-muted px-4 py-2 rounded-full border border-border"
              >
                <span className="w-2 h-2 bg-success rounded-full"></span>
                <span className="text-sm font-bold text-text-strong">IIM-Bangalore Incubated • $200K Funded</span>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 bg-background-muted px-4 py-2 rounded-full border border-border"
              >
                <span className="w-2 h-2 bg-success rounded-full"></span>
                <span className="text-sm font-bold text-text-strong">NSRCEL Incubated</span>
              </motion.div>
            </div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="font-heading text-2xl md:text-4xl font-bold text-text-strong leading-tight mb-6">
                Building True
                <br />
                <span className="text-primary">Creators</span>
              </h1>
              
              <p className="text-base text-text leading-relaxed max-w-xl">
                India's only complete EdTech ecosystem — transforming engineering education from digital classrooms to career success.
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-8 py-6"
            >
              <div>
                <div className="text-2xl font-bold text-text-strong mb-1">10,000+</div>
                <div className="text-sm text-text-weak">Students</div>
              </div>
              
              <div>
                <div className="text-2xl font-bold text-text-strong mb-1">200+</div>
                <div className="text-sm text-text-weak">Startups</div>
              </div>
              
              <div>
                <div className="text-2xl font-bold text-text-strong mb-1">45+</div>
                <div className="text-sm text-text-weak">Universities</div>
              </div>
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/solutions/students"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-all text-base shadow-lg hover:shadow-xl hover:scale-105"
              >
                Launch Your Career
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              
              <Link
                href="#ecosystem"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-text-strong font-bold rounded-xl border-2 border-border hover:border-primary hover:bg-background-muted transition-all text-base"
              >
                Explore Ecosystem
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative bg-primary/5 rounded-2xl p-8 border-2 border-primary/10 shadow-2xl aspect-square flex items-center justify-center overflow-hidden">
              {/* Placeholder for actual image */}
              <div className="text-center space-y-6">
                <div className="w-32 h-32 bg-primary/10 rounded-2xl mx-auto flex items-center justify-center border-2 border-primary/20">
                  <svg className="w-16 h-16 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                </div>
                
                <div className="space-y-3 max-w-sm mx-auto">
                  <h3 className="font-bold text-lg text-text-strong">Replace with:</h3>
                  <p className="text-base text-text leading-relaxed">
                    Students working with Arduino boards<br />
                    Lab setting / Hands-on learning
                  </p>
                  <p className="text-sm text-text-weak italic">
                    Use image from Version 1 or 2
                  </p>
                </div>
              </div>
            </div>

            {/* Top 50 Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-4 -right-4 bg-white rounded-xl px-6 py-4 shadow-xl border-2 border-primary overflow-hidden"
            >
              <div className="text-4xl font-bold text-primary mb-1">Top 50</div>
              <div className="text-sm font-bold text-text-strong">Startup India</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-text-weak"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
}