'use client';

import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import PageSection from '@/components/shared/PageSection';
import SectionHeader from '@/components/shared/SectionHeader';
import { motion } from 'framer-motion';
import Link from 'next/link';

const milestones = [
  { year: '2020', event: 'Founded during pandemic', description: 'Started with a mission to fix engineering education' },
  { year: '2021', event: 'NSRCEL Incubation', description: 'Selected by IIM-Bangalore incubator' },
  { year: '2021', event: 'TiE Women Pitchfest Winner', description: 'Won prestigious startup competition' },
  { year: '2022', event: '$200K Seed Funding', description: 'Raised seed round to scale impact' },
  { year: '2022', event: 'Freshtern Launch', description: 'Launched career success platform' },
  { year: '2023', event: '10,000+ Students', description: 'Reached milestone of transforming 10K lives' },
  { year: '2024', event: 'Complete Ecosystem', description: 'Built end-to-end EdTech solution' },
];

const values = [
  {
    icon: '🎯',
    title: 'Practical First',
    description: 'Theory means nothing without hands-on practice. We believe in learning by doing, always.',
  },
  {
    icon: '💡',
    title: 'Innovation',
    description: 'Challenge the status quo. Engineering education needed disruption, so we disrupted it.',
  },
  {
    icon: '🤝',
    title: 'Impact Over Profit',
    description: 'We measure success in lives transformed, not just revenue generated.',
  },
  {
    icon: '🚀',
    title: 'Student-Centric',
    description: 'Every decision we make puts student success and career outcomes first.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      <Navigation />
      
      {/* Hero */}
      <PageSection background="gradient" className="relative overflow-hidden" disablePadding>
        <div className="absolute inset-0 opacity-60">
          <div className="absolute top-24 left-10 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-24 right-10 w-[28rem] h-[28rem] bg-secondary/20 rounded-full blur-3xl"></div>
        </div>

        <div className="relative z-10 container-responsive pt-32 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-content mx-auto text-center text-white space-y-6"
          >
            <p className="section-eyebrow text-white/70">Our Mission</p>
            <h1 className="font-heading text-3xl md:text-2xl md:text-3xl lg:text-6xl font-bold">
              Building True Engineers,
              <span className="block text-white/80">Not Just Degree-Holders</span>
            </h1>
            <p className="text-xl lg:text-2xl text-white/80">
              The story of how we are transforming engineering education in India — one student at a time.
            </p>
          </motion.div>
        </div>
      </PageSection>

      {/* Origin Story */}
      <PageSection background="surface">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-content mx-auto space-y-6 text-neutral-700"
        >
          <SectionHeader
            align="left"
            eyebrow="How It Started"
            title="Our Story"
            subtitle="From a single question in 2020 to India&apos;s most comprehensive engineering ecosystem."
          />

          <p className="text-lg leading-relaxed">
            In 2020, during the pandemic, we asked a simple question: <strong>&quot;Why can&apos;t engineering students build what they study?&quot;</strong>
          </p>

          <p className="text-lg leading-relaxed">
            After four years of engineering education, most students graduate without ever touching real hardware, building actual projects, or solving real problems. They can recite definitions but cannot create solutions.
          </p>

          <div className="bg-secondary-light/20 border border-secondary-light rounded-2xl p-8">
            <p className="text-xl font-semibold text-primary italic">
              &ldquo;We realised the system was training students to pass exams, not to become engineers. So we decided to build the bridge between theory and practice.&rdquo;
            </p>
          </div>

          <p className="text-lg leading-relaxed">
            Starting with <strong>DYKA (Do You Know Arduino?)</strong>, we gave students their first taste of hands-on learning. Physical kits, real projects, practical skills. The response was overwhelming — students finally felt like engineers.
          </p>

          <p className="text-lg leading-relaxed">
            But we did not stop there. We built <strong>SapienLMS</strong> for universities to modernize their infrastructure, <strong>PICO</strong> to prepare students for internships, <strong>Chiguru</strong> to connect them with industry experts, and <strong>Freshtern</strong> to launch their careers.
          </p>

          <p className="text-lg leading-relaxed">
            Today, we are India&apos;s only complete EdTech ecosystem — from classroom to career, from theory to practice, from unemployable to unstoppable.
          </p>
        </motion.div>
      </PageSection>

      {/* Milestones Timeline */}
      <PageSection background="surface">
        <div className="text-center">
          <SectionHeader
            eyebrow="Milestones"
            title="Our Journey"
            subtitle="From an idea during the pandemic to India&apos;s premier EdTech ecosystem."
          />
        </div>

        <div className="relative mt-16">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border-brand/40 transform -translate-x-1/2 hidden lg:block"></div>

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year + milestone.event}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`flex items-center gap-8 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                  <div className="inline-block bg-surface-DEFAULT rounded-xl shadow-card hover:shadow-card-hover transition-all p-6 border border-border-brand/30">
                    <div className="text-accent font-bold text-lg mb-2">{milestone.year}</div>
                    <h3 className="font-bold text-xl text-primary mb-2">{milestone.event}</h3>
                    <p className="text-neutral-600">{milestone.description}</p>
                  </div>
                </div>

                <div className="hidden lg:block relative z-10">
                  <div className="w-6 h-6 bg-accent rounded-full border-4 border-surface-DEFAULT shadow-card"></div>
                </div>

                <div className="flex-1"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </PageSection>

      {/* Values */}
      <PageSection background="tinted">
        <div className="text-center">
          <SectionHeader
            eyebrow="Beliefs"
            title="Our Values"
            subtitle="These principles shape every program, partnership, and product we build."
          />
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-surface-DEFAULT rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all border border-border-DEFAULT text-center"
            >
              <div className="text-3xl md:text-2xl md:text-3xl mb-4">{value.icon}</div>
              <h3 className="font-bold text-lg text-primary mb-2">{value.title}</h3>
              <p className="text-neutral-600 text-sm">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </PageSection>

      {/* Recognition */}
      <PageSection background="brand">
        <div className="text-center text-white">
          <SectionHeader
            tone="on-dark"
            eyebrow="Recognition"
            title="Trusted by Leaders"
            subtitle="Backed by India&apos;s top startup platforms and innovation ecosystems."
          />
        </div>

        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[
            { icon: '🏆', title: 'NSRCEL IIM-B', subtitle: 'Incubated' },
            { icon: '👑', title: 'TiE Pitchfest', subtitle: 'Winner 2021' },
            { icon: '🇮🇳', title: 'Top 50', subtitle: 'Startup India' },
            { icon: '💰', title: '$200K', subtitle: 'Seed Funded' },
          ].map((item) => (
            <div key={item.title} className="space-y-3">
              <div className="text-3xl md:text-2xl md:text-3xl">{item.icon}</div>
              <div className="font-bold text-xl">{item.title}</div>
              <div className="text-sm text-white/70">{item.subtitle}</div>
            </div>
          ))}
        </div>
      </PageSection>

      {/* CTA */}
      <PageSection background="surface" className="section-shell-tight">
        <div className="max-w-content mx-auto text-center">
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-primary mb-6">
            Join Our Mission
          </h2>
          <p className="text-xl text-neutral-600 mb-8">
            Whether you are a university, student, or startup — let us transform education together.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-accent text-white rounded-xl font-semibold text-lg hover:bg-accent-dark transition-colors shadow-card"
          >
            Get in Touch →
          </Link>
        </div>
      </PageSection>

      <Footer />
    </main>
  );
}
