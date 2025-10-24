import Navigation from '@/components/shared/Navigation';
import Footer from '@/components/shared/Footer';
import PageSection from '@/components/shared/PageSection';
import SectionHeader from '@/components/shared/SectionHeader';

export default function ImpactMediaPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <PageSection background="default">
        <div className="container-responsive">
          <div className="max-w-content mx-auto text-center">
            <SectionHeader
              eyebrow="Impact & Media"
              title="Making Waves in EdTech"
              subtitle="Our journey of transforming engineering education has been recognized by leading publications, awards, and industry leaders across India."
            />
          </div>
        </div>
      </PageSection>

      {/* Awards & Recognition */}
      <PageSection background="muted">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-text-strong mb-4">Awards & Recognition</h2>
            <p className="text-text max-w-2xl mx-auto">
              Validated by India's top incubators, competitions, and innovation communities.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all">
              <div className="text-3xl md:text-2xl md:text-3xl mb-4">🏆</div>
              <h3 className="font-bold text-lg text-text-strong mb-2">TiE Women Pitchfest 2021</h3>
              <p className="text-primary font-bold text-sm mb-2">₹1 Lakh Cash Prize Winner</p>
              <p className="text-xs text-text-weak mb-3">Mysuru, April 2021</p>
              <p className="text-sm text-text">Recognized for innovative approach to engineering education</p>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all">
              <div className="text-3xl md:text-2xl md:text-3xl mb-4">🌐</div>
              <h3 className="font-bold text-lg text-text-strong mb-2">TiE University Global Pitch</h3>
              <p className="text-primary font-bold text-sm mb-2">2021 Global Finalist</p>
              <p className="text-xs text-text-weak mb-3">RVCE, Bangalore</p>
              <a 
                href="https://tieuniversity.org/finals-2021/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sm text-primary hover:underline inline-flex items-center"
              >
                View Finals →
              </a>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all">
              <div className="text-3xl md:text-2xl md:text-3xl mb-4">🇮🇳</div>
              <h3 className="font-bold text-lg text-text-strong mb-2">Startup India Top 50</h3>
              <p className="text-primary font-bold text-sm mb-2">Inspiring Student Entrepreneurs</p>
              <p className="text-xs text-text-weak mb-3">2021</p>
              <p className="text-sm text-text">Government of India recognition for innovation in EdTech</p>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-6 shadow-card hover:shadow-card-hover transition-all">
              <div className="text-3xl md:text-2xl md:text-3xl mb-4">🌍</div>
              <h3 className="font-bold text-lg text-text-strong mb-2">IIE Global Social Impact</h3>
              <p className="text-primary font-bold text-sm mb-2">Award Winner</p>
              <p className="text-xs text-text-weak mb-3">International Recognition</p>
              <p className="text-sm text-text">Global recognition for social impact in education</p>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Press Coverage */}
      <PageSection background="default">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-text-strong mb-4">Press Coverage</h2>
            <p className="text-text max-w-2xl mx-auto">
              Leading publications cover our mission to build true engineers, not just degree holders.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a 
              href="https://www.deccanherald.com/india/karnataka/tie-pitchfest-held-start-up-gets-rs-1-lakh-prize-980571.html"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border-2 border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:border-primary transition-all group"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="text-3xl">📰</div>
                <div>
                  <div className="font-bold text-lg text-text-strong mb-1 group-hover:text-primary transition-colors">Deccan Herald</div>
                  <div className="text-xs text-text-weak">April 29, 2021</div>
                </div>
              </div>
              <h4 className="font-semibold text-text-strong mb-2">TiE Pitchfest Winner</h4>
              <p className="text-sm text-text mb-3">
                Coverage of Sapientury winning ₹1 lakh cash prize at TiE Mysuru Pitchfest for innovative EdTech approach.
              </p>
              <span className="text-sm text-primary font-medium inline-flex items-center">
                Read Article
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>

            <a 
              href="https://blog.iimb.ac.in/making-quality-education-accessible-engineering-students-affordable-prices-sapientury/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border-2 border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:border-primary transition-all group"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="text-3xl">🎓</div>
                <div>
                  <div className="font-bold text-lg text-text-strong mb-1 group-hover:text-primary transition-colors">IIM Bangalore Blog</div>
                  <div className="text-xs text-text-weak">May 28, 2021</div>
                </div>
              </div>
              <h4 className="font-semibold text-text-strong mb-2">NSRCEL Incubation Feature</h4>
              <p className="text-sm text-text mb-3">
                Feature on Sapientury's WSP incubation at NSRCEL and recognition as Startup India Top 50 Student Entrepreneurs.
              </p>
              <span className="text-sm text-primary font-medium inline-flex items-center">
                Read Blog
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>

            <a 
              href="https://themachinemaker.com/young-maker/sapientury-edtech-komal-chenna-kushal-s-l-0206/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border-2 border-border rounded-xl p-6 shadow-card hover:shadow-card-hover hover:border-primary transition-all group"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="text-3xl">👥</div>
                <div>
                  <div className="font-bold text-lg text-text-strong mb-1 group-hover:text-primary transition-colors">The Machine Maker</div>
                  <div className="text-xs text-text-weak">2021</div>
                </div>
              </div>
              <h4 className="font-semibold text-text-strong mb-2">Founder Profile</h4>
              <p className="text-sm text-text mb-3">
                Profile featuring Komal Chenna and Kushal S L, highlighting NSRCEL incubation and TiE achievements.
              </p>
              <span className="text-sm text-primary font-medium inline-flex items-center">
                Read Profile
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </PageSection>

      {/* Blog Features */}
      <PageSection background="muted">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-text-strong mb-4">Blog Features</h2>
            <p className="text-text max-w-2xl mx-auto">
              In-depth stories about our journey from leading educational institutions and publications.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            <a 
              href="https://blog.iimb.ac.in/making-quality-education-accessible-engineering-students-affordable-prices-sapientury/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl md:text-2xl md:text-3xl flex-shrink-0">🏫</div>
                <div className="flex-1">
                  <div className="font-bold text-xl text-text-strong mb-2 group-hover:text-primary transition-colors">
                    IIM Bangalore NSRCEL Blog
                  </div>
                  <div className="text-sm text-text-weak mb-4">May 28, 2021</div>
                  <h4 className="font-semibold text-text-strong mb-3">
                    Making Quality Education Accessible to Engineering Students at Affordable Prices
                  </h4>
                  <p className="text-sm text-text mb-4">
                    Comprehensive feature on Sapientury's mission, WSP incubation at NSRCEL, and recognition as one of Startup India's Top 50 Inspiring Student Entrepreneurs.
                  </p>
                  <div className="flex items-center gap-2 text-primary font-medium text-sm">
                    <span>Read Full Story</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </a>

            <a 
              href="https://newsletter.iimbaa.com/nsrcel-start-up-sapientury/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-border rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all group"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl md:text-2xl md:text-3xl flex-shrink-0">📧</div>
                <div className="flex-1">
                  <div className="font-bold text-xl text-text-strong mb-2 group-hover:text-primary transition-colors">
                    IIMB Alumni Association Digest
                  </div>
                  <div className="text-sm text-text-weak mb-4">June 2021</div>
                  <h4 className="font-semibold text-text-strong mb-3">
                    NSRCEL Start-up: Sapientury
                  </h4>
                  <p className="text-sm text-text mb-4">
                    Alumni association newsletter feature reiterating Sapientury's WSP incubation at NSRCEL and recognition as Top 50 Student Entrepreneurs by Startup India.
                  </p>
                  <div className="flex items-center gap-2 text-primary font-medium text-sm">
                    <span>Read Newsletter</span>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
      </PageSection>

      {/* Impact Metrics */}
      <PageSection background="muted">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-text-strong mb-4">Our Impact</h2>
            <p className="text-text max-w-2xl mx-auto">
              Numbers that tell the story of transformation across India's engineering education landscape.
            </p>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white border border-border rounded-xl p-6 text-center shadow-card">
              <div className="text-2xl md:text-3xl mb-3">🎓</div>
              <div className="text-2xl md:text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-sm text-text-weak">Students Transformed</div>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-6 text-center shadow-card">
              <div className="text-2xl md:text-3xl mb-3">🏛️</div>
              <div className="text-2xl md:text-3xl font-bold text-primary mb-2">45+</div>
              <div className="text-sm text-text-weak">Universities</div>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-6 text-center shadow-card">
              <div className="text-2xl md:text-3xl mb-3">🚀</div>
              <div className="text-2xl md:text-3xl font-bold text-primary mb-2">200+</div>
              <div className="text-sm text-text-weak">Startup Partners</div>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-6 text-center shadow-card">
              <div className="text-2xl md:text-3xl mb-3">💼</div>
              <div className="text-2xl md:text-3xl font-bold text-primary mb-2">5,000+</div>
              <div className="text-sm text-text-weak">Internships</div>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Testimonials */}
      <PageSection background="default">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-text-strong mb-4">What People Say</h2>
            <p className="text-text max-w-2xl mx-auto">
              Hear from students, faculty, and industry leaders about the Sapientury impact.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white border border-border rounded-xl p-6 shadow-card">
              <div className="text-text mb-4 italic">
                "DYKA transformed how we teach embedded systems. Students are actually building projects now."
              </div>
              <div className="border-t border-border pt-4">
                <div className="font-bold text-text-strong">Dr. Kumar</div>
                <div className="text-sm text-text-weak">HOD, Electronics Dept.</div>
                <div className="text-xs text-text-weak">Top Engineering College</div>
              </div>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-6 shadow-card">
              <div className="text-text mb-4 italic">
                "The internship I got through Freshtern kickstarted my career. Real work, real experience."
              </div>
              <div className="border-t border-border pt-4">
                <div className="font-bold text-text-strong">Priya S.</div>
                <div className="text-sm text-text-weak">Student</div>
                <div className="text-xs text-text-weak">Bangalore University</div>
              </div>
            </div>
            
            <div className="bg-white border border-border rounded-xl p-6 shadow-card">
              <div className="text-text mb-4 italic">
                "We hire exclusively from Freshtern now. The quality of candidates is outstanding."
              </div>
              <div className="border-t border-border pt-4">
                <div className="font-bold text-text-strong">Rahul M.</div>
                <div className="text-sm text-text-weak">Founder</div>
                <div className="text-xs text-text-weak">Tech Startup</div>
              </div>
            </div>
          </div>
        </div>
      </PageSection>

      {/* Partners */}
      <PageSection background="muted">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl font-bold text-text-strong mb-4">We are backed by</h2>
            <p className="text-text max-w-2xl mx-auto">
              Trusted by India's leading institutions and innovation communities.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="bg-white border border-border rounded-xl p-4 flex items-center justify-center text-center shadow-card hover:shadow-card-hover transition-all">
              <span className="text-sm font-bold text-text">IIM-Bangalore</span>
            </div>
            <div className="bg-white border border-border rounded-xl p-4 flex items-center justify-center text-center shadow-card hover:shadow-card-hover transition-all">
              <span className="text-sm font-bold text-text">TiE</span>
            </div>
            <div className="bg-white border border-border rounded-xl p-4 flex items-center justify-center text-center shadow-card hover:shadow-card-hover transition-all">
              <span className="text-sm font-bold text-text">NSRCEL</span>
            </div>
            <div className="bg-white border border-border rounded-xl p-4 flex items-center justify-center text-center shadow-card hover:shadow-card-hover transition-all">
              <span className="text-sm font-bold text-text">Startup India</span>
            </div>
            <div className="bg-white border border-border rounded-xl p-4 flex items-center justify-center text-center shadow-card hover:shadow-card-hover transition-all">
              <span className="text-sm font-bold text-text">NASSCOM</span>
            </div>
            <div className="bg-white border border-border rounded-xl p-4 flex items-center justify-center text-center shadow-card hover:shadow-card-hover transition-all">
              <span className="text-sm font-bold text-text">YourStory</span>
            </div>
          </div>
        </div>
      </PageSection>

      <Footer />
    </main>
  );
}
