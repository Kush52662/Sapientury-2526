'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

/**
 * DYKA Program Redirect Page
 * Redirects to consolidated STEM programs page
 */

export default function DYKARedirectPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect after a brief moment
    const timer = setTimeout(() => {
      router.replace('/solutions/students/stem-programs#dyka');
    }, 1500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-primary/5 to-primary/10">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md mx-auto p-8"
      >
        {/* Animated Icon */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="text-7xl mb-6"
        >
          🔄
        </motion.div>

        {/* Message */}
        <h1 className="text-3xl font-bold text-text-strong mb-4">
          Redirecting to DYKA Program...
        </h1>
        <p className="text-lg text-text-weak mb-6">
          We've consolidated all our STEM programs into one place for a better experience.
        </p>

        {/* Loading Bar */}
        <div className="w-full h-2 bg-border rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-primary rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />
          </div>
          
        {/* Manual Link */}
        <p className="text-sm text-text-weak mt-6">
          Not redirected?{' '}
          <a 
            href="/solutions/students/stem-programs#dyka"
            className="text-primary hover:underline font-semibold"
          >
            Click here
          </a>
        </p>
      </motion.div>
        </div>
  );
}
