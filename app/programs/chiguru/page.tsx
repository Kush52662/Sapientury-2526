import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import PageSection from '@/components/shared/PageSection';
import SectionHeader from '@/components/shared/SectionHeader';
import Link from 'next/link';

export default function ChiguruPage() {
  return (
    <main className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <PageSection background="default">
        <div className="container-responsive">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center space-x-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                <span className="text-sm font-bold text-primary">Student Induction Initiative</span>
              </div>
              
              <h1 className="font-heading text-2xl md:text-3xl lg:text-3xl md:text-2xl md:text-3xl font-bold mb-6 leading-tight text-text-strong">
                Chiguru: Digital
                <span className="text-primary"> Student Induction</span>
              </h1>
              
              <p className="text-xl text-text mb-8 leading-relaxed">
                Launched by Dr. C.N. Ashwath Narayan, Honorable Minister of Higher Education, Karnataka. 
                A comprehensive Student Induction Initiative to help Engineering & Tech Higher Educational 
                Institutes across Karnataka in faster technology adoption and enhanced virtual learning as prescribed by NEP 2020.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="https://www.freshtern.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-base h-12 px-8"
                >
                  Learn More
                </a>
                <Link href="/contact" className="btn-secondary text-base h-12 px-8">
                  Contact Us
                </Link>
              </div>
              
              <div className="flex items-center space-x-6 text-sm text-text-weak">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>NEP 2020 Compliant</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Government Partnership</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Mobile LMS</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-xl border border-border shadow-card overflow-hidden aspect-square">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-32 h-32 bg-white rounded-xl border-4 border-primary shadow-lg flex items-center justify-center mb-6 overflow-hidden">
                    <img 
                      src="/Assets/SapienLMS/mobile.png" 
                      alt="Chiguru Mobile LMS"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg font-bold text-text-strong mb-2">Mobile LMS App</h3>
                  <p className="text-sm text-text">15 Self-paced Courses</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Minister Quote Section */}
      <PageSection background="muted">
        <div className="container-responsive">
          <div className="max-w-content mx-auto text-center">
            <div className="bg-white border border-border rounded-xl p-8 shadow-card">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <blockquote className="text-2xl font-bold text-text-strong mb-6 italic">
                "A Program like this is very much needed to help students going from a school to college perspective"
              </blockquote>
              <div className="text-lg text-text-strong font-bold">Dr. C.N. Ashwath Narayan</div>
              <div className="text-text-weak">Honorable Minister of Higher Education, Karnataka</div>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Program Objectives */}
      <PageSection background="default">
        <div className="container-responsive">
        <SectionHeader
            eyebrow="Program Objectives"
            title="Chiguru's Mission"
            subtitle="To aid colleges in the post-pandemic era with complete digital transformation"
          />
          
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-text-strong mb-4">Digital Transformation</h3>
              <p className="text-text">
                Help Institutions with complete Digital Transformation, prescribed by NEP 2020. 
                Quick adoption of user-friendly Learning Management System.
              </p>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all text-center">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-text-strong mb-4">World-Class Content</h3>
              <p className="text-text">
                Give students access to World-Class content, curated by Sapientury, 
                that is in-line with AICTE & NEP 2020 standards.
              </p>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all text-center">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-text-strong mb-4">College Readiness</h3>
              <p className="text-text">
                Aid Institutions to provide the right 'readiness' orientation for college, 
                helping students transition smoothly from school to college.
              </p>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Chiguru Offerings */}
      <PageSection background="muted">
        <div className="container-responsive">
        <SectionHeader
            eyebrow="Chiguru Offerings"
            title="What We Provide"
            subtitle="Complete digital learning solution for student induction"
          />
          
          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-text-strong mb-4">Mobile-App Learning Management System</h3>
              <p className="text-text">
                Complete mobile application for students to access courses anytime, anywhere. 
                Highly interactive with gamification features and community engagement.
              </p>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-text-strong mb-4">15 Self-paced Virtual Courses</h3>
              <p className="text-text">
                Curated courses on Student Induction Topics, each 100 minutes in duration. 
                Asynchronous learning with self-paced videos and quizzes.
              </p>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all">
              <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-6">
                <svg className="w-8 h-8 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              </div>
              <h3 className="font-bold text-xl text-text-strong mb-4">Faculty Training</h3>
              <p className="text-text">
                Comprehensive training for faculty on using the Learning Management System, 
                ensuring smooth implementation and adoption across institutions.
              </p>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Course Programs */}
      <PageSection background="default">
        <div className="container-responsive">
        <SectionHeader
            eyebrow="Course Programs"
            title="15 Courses Across 3 Programs"
            subtitle="Holistic readiness for the fresher student community"
          />
          
          <div className="grid lg:grid-cols-3 gap-8 mt-16">
            {/* Program 1 */}
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl text-text-strong">Survival Skills for the 21st Century</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Critical Thinking & Problem Solving</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Digital Literacy & Wellbeing</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Proactiveness & Entrepreneurship</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Oral and Written Communication</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Collaboration, Networking and Influencing</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Curiosity & Imagination</span>
                </li>
              </ul>
            </div>

            {/* Program 2 */}
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl text-text-strong">Introduction of Engineering Essentials</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">User-Centric Product Design</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Intro to Project Management</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Rapid Design & Prototyping</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Programming Vocabulary</span>
                </li>
              </ul>
            </div>

            {/* Program 3 */}
            <div className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center mr-4">
                  <svg className="w-6 h-6 text-warning" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-xl text-text-strong">Teen 2 Adult Transition</h3>
              </div>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Human Values & Character Education</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Defending against Drug, Alcohol, & Sexual Abuse</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Time management & Productivity</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Maintaining Mind + Body + Soul Health</span>
                </li>
                <li className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-success" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm text-text">Personal Finance</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Partnership Section */}
      <PageSection background="muted">
        <div className="container-responsive">
          <SectionHeader
            eyebrow="Government Partnership"
            title="Karnataka Digital Economy Mission"
            subtitle="Conducted in partnership with Govt. of Karnataka Section 8 organization"
          />
          
          <div className="max-w-content mx-auto text-center mt-16">
            <div className="bg-white border border-border rounded-xl p-8 shadow-card">
              <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="font-bold text-2xl text-text-strong mb-4">KDEM Partnership</h3>
              <p className="text-lg text-text mb-6">
                Chiguru is conducted in partnership with Karnataka Digital Economy Mission (KDEM), 
                a Government of Karnataka started Section 8 organization, ensuring alignment with 
                state education policies and NEP 2020 implementation.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-text-weak">
                <span className="px-4 py-2 bg-primary/10 text-primary rounded-full">NEP 2020 Compliant</span>
                <span className="px-4 py-2 bg-success/10 text-success rounded-full">Government Backed</span>
                <span className="px-4 py-2 bg-warning/10 text-warning rounded-full">State Initiative</span>
              </div>
            </div>
          </div>
        </div>
      </PageSection>

      {/* CTA Section */}
      <PageSection background="brand">
        <div className="container-responsive text-center">
          <h2 className="font-heading text-3xl lg:text-2xl md:text-3xl font-bold text-white mb-6">
            Ready to Transform Student Induction?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Join the digital transformation of higher education in Karnataka. 
            Help your students transition smoothly from school to college with our comprehensive LMS platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://www.freshtern.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-lg h-14 px-10"
            >
              Learn More
            </a>
            <Link href="/contact" className="btn-secondary text-lg h-14 px-10">
              Contact Us
            </Link>
          </div>
        </div>
      </PageSection>

      <Footer />
    </main>
  );
}