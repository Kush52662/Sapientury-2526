'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

interface StatCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

function AnimatedCounter({ end, duration = 2, suffix = '', prefix = '' }: StatCounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * (end - startValue) + startValue);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isInView, end, duration]);

  return (
    <span ref={ref}>
      {prefix}{count.toLocaleString()}{suffix}
    </span>
  );
}

const stats = [
  {
    id: 1,
    value: 10000,
    suffix: '+',
    label: 'Students Trained',
    icon: '👨‍🎓',
    description: 'Across 45+ universities'
  },
  {
    id: 2,
    value: 95,
    suffix: '%',
    label: 'Success Rate',
    icon: '📈',
    description: 'Placement & career outcomes'
  },
  {
    id: 3,
    value: 8.5,
    suffix: 'L',
    prefix: '₹',
    label: 'Avg Starting Salary',
    icon: '💰',
    description: 'For program graduates'
  },
  {
    id: 4,
    value: 350,
    suffix: '+',
    label: 'Startup Partners',
    icon: '🚀',
    description: 'For internships & placements'
  }
];

export default function StatsCounter() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container-responsive">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-heading text-4xl lg:text-5xl font-bold text-text-strong mb-6">
            Building <span className="text-primary">True Engineers</span>, Not Just Degree-Holders
          </h2>
          <p className="text-xl text-text-weak max-w-content mx-auto">
            Our mission from{' '}
            <a 
              href="https://sapientury.wixsite.com/sukumar123" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline font-semibold"
            >
              day one
            </a>
            {' '}remains unchanged: transforming engineering education through practical, hands-on learning.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1 
              }}
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-white border-2 border-border hover:border-primary rounded-xl p-8 shadow-card hover:shadow-card-hover transition-all duration-300 text-center h-full"
              >
                {/* Icon */}
                <div className="text-5xl mb-4">{stat.icon}</div>

                {/* Number */}
                <div className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                  <AnimatedCounter 
                    end={stat.value} 
                    suffix={stat.suffix}
                    prefix={stat.prefix}
                    duration={2}
                  />
                </div>

                {/* Label */}
                <div className="text-sm lg:text-base font-bold text-text-strong uppercase tracking-wide mb-2">
                  {stat.label}
                </div>

                {/* Description */}
                <div className="text-sm text-text-weak">
                  {stat.description}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Recognition Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-xl p-6 text-center">
            <div className="text-3xl mb-2">🏆</div>
            <div className="font-bold text-text-strong mb-1">IIE Global Award</div>
            <div className="text-sm text-text-weak">Social Impact Winner</div>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-xl p-6 text-center">
            <div className="text-3xl mb-2">🤝</div>
            <div className="font-bold text-text-strong mb-1">Govt Partnership</div>
            <div className="text-sm text-text-weak">KDEM & Karnataka</div>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20 rounded-xl p-6 text-center">
            <div className="text-3xl mb-2">📰</div>
            <div className="font-bold text-text-strong mb-1">Featured In</div>
            <div className="text-sm text-text-weak">The Hindu, TOI & More</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

