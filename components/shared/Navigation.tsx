'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/' },
  { 
    name: 'Solutions', 
    href: '#', // Dropdown only, not a clickable link
    subLinks: [
      { name: 'For Universities', href: '/solutions/universities' },
      { name: 'For Students', href: '/solutions/students' },
      { name: 'For Startups', href: '/solutions/startups' },
    ]
  },
  { name: 'Impact & Media', href: '/impact-media' },
  { name: 'About', href: '/about' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all bg-white ${
        isScrolled 
          ? 'shadow-nav' 
          : ''
      }`}
    >
      <div className="max-w-container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo - SLDS Style */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center transition-colors group-hover:scale-105 overflow-hidden">
              <img 
                src="/Assets/Sapientury_logo_trnsprt_non_transparent.jpeg" 
                alt="Sapientury Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="font-heading font-bold text-lg text-text-strong">
              Sapientury
            </span>
          </Link>

          {/* Desktop Navigation - SLDS Style */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <div 
                key={link.name}
                className="relative"
                onMouseEnter={() => link.subLinks && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                {link.subLinks ? (
                  <button
                    className="px-4 py-2 text-base font-bold text-text hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    href={link.href}
                    className="px-4 py-2 text-base font-bold text-text hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                )}

                {/* Dropdown Menu - SLDS Style */}
                {link.subLinks && activeDropdown === link.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 5 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl border border-border shadow-card-hover overflow-hidden"
                  >
                    {link.subLinks.map((subLink) => (
                      <Link
                        key={subLink.name}
                        href={subLink.href}
                        className="block px-4 py-3 text-base text-text hover:bg-background-subtle hover:text-primary transition-colors"
                      >
                        {subLink.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Buttons - SLDS Style */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link 
              href="/contact"
              className="px-4 py-2 text-base font-bold text-primary hover:text-primary-dark transition-colors"
            >
              Contact Us
            </Link>
            <a
              href="https://www.freshtern.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Explore Freshtern
            </a>
          </div>

          {/* Mobile Menu Button - SLDS Style */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-text hover:bg-background-subtle transition-colors"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={2}
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu - SLDS Style */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-border"
          >
            <div className="px-4 py-4 space-y-2">
                {navLinks.map((link) => (
                <div key={link.name}>
                  {link.subLinks ? (
                    <div className="block px-4 py-2 text-base font-semibold text-text">
                      {link.name}
                    </div>
                  ) : (
                    <Link
                      href={link.href}
                      className="block px-4 py-2 text-base text-text hover:bg-background-subtle hover:text-primary rounded-lg transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.name}
                    </Link>
                  )}
                  {link.subLinks && (
                    <div className="ml-4 mt-1 space-y-1">
                      {link.subLinks.map((subLink) => (
                        <Link
                          key={subLink.name}
                          href={subLink.href}
                          className="block px-4 py-2 text-base text-text-weak hover:text-primary transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {subLink.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-4 space-y-2">
                <Link
                  href="/contact"
                  className="btn-secondary w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
                <a
                  href="https://www.freshtern.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full"
                >
                  Explore Freshtern
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

