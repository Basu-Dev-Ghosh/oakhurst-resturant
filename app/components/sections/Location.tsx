'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Section from '../ui/Section';
import Button from '../ui/Button';

const hours = [
  { day: 'Monday - Thursday', lunch: 'Closed', dinner: '4:00 PM - 8:00 PM' },
  { day: 'Friday - Saturday', lunch: '11:00 AM - 2:00 PM', dinner: '4:00 PM - 9:00 PM' },
  { day: 'Sunday', lunch: '11:00 AM - 2:00 PM', dinner: '4:00 PM - 8:00 PM' },
];

export default function Location() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <Section id="location" background="gradient" className="relative overflow-hidden">
      {/* Animated background orbs */}
      <motion.div
        className="absolute top-20 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
          y: y1,
        }}
      />
      <motion.div
        className="absolute bottom-20 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
        style={{
          background: 'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, transparent 70%)',
          y: y2,
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12" ref={sectionRef}>
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="inline-block px-8 py-3 rounded-full backdrop-blur-xl border-2 mb-8"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)',
              borderColor: 'rgba(255, 107, 157, 0.3)',
              color: '#FF6B9D',
            }}
          >
            <span className="font-black text-xl tracking-wider uppercase">Visit Us</span>
          </motion.span>

          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            Find Us in{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Oakhurst
            </span>
          </h2>
          <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Located on Highway 41, we&apos;re your perfect stop on the way to Yosemite National Park
          </p>
        </motion.div>

        {/* Single column layout for better space usage */}
        <div className="space-y-8">
          {/* Contact Cards Grid */}
          <motion.div
            className="grid md:grid-cols-3 gap-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Address Card */}
            <motion.a
              href="https://maps.google.com/?q=40530+Highway+41,+Oakhurst,+CA+93644"
              target="_blank"
              rel="noopener noreferrer"
              className="relative backdrop-blur-2xl rounded-3xl p-8 border-2 group"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
                borderColor: 'rgba(255, 107, 157, 0.2)',
              }}
              whileHover={{
                y: -8,
                borderColor: 'rgba(255, 107, 157, 0.5)',
                boxShadow: '0 20px 60px rgba(255, 107, 157, 0.3)',
              }}
            >
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border-2"
                style={{
                  background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                }}
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                }}
              >
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                </svg>
              </motion.div>
              <h3 className="font-heading text-2xl font-black text-white mb-3">Address</h3>
              <p className="text-white/70 text-lg leading-relaxed">
                40530 Highway 41<br />
                Oakhurst, CA 93644
              </p>
            </motion.a>

            {/* Phone Card */}
            <motion.a
              href="tel:5596412477"
              className="relative backdrop-blur-2xl rounded-3xl p-8 border-2 group"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
                borderColor: 'rgba(255, 107, 157, 0.2)',
              }}
              whileHover={{
                y: -8,
                borderColor: 'rgba(255, 107, 157, 0.5)',
                boxShadow: '0 20px 60px rgba(255, 107, 157, 0.3)',
              }}
            >
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border-2"
                style={{
                  background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                }}
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                }}
              >
                <svg
                  className="w-8 h-8 text-white"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </motion.div>
              <h3 className="font-heading text-2xl font-black text-white mb-3">Phone</h3>
              <p className="text-white/70 text-lg">(559) 641-2477</p>
            </motion.a>

            {/* Email Card */}
            <motion.a
              href="mailto:info@oakhurstgrillandwhiskey41.com"
              className="relative backdrop-blur-2xl rounded-3xl p-8 border-2 group"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
                borderColor: 'rgba(255, 107, 157, 0.2)',
              }}
              whileHover={{
                y: -8,
                borderColor: 'rgba(255, 107, 157, 0.5)',
                boxShadow: '0 20px 60px rgba(255, 107, 157, 0.3)',
              }}
            >
              <motion.div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border-2"
                style={{
                  background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                }}
                whileHover={{
                  scale: 1.1,
                  rotate: 5,
                }}
              >
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </motion.div>
              <h3 className="font-heading text-2xl font-black text-white mb-3">Email</h3>
              <p className="text-white/70 text-lg break-all">info@oakhurstgrillandwhiskey41.com</p>
            </motion.a>
          </motion.div>

          {/* Hours & Map Row */}
          <motion.div
            className="grid lg:grid-cols-2 gap-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* Hours Card */}
            <motion.div
              className="relative backdrop-blur-2xl rounded-3xl p-8 border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
                borderColor: 'rgba(255, 107, 157, 0.2)',
              }}
              whileHover={{
                borderColor: 'rgba(255, 107, 157, 0.4)',
              }}
            >
              <h3 className="font-heading text-3xl font-black text-white mb-8">Hours of Operation</h3>
              <div className="space-y-5">
                {hours.map((schedule, idx) => (
                  <motion.div
                    key={idx}
                    className="pb-5 last:pb-0 border-b last:border-0"
                    style={{
                      borderColor: 'rgba(255, 107, 157, 0.15)',
                    }}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                  >
                    <p className="font-bold text-white mb-3 text-xl">{schedule.day}</p>
                    <div className="grid grid-cols-2 gap-3 text-base">
                      <div>
                        <span className="text-white/50 block mb-1">Lunch</span>
                        <span className="text-white/90 font-semibold">{schedule.lunch}</span>
                      </div>
                      <div>
                        <span className="text-white/50 block mb-1">Dinner</span>
                        <span className="text-white/90 font-semibold">{schedule.dinner}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div
                className="mt-6 p-4 rounded-xl border text-sm text-white/60"
                style={{
                  background: 'rgba(255, 107, 157, 0.05)',
                  borderColor: 'rgba(255, 107, 157, 0.15)',
                }}
              >
                <strong className="text-white">Note:</strong> Lounge open during dinner hours with extended evening service
              </div>
            </motion.div>

            {/* Map Card */}
            <motion.div
              className="relative backdrop-blur-2xl rounded-3xl overflow-hidden border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
                borderColor: 'rgba(255, 107, 157, 0.2)',
              }}
              whileHover={{
                borderColor: 'rgba(255, 107, 157, 0.5)',
                boxShadow: '0 30px 60px rgba(255, 107, 157, 0.3), 0 0 80px rgba(199, 125, 255, 0.2)',
              }}
            >
              <div className="aspect-[4/3] relative overflow-hidden">
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)',
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
                  <motion.div
                    className="inline-block mb-6"
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <svg
                      className="w-20 h-20 mx-auto"
                      fill="url(#location-gradient)"
                      stroke="none"
                      viewBox="0 0 24 24"
                    >
                      <defs>
                        <linearGradient id="location-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#FF6B9D" />
                          <stop offset="100%" stopColor="#C77DFF" />
                        </linearGradient>
                      </defs>
                      <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </motion.div>
                  <p className="text-white/70 text-lg mb-6 font-semibold">Interactive Map</p>
                  <Button
                    variant="primary"
                    size="lg"
                    href="https://maps.google.com/?q=40530+Highway+41,+Oakhurst,+CA+93644"
                  >
                    Open in Google Maps
                  </Button>
                </div>
                <motion.div
                  className="absolute top-10 left-10 w-32 h-32 rounded-full opacity-20"
                  style={{
                    background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
                  }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.2, 0.3, 0.2],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                />
              </div>
            </motion.div>
          </motion.div>

          {/* CTA Button */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <Button variant="primary" size="xl" href="/contact">
              Send Us a Message
            </Button>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
