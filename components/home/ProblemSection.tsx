'use client';

import { motion } from 'framer-motion';
import PageSection from '../shared/PageSection';
import SectionHeader from '../shared/SectionHeader';

export default function ProblemSection() {
  return (
    <PageSection background="tinted">
      <div className="space-y-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader
            eyebrow="The Gap"
            title={(
              <>
                Engineering Education Is{' '}
                <span className="text-critical">Broken</span>
              </>
            )}
            subtitle="Millions of students are trained for exams, not innovation — leaving them unprepared for tomorrows engineering challenges."
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left - Problem Illustration - SLDS Style */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Image Placeholder */}
            <div className="relative bg-background-subtle rounded-xl border border-border shadow-card overflow-hidden aspect-square">
              {/* ⚠️ PLACEHOLDER - Replace with diagram/illustration */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-32 h-32 bg-critical-light rounded-full mb-4 flex items-center justify-center border border-critical">
                  <svg className="w-16 h-16 text-critical" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-text-strong font-bold text-base mb-2">Replace with:</p>
                <p className="text-text text-base">Problem illustration<br/>Brain with pain points<br/>or infographic showing gaps</p>
                <p className="text-text-weak text-sm mt-4">Stock: education problem visual</p>
              </div>
            </div>

            {/* Pain Points as Cards - SLDS Style */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-xl border border-border shadow-card p-4 max-w-[200px] overflow-hidden">
              <div className="text-2xl font-bold text-critical">60%</div>
              <div className="text-sm text-text">Engineers are unemployable<br/><span className="text-text-weak">— NASSCOM Report</span></div>
            </div>

            <div className="absolute -top-4 -right-4 bg-white rounded-xl border border-border shadow-card p-4 max-w-[180px] overflow-hidden">
              <div className="text-2xl font-bold text-critical">0</div>
              <div className="text-sm text-text">Real projects before graduation<br/><span className="text-text-weak">— Industry average</span></div>
            </div>
          </motion.div>

          {/* Right - The Astronaut Problem Card - SLDS Style */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-neutral-900 rounded-2xl border border-border shadow-card-hover p-8 lg:p-10 text-white">
              <div className="flex items-start space-x-4 mb-6">
                <div className="text-4xl">🚀</div>
                <div>
                  <h3 className="font-heading text-2xl font-bold mb-2">
                    The Astronaut Problem
                  </h3>
                </div>
              </div>

              <p className="text-base text-white/80 mb-6 leading-relaxed">
                Imagine training astronauts with only textbooks — no simulators, no practice, just theory. 
                Then expecting them to land on the moon.
              </p>

              <div className="bg-white/5 rounded-xl border border-white/10 p-6 mb-6">
                <p className="text-white font-bold text-base mb-3">
                  That is exactly what we do to engineering students.
                </p>
                <p className="text-white/80 text-base leading-relaxed">
                  We teach them circuits on blackboards, sensors in PowerPoints, and programming through memorization — 
                  then expect them to build the future.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-6">
                <p className="text-primary-light font-bold text-lg mb-2">
                  It is time to give them the launchpad they deserve.
                </p>
                <p className="text-white/80 text-base">
                  Real hardware. Real projects. Real skills.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid - SLDS Style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            { stat: 'Outdated Curriculum', desc: 'Theory from the 1990s does not prepare students for 2025 jobs' },
            { stat: 'Zero Hands-On', desc: 'Students graduate without touching real hardware or building projects' },
            { stat: 'Industry Gap', desc: 'What they learn vs What employers need' },
          ].map((item) => (
            <div
              key={item.stat}
              className="bg-white rounded-xl p-6 shadow-card border border-border overflow-hidden"
            >
              <h4 className="font-bold text-lg text-text-strong mb-2">{item.stat}</h4>
              <p className="text-text text-base line-clamp-2">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </PageSection>
  );
}
