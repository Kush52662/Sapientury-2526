import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Programs - Sapientury',
  description: 'Hands-on learning programs: DYKA (Arduino Mastery), PICO (Internship Prep), and Chiguru (Live Industry Talks)',
};

const programs = [
  {
    id: 'dyka',
    name: 'DYKA',
    fullName: 'Do You Know Arduino?',
    tagline: 'Master embedded systems through hands-on projects',
    icon: '🔧',
    description: 'India most comprehensive Arduino learning program. 60 hours of practical training with real hardware.',
    stats: { students: '8,000+', projects: '20+', duration: '60 hrs' },
    highlights: [
      'Physical Arduino kit delivered to your door',
      '20+ real-world projects from basics to advanced',
      'Learn sensors, motors, IoT, and more',
      'Industry-recognized certificate',
      'Lifetime community access',
    ],
    price: '₹1,250 (Early Bird) / ₹2,700 (Regular)',
    link: '/programs/dyka',
  },
  {
    id: 'pico',
    name: 'PICO',
    fullName: 'Placement & Internship Confidence Overhaul',
    tagline: 'Get internship-ready in 30 days',
    icon: '🎯',
    description: 'Comprehensive placement preparation program covering resume, interview, and job search skills.',
    stats: { students: '5,000+', duration: '30 days', price: 'FREE' },
    highlights: [
      'Professional resume building workshop',
      'Mock interviews with industry experts',
      'LinkedIn profile optimization',
      'Internship search strategies',
      'Soft skills development',
    ],
    price: 'FREE',
    link: '/programs/pico',
  },
  {
    id: 'chiguru',
    name: 'Chiguru',
    fullName: 'Live Industry Talk Show',
    tagline: 'Learn from industry leaders',
    icon: '🎙️',
    description: 'A 50-episode series of live conversations with founders, CTOs, and industry experts sharing real insights.',
    stats: { episodes: '50', attendees: '10,000+', format: 'Live' },
    highlights: [
      '50-episode series with top industry leaders',
      'Topics: Tech, startups, careers, innovation',
      'Live Q&A with speakers',
      'Networking opportunities',
      'Recorded sessions available',
    ],
    price: 'FREE',
    link: '/programs/chiguru',
  },
];

export default function ProgramsHub() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      
      {/* Hero - White Background */}
      <section className="relative pt-32 pb-20 bg-white">
        <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6">
            Programs That Actually Teach
          </h1>
          <p className="text-base lg:text-lg text-neutral-600 max-w-content mx-auto">
            No more theory-only classes. Learn practical skills through hands-on projects, 
            expert mentorship, and real industry exposure.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="section-padding bg-neutral-50">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-3 gap-8">
            {programs.map((program) => (
              <div key={program.id} className="group">
                {/* White card with amber border */}
                <div className="bg-white border-2 border-amber-400 rounded-xl shadow-sm hover:shadow-md transition-all h-full flex flex-col p-8">
                  <div className="text-5xl mb-4">{program.icon}</div>
                  
                  <h2 className="font-heading text-3xl font-bold text-primary mb-2">
                    {program.name}
                  </h2>
                  
                  <p className="text-neutral-500 font-medium mb-4">{program.tagline}</p>
                  
                  <p className="text-neutral-600 mb-6">{program.description}</p>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {Object.entries(program.stats).map(([key, value]) => (
                      <div key={key} className="bg-neutral-50 rounded-xl p-3 text-center">
                        <div className="font-bold text-primary text-sm">{value}</div>
                        <div className="text-xs text-neutral-500 capitalize">{key}</div>
                      </div>
                    ))}
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 mb-6 flex-grow">
                    {program.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start space-x-2">
                        <svg className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-neutral-700">{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Price & CTA */}
                  <div className="border-t border-neutral-200 pt-6">
                    <div className="text-xl font-bold text-primary mb-4">{program.price}</div>
                    <Link
                      href={program.link}
                      className="block w-full text-center px-6 py-3 bg-accent hover:bg-accent-dark text-white rounded-xl font-semibold transition-all shadow-sm hover:shadow-md"
                    >
                      Learn More →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-white">
        <div className="container-wide text-center">
          <div className="bg-white border-2 border-accent rounded-2xl p-12">
            <h2 className="font-heading text-3xl lg:text-4xl font-bold text-primary mb-4">
              Not Sure Which Program to Choose?
            </h2>
            <p className="text-xl text-neutral-600 mb-8">
              Let us help you find the right program for your goals
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-accent hover:bg-accent-dark text-white rounded-xl font-semibold text-lg transition-colors shadow-sm"
            >
              Contact Us →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
