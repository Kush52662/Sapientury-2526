'use client';

import { motion } from 'framer-motion';

export default function AstronautProblem() {
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="bg-gradient-to-br from-primary via-primary/95 to-primary-dark rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden shadow-2xl">
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-pattern)" />
            </svg>
          </div>

          <div className="relative z-10">
            {/* Header with Animated Rocket */}
            <div className="flex items-start space-x-4 mb-8">
              <motion.div
                animate={{ 
                  y: [0, -20, 0],
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="text-6xl"
              >
                🚀
              </motion.div>
              <div>
                <h3 className="font-heading text-3xl lg:text-4xl font-bold mb-3">
                  The Astronaut Problem
                </h3>
                <div className="w-20 h-1 bg-white/50 rounded-full" />
              </div>
            </div>

            {/* Main Content */}
            <div className="space-y-6">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="text-xl lg:text-2xl text-white/95 leading-relaxed"
              >
                Imagine training astronauts with <span className="font-bold text-white">only textbooks</span> — 
                no simulators, no practice, just theory. Then expecting them to land on the moon.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="bg-white/10 backdrop-blur-sm rounded-xl border-2 border-white/20 p-6 lg:p-8"
              >
                <p className="text-white font-bold text-lg lg:text-xl mb-4">
                  That is exactly what we do to engineering students.
                </p>
                <p className="text-white/90 leading-relaxed">
                  We teach them circuits on blackboards, sensors in PowerPoints, 
                  and programming through memorization — then expect them to build the future.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="border-l-4 border-white/50 pl-6 lg:pl-8 py-2"
              >
                <p className="text-white font-bold text-xl lg:text-2xl mb-3">
                  It's time to give them the launchpad they deserve.
                </p>
                <p className="text-white/90 text-lg">
                  Real hardware. Real projects. Real skills.
                </p>
              </motion.div>

              {/* Famous Quote */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
                className="mt-8 pt-8 border-t border-white/20"
              >
                <p className="text-white/70 italic text-lg mb-2">
                  "Landing on the moon is not that easy. Landing a good internship isn't easy either!"
                </p>
                <p className="text-white/50 text-sm">
                  — Every engineering student ever
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
