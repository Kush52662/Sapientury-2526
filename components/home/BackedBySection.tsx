'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface Partner {
  name: string;
  logo: string;
  scale?: number;
}

const partners: Partner[] = [
  { name: 'Startup India', logo: '/Assets/backed by/1.png', scale: 1.5 },
  { name: 'Excelsoft', logo: '/Assets/backed by/excelsoft.png' },
  { name: 'Bengaluru Tech Summit', logo: '/Assets/backed by/3.png' },
  { name: 'NSR CSL', logo: '/Assets/backed by/2.png' },
  { name: 'Microsoft for Startups', logo: '/Assets/backed by/microsoft for startups.png' },
  { name: 'TiE Mysuru', logo: '/Assets/backed by/tie mysuru.png' },
  { name: 'K-tech', logo: '/Assets/backed by/ktech.png' },
  { name: 'Elevate', logo: '/Assets/backed by/elevate_logo.png' },
  { name: 'Cisco thingQbator', logo: '/Assets/backed by/4.png' },
  { name: 'Karnataka Digital Economy Mission', logo: '/Assets/backed by/6.png' },
];

export default function BackedBySection() {
  return (
    <section className="py-16 lg:py-24 bg-background-subtle overflow-hidden">
      <div className="container-responsive">
        {/* Centered Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-2xl font-bold text-text-strong mb-2">
            We are <span className="text-primary">backed by</span>
          </h2>
          <p className="text-base text-text-weak">
            Trusted by India&apos;s leading innovation ecosystems
          </p>
        </motion.div>

        {/* Infinite Scrolling Logo Carousel */}
        <div className="relative">
          <div className="flex overflow-hidden">
            {/* First set of logos */}
            <div className="flex animate-scroll-left">
              {partners.map((partner, index) => (
                <div
                  key={`first-${partner.name}-${index}`}
                  className="flex-shrink-0 mx-4"
                >
                  <div className="bg-white border-2 border-border rounded-xl p-6 w-[200px] h-32 flex items-center justify-center hover:border-primary hover:shadow-lg transition-all duration-300 group">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={140}
                        height={80}
                        className="object-contain max-w-full max-h-full group-hover:scale-110 transition-transform duration-300"
                        style={{ 
                          filter: 'none',
                          transform: partner.scale ? `scale(${partner.scale})` : 'none'
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {/* Duplicate set for seamless loop */}
            <div className="flex animate-scroll-left" aria-hidden="true">
              {partners.map((partner, index) => (
                <div
                  key={`second-${partner.name}-${index}`}
                  className="flex-shrink-0 mx-4"
                >
                  <div className="bg-white border-2 border-border rounded-xl p-6 w-[200px] h-32 flex items-center justify-center hover:border-primary hover:shadow-lg transition-all duration-300 group">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <Image
                        src={partner.logo}
                        alt={partner.name}
                        width={140}
                        height={80}
                        className="object-contain max-w-full max-h-full group-hover:scale-110 transition-transform duration-300"
                        style={{ 
                          filter: 'none',
                          transform: partner.scale ? `scale(${partner.scale})` : 'none'
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

