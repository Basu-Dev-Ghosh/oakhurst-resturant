'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';
import Section from '../ui/Section';
import Button from '../ui/Button';

export default function About() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <Section id="about" background="gradient" className="relative overflow-hidden">
      {/* Enhanced atmospheric background elements with parallax */}
      <motion.div
        className="absolute top-20 right-10 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, rgba(255, 107, 157, 0.2) 40%, transparent 70%)',
          y: y,
        }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
        style={{
          background: 'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, rgba(199, 125, 255, 0.2) 40%, transparent 70%)',
          y: useTransform(scrollYProgress, [0, 1], [-50, 50]),
        }}
      />

      {/* Atmospheric ambient lighting overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 25% 30%, rgba(255, 107, 157, 0.06) 0%, transparent 50%),
            radial-gradient(circle at 75% 70%, rgba(199, 125, 255, 0.06) 0%, transparent 50%)
          `,
          opacity,
        }}
      />

      {/* Subtle floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              background: i % 2 === 0
                ? `radial-gradient(circle, rgba(255, 107, 157, ${Math.random() * 0.15 + 0.05}) 0%, transparent 70%)`
                : `radial-gradient(circle, rgba(199, 125, 255, ${Math.random() * 0.15 + 0.05}) 0%, transparent 70%)`,
              filter: 'blur(1px)',
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 50, 0],
              y: [0, (Math.random() - 0.5) * 50, 0],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12" ref={sectionRef}>
        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.span
              className="inline-block px-6 py-2 rounded-full backdrop-blur-xl border-2 mb-6"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(199, 125, 255, 0.1) 100%)',
                borderColor: 'rgba(255, 107, 157, 0.3)',
                color: '#FF6B9D',
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="font-bold text-lg tracking-wider uppercase">Our Story</span>
            </motion.span>

            <motion.h2
              className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-8 leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              A Legacy of{' '}
              <span
                className="inline-block"
                style={{
                  background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Excellence
              </span>
              <br />Since 1991
            </motion.h2>

            <motion.div
              className="space-y-6 text-xl text-white/80 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <p>
                Welcome to Oakhurst Grill and Whiskey 41 Lounge, where tradition meets
                innovation in the heart of California's Gold Country. Since 1991, we've
                been serving exceptional cuisine to travelers, families, and whiskey
                enthusiasts from around the world.
              </p>

              <p>
                Our transformation in 2018 brought new life to this beloved establishment.
                Under the leadership of General Manager Christian Guizar and Head Chef
                Justin Garcia, we've crafted a dining experience that honors our roots
                while embracing modern culinary excellence.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-6 mt-10"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <Button variant="primary" size="xl" href="/about">
                Our Full Story
              </Button>
              <Button variant="outline" size="xl" href="/menu">
                View Menu
              </Button>
            </motion.div>
          </motion.div>

          {/* Visual Content - Modern Grid */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Main Image with enhanced atmospheric shadows */}
            <motion.div
              className="relative rounded-3xl overflow-hidden group cursor-pointer border-2"
              style={{
                borderColor: 'rgba(255, 107, 157, 0.2)',
              }}
              whileHover={{
                scale: 1.02,
                borderColor: 'rgba(255, 107, 157, 0.4)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 20px 60px rgba(255, 107, 157, 0.3), 0 30px 80px rgba(199, 125, 255, 0.2)',
              }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="h-96 bg-cover bg-center transform group-hover:scale-110 transition-transform duration-700"
                style={{
                  backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070)',
                }}
              />
              {/* Atmospheric overlay on hover */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: 'linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, rgba(255, 107, 157, 0.15) 50%, transparent 100%)',
                }}
              />

              {/* Corner glow effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at top right, rgba(255, 107, 157, 0.3) 0%, transparent 50%)',
                }}
              />

              {/* Floating badge */}
              <motion.div
                className="absolute top-6 right-6 backdrop-blur-xl rounded-2xl px-6 py-3 border-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <p className="text-white font-black text-2xl">30+ Years</p>
              </motion.div>
            </motion.div>

            {/* Stats Grid - Modern Cards */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { number: '90+', label: 'Whiskeys', icon: '🥃', delay: 0.5 },
                { number: '50+', label: 'Dishes', icon: '🍽️', delay: 0.6 },
                { number: '5★', label: 'Rated', icon: '⭐', delay: 0.7 },
              ].map((stat, idx) => (
                <motion.div
                  key={idx}
                  className="relative backdrop-blur-2xl rounded-2xl p-6 text-center border-2 group cursor-pointer overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
                    borderColor: 'rgba(255, 107, 157, 0.2)',
                  }}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: stat.delay }}
                  whileHover={{
                    y: -10,
                    scale: 1.05,
                    borderColor: 'rgba(255, 107, 157, 0.5)',
                    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1), 0 8px 20px rgba(255, 107, 157, 0.3), 0 16px 40px rgba(199, 125, 255, 0.2)',
                  }}
                >
                  {/* Glow effect on hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(255, 107, 157, 0.2) 0%, transparent 70%)',
                    }}
                  />

                  <div className="relative z-10">
                    <div className="text-4xl mb-2">{stat.icon}</div>
                    <div
                      className="font-heading text-4xl font-black mb-2"
                      style={{
                        background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {stat.number}
                    </div>
                    <div className="text-sm text-white/80 font-semibold uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}
