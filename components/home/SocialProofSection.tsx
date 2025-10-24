'use client';

import { motion } from 'framer-motion';
import PageSection from '../shared/PageSection';
import SectionHeader from '../shared/SectionHeader';

const universities = [
  { name: 'Bangalore University', logo: '/Assets/partnered heis/Bangalore_University_logo.png' },
  { name: 'RVCE', logo: '/Assets/partnered heis/rvce.png' },
  { name: 'BIT', logo: '/Assets/partnered heis/bit.jpg' },
  { name: 'BMSIT', logo: '/Assets/partnered heis/bmsitm.JPG' },
  { name: 'NMIT', logo: '/Assets/partnered heis/nmit.JPG' },
  { name: 'JSSATE', logo: '/Assets/partnered heis/jssate.png' },
  { name: 'Acharya', logo: '/Assets/partnered heis/acharya.png' },
  { name: 'REVA', logo: '/Assets/partnered heis/reva.JPG' },
  { name: 'HKBK', logo: '/Assets/partnered heis/HKBK-College-Logo.png' },
  { name: 'New Horizon', logo: '/Assets/partnered heis/new-horizon-college of engineering.png' },
  { name: 'Canara', logo: '/Assets/partnered heis/canara.png' },
  { name: 'GITAM', logo: '/Assets/partnered heis/gitam.jpg' },
  { name: 'Nitte', logo: '/Assets/partnered heis/nitte.jpg' },
  { name: 'Rajeswari', logo: '/Assets/partnered heis/rajeswari.jpg' },
  { name: 'Brindavan', logo: '/Assets/partnered heis/Brindavan college.JPG' },
];

const companies = [
  { name: 'Skippi', logo: '/Assets/shark tank startups/Skippi.webp' },
  { name: 'Menstrupedia', logo: '/Assets/shark tank startups/menstrupedia.webp' },
  { name: 'Wakao', logo: '/Assets/shark tank startups/wakao.webp' },
  { name: 'Beyond Snack', logo: '/Assets/shark tank startups/beyond snack.png' },
  { name: 'Good Good Piggy', logo: '/Assets/shark tank startups/good good piggy.png' },
  { name: 'CommBucha', logo: '/Assets/shark tank startups/logo-commbucha.png' },
  { name: 'BluePine Foods', logo: '/Assets/shark tank startups/bluepine foods.png' },
  { name: 'Beyond Water', logo: '/Assets/shark tank startups/beyondwater.png' },
  { name: 'Stoned Santa', logo: '/Assets/shark tank startups/stoned santa.png' },
  { name: 'Hammer', logo: '/Assets/shark tank startups/hammer.png' },
  { name: 'Kabira', logo: '/Assets/shark tank startups/kabira.png' },
  { name: 'Torchit', logo: '/Assets/shark tank startups/torchit-black-logo.png' },
  { name: 'Gold Life', logo: '/Assets/shark tank startups/gold-life-main-logo.jpg' },
  { name: 'Isak Fragrances', logo: '/Assets/shark tank startups/isak.png' },
];

const successStories = [
  {
    name: 'Priya Sharma',
    role: 'Software Engineer',
    company: 'Skippi',
    salary: '₹8.5L',
    image: '/Assets/Stock Photos of students/2.png',
    quote: 'DYKA program gave me the hands-on experience that got me my dream job at a Shark Tank startup.',
    university: 'Bangalore University'
  },
  {
    name: 'Arjun Patel',
    role: 'IoT Engineer',
    company: 'Menstrupedia',
    salary: '₹7.2L',
    image: '/Assets/Stock Photos of students/3.png',
    quote: 'The Raspberry Pi Pico projects I built during PICO helped me master Python and IoT.',
    university: 'RVCE'
  },
  {
    name: 'Sneha Reddy',
    role: 'Product Manager',
    company: 'Wakao',
    salary: '₹9.1L',
    image: '/Assets/Stock Photos of students/4.png',
    quote: 'Chiguru LMS helped me transition smoothly from school to college with essential skills.',
    university: 'BIT'
  },
];

export default function SocialProofSection() {
  return (
    <PageSection background="muted">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <SectionHeader
          eyebrow="Trusted by India's Best"
          title="10,000+ students from top universities are building their future with Sapientury"
          subtitle="Join the community that's transforming engineering education across India"
        />
      </motion.div>

      {/* University Partners - Scrolling Left */}
      <div className="mt-16">
        <div className="text-center mb-8">
          <h3 className="text-lg font-bold text-text-strong mb-2">Partner Universities</h3>
          <p className="text-sm text-text-weak">45+ institutions trust our platform</p>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex">
            {/* First set */}
            <div className="flex animate-scroll-left">
              {universities.map((uni, index) => (
                <div
                  key={`uni-first-${uni.name}-${index}`}
                  className="flex-shrink-0 mx-3"
                >
                  <div className="bg-white border-2 border-border rounded-xl p-6 w-[180px] h-32 flex flex-col items-center justify-center hover:border-primary hover:shadow-lg transition-all duration-300 group overflow-hidden">
                    <div className="w-16 h-16 flex items-center justify-center mb-2">
                      <img 
                        src={uni.logo} 
                        alt={uni.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-sm font-bold text-text-strong truncate w-full text-center">{uni.name}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex animate-scroll-left" aria-hidden="true">
              {universities.map((uni, index) => (
                <div
                  key={`uni-second-${uni.name}-${index}`}
                  className="flex-shrink-0 mx-3"
                >
                  <div className="bg-white border-2 border-border rounded-xl p-6 w-[180px] h-32 flex flex-col items-center justify-center hover:border-primary hover:shadow-lg transition-all duration-300 group overflow-hidden">
                    <div className="w-16 h-16 flex items-center justify-center mb-2">
                      <img 
                        src={uni.logo} 
                        alt={uni.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-sm font-bold text-text-strong truncate w-full text-center">{uni.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hiring Companies - Scrolling Right */}
      <div className="mt-16">
        <div className="text-center mb-8">
          <h3 className="text-lg font-bold text-text-strong mb-2">Hiring Partners</h3>
          <p className="text-sm text-text-weak">200+ startups and companies actively recruit our graduates</p>
        </div>
        
        <div className="relative overflow-hidden">
          <div className="flex">
            {/* First set */}
            <div className="flex animate-scroll-right">
              {companies.map((company, index) => (
                <div
                  key={`company-first-${company.name}-${index}`}
                  className="flex-shrink-0 mx-3"
                >
                  <div className="bg-white border-2 border-border rounded-xl p-6 w-[180px] h-32 flex flex-col items-center justify-center hover:border-primary hover:shadow-lg transition-all duration-300 group overflow-hidden">
                    <div className="w-16 h-16 flex items-center justify-center mb-2">
                      <img 
                        src={company.logo} 
                        alt={company.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-sm font-bold text-text-strong truncate w-full text-center">{company.name}</div>
                  </div>
                </div>
              ))}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex animate-scroll-right" aria-hidden="true">
              {companies.map((company, index) => (
                <div
                  key={`company-second-${company.name}-${index}`}
                  className="flex-shrink-0 mx-3"
                >
                  <div className="bg-white border-2 border-border rounded-xl p-6 w-[180px] h-32 flex flex-col items-center justify-center hover:border-primary hover:shadow-lg transition-all duration-300 group overflow-hidden">
                    <div className="w-16 h-16 flex items-center justify-center mb-2">
                      <img 
                        src={company.logo} 
                        alt={company.name}
                        className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    <div className="text-sm font-bold text-text-strong truncate w-full text-center">{company.name}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Success Stories */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="mt-16"
      >
        <div className="text-center mb-8">
          <h3 className="text-lg font-bold text-text-strong mb-2">Success Stories</h3>
          <p className="text-sm text-text-weak">Real students, real results, real impact</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {successStories.map((story, index) => (
            <motion.div
              key={story.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full overflow-hidden">
                  <img 
                    src={story.image} 
                    alt={story.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-base text-text-strong truncate">{story.name}</h4>
                  <p className="text-sm text-text-weak truncate">{story.role} at {story.company}</p>
                  <p className="text-sm text-primary font-bold">{story.salary} starting salary</p>
                </div>
              </div>
              
              <blockquote className="text-base text-text italic mb-4 line-clamp-3">
                "{story.quote}"
              </blockquote>
              
              <div className="flex items-center justify-between text-sm text-text-weak">
                <span className="truncate">Graduated from {story.university}</span>
                <div className="flex items-center space-x-1">
                  <svg className="w-3 h-3 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Placed</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-16 text-center"
      >
        <div className="bg-white border border-border rounded-xl p-8 shadow-card overflow-hidden">
          <h3 className="text-2xl font-bold text-text-strong mb-4">
            Ready to join India's most successful engineering community?
          </h3>
          <p className="text-base text-text mb-6 max-w-2xl mx-auto">
            Start building real projects today and join thousands of students who've transformed their careers with Sapientury.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.freshtern.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-base h-12 px-8"
            >
              Start Your Journey
            </a>
            <a
              href="#ecosystem"
              className="btn-secondary text-base h-12 px-8"
            >
              Explore Programs
            </a>
          </div>
        </div>
      </motion.div>
    </PageSection>
  );
}
