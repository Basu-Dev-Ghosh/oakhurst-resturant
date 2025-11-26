'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Navigation from '@/app/components/layout/Navigation';
import Footer from '@/app/components/layout/Footer';
import Container from '@/app/components/ui/Container';
import Section from '@/app/components/ui/Section';
import Card from '@/app/components/ui/Card';
import FloatingParticles from '@/app/components/effects/FloatingParticles';

const timeline = [
  {
    year: '1982',
    title: 'The Beginning',
    description: 'Originally built by Gilbert and Delores Ghyselinck as a gateway restaurant for Yosemite travelers.',
  },
  {
    year: '1991',
    title: 'Yosemite Gateway Restaurant',
    description: 'Established as a beloved dining destination, serving thousands of visitors annually.',
  },
  {
    year: '2017-2018',
    title: 'The Transformation',
    description: 'Christian Guizar hired as GM with a vision to revitalize. Chef Justin Garcia brought in to completely revamp the menu.',
  },
  {
    year: '2018',
    title: 'Grand Re-Opening',
    description: 'March 24, 2018 - Rebranded as Oakhurst Grill and Whiskey 41 Lounge with a fresh concept and community focus.',
  },
  {
    year: 'Today',
    title: 'A Community Hub',
    description: 'Thriving as a premier dining destination with live entertainment, extensive whiskey collection, and award-winning cuisine.',
  },
];

const staff = [
  {
    name: 'Christian Guizar',
    role: 'General Manager',
    bio: 'Former manager at Bobby Salazar\'s and Crab Cakes, Christian leads with a community-focused vision and passion for hospitality.',
  },
  {
    name: 'Justin Garcia',
    role: 'Head Chef',
    description: 'Collaborated with Christian to create innovative signature dishes that honor tradition while embracing modern culinary techniques.',
  },
  {
    name: 'Dene Seal',
    role: 'Whiskey Bar Manager',
    bio: 'Expert curator of our 90+ whiskey collection, Dene brings knowledge and passion to every pour.',
  },
];

const values = [
  {
    icon: '🍽️',
    title: 'Quality First',
    description: 'Hand-cut steaks, fresh seafood, and house-made sauces - we never compromise on ingredients.',
  },
  {
    icon: '❤️',
    title: 'Warm Hospitality',
    description: 'From families to solo travelers, everyone is welcomed like a regular at our table.',
  },
  {
    icon: '🎭',
    title: 'Community Focus',
    description: 'Supporting local causes, hosting charity events, and bringing people together through food and entertainment.',
  },
  {
    icon: '🥃',
    title: 'Curated Excellence',
    description: 'Our 90+ whiskey collection features local Oakhurst Spirits alongside international premium selections.',
  },
];

export default function AboutPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  return (
    <>
      <Navigation />
      <main className="pt-24" ref={heroRef}>
        {/* Hero */}
        <Section background="dark" padding="md" className="relative overflow-hidden">
          {/* Atmospheric background orbs */}
          <motion.div
            className="absolute top-20 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-12"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.6) 0%, rgba(255, 107, 157, 0.3) 40%, transparent 70%)',
              y: y1,
            }}
          />
          <motion.div
            className="absolute bottom-20 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-12"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.6) 0%, rgba(199, 125, 255, 0.3) 40%, transparent 70%)',
              y: y2,
            }}
          />

          {/* Atmospheric ambient lighting */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                radial-gradient(circle at 30% 40%, rgba(255, 107, 157, 0.06) 0%, transparent 50%),
                radial-gradient(circle at 70% 60%, rgba(199, 125, 255, 0.06) 0%, transparent 50%)
              `,
            }}
          />

          <FloatingParticles />

          <Container>
            <motion.div
              className="text-center relative z-10"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.span
                className="inline-block px-8 py-3 rounded-full backdrop-blur-xl border-2 mb-8"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)',
                  borderColor: 'rgba(255, 107, 157, 0.3)',
                  color: '#FF6B9D',
                }}
              >
                <span className="font-black text-xl tracking-wider uppercase">Our Story</span>
              </motion.span>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
                A Legacy of{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Excellence
                </span>
              </h1>
              <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
                Since 1991, we&apos;ve been serving exceptional cuisine to travelers, families, and whiskey enthusiasts from around the world
              </p>
            </motion.div>
          </Container>
        </Section>

        {/* Philosophy */}
        <Section background="gradient" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/2 left-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, transparent 70%)',
            }}
          />

          <Container size="narrow">
            <motion.div
              className="text-center relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white mb-8">
                Our{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Philosophy
                </span>
              </h2>
              <motion.div
                className="backdrop-blur-2xl rounded-3xl p-10 border-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
                  borderColor: 'rgba(255, 107, 157, 0.2)',
                }}
                whileHover={{
                  borderColor: 'rgba(255, 107, 157, 0.4)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 16px 40px rgba(255, 107, 157, 0.3), 0 32px 80px rgba(199, 125, 255, 0.2)',
                }}
                transition={{ duration: 0.3 }}
              >
                <p className="text-2xl md:text-3xl text-white leading-relaxed italic font-light">
                  &ldquo;We believe some things are essential to a great restaurant experience: a fun and inviting atmosphere, attentive and experienced service, a commitment to quality fresh food, and our appreciation for our guests.&rdquo;
                </p>
              </motion.div>
            </motion.div>
          </Container>
        </Section>

        {/* Timeline */}
        <Section background="dark" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
            }}
          />

          <Container>
            <motion.div
              className="text-center mb-16 relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <motion.span
                className="inline-block px-8 py-3 rounded-full backdrop-blur-xl border-2 mb-8"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)',
                  borderColor: 'rgba(255, 107, 157, 0.3)',
                  color: '#FF6B9D',
                }}
              >
                <span className="font-black text-xl tracking-wider uppercase">Timeline</span>
              </motion.span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
                Our{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Journey
                </span>
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                From humble beginnings to a thriving community hub
              </p>
            </motion.div>

            <div className="max-w-4xl mx-auto">
              {timeline.map((event, idx) => (
                <motion.div
                  key={idx}
                  className="relative pl-8 md:pl-32 pb-12 last:pb-0"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  {/* Timeline line */}
                  {idx !== timeline.length - 1 && (
                    <div className="absolute left-[19px] md:left-[67px] top-12 w-0.5 h-full" style={{
                      background: 'linear-gradient(180deg, rgba(255, 107, 157, 0.4) 0%, rgba(199, 125, 255, 0.4) 100%)'
                    }} />
                  )}

                  {/* Year badge */}
                  <motion.div
                    className="absolute left-0 md:left-12 top-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm md:text-base shadow-lg"
                    style={{
                      background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                      color: '#FFFFFF',
                    }}
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    {idx + 1}
                  </motion.div>

                  {/* Content */}
                  <Card className="ml-6 md:ml-0" hover elevated>
                    <div className="p-6">
                      <div
                        className="text-3xl font-heading font-black mb-2"
                        style={{
                          background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {event.year}
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-white mb-3">
                        {event.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Values */}
        <Section background="gradient" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute bottom-1/4 right-1/3 w-[450px] h-[450px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, transparent 70%)',
            }}
          />

          <Container>
            <motion.div
              className="text-center mb-16 relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <motion.span
                className="inline-block px-8 py-3 rounded-full backdrop-blur-xl border-2 mb-8"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)',
                  borderColor: 'rgba(255, 107, 157, 0.3)',
                  color: '#FF6B9D',
                }}
              >
                <span className="font-black text-xl tracking-wider uppercase">Our Values</span>
              </motion.span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
                What We{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Stand For
                </span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Card hover elevated className="h-full text-center">
                    <div className="p-8">
                      <motion.div
                        className="text-6xl mb-4"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        {value.icon}
                      </motion.div>
                      <h3 className="font-heading text-2xl font-bold text-white mb-4">
                        {value.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed text-lg">
                        {value.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Team */}
        <Section background="dark" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/3 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
            }}
          />

          <Container>
            <motion.div
              className="text-center mb-16 relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <motion.span
                className="inline-block px-8 py-3 rounded-full backdrop-blur-xl border-2 mb-8"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)',
                  borderColor: 'rgba(255, 107, 157, 0.3)',
                  color: '#FF6B9D',
                }}
              >
                <span className="font-black text-xl tracking-wider uppercase">Our Team</span>
              </motion.span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
                Meet Our{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Team
                </span>
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                The passionate people behind your exceptional dining experience
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {staff.map((member, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Card hover elevated className="h-full">
                    {/* Profile Image Placeholder */}
                    <div className="aspect-square flex items-center justify-center relative overflow-hidden"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
                      }}
                    >
                      <div className="text-8xl">👤</div>
                    </div>
                    <div className="p-6">
                      <h3 className="font-heading text-2xl font-bold text-white mb-2">
                        {member.name}
                      </h3>
                      <p
                        className="font-medium mb-4 text-lg"
                        style={{
                          background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {member.role}
                      </p>
                      <p className="text-white/70 leading-relaxed">
                        {member.bio || member.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>

        {/* CTA */}
        <Section background="gradient" padding="md" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/2 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.6) 0%, transparent 70%)',
            }}
          />
          <motion.div
            className="absolute bottom-1/2 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.6) 0%, transparent 70%)',
            }}
          />

          <Container>
            <motion.div
              className="text-center relative z-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                Become Part of Our{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Story
                </span>
              </h2>
              <p className="text-2xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                Join us for an unforgettable dining experience where every guest becomes part of our family
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="/menu"
                  className="px-10 py-5 rounded-xl font-bold text-lg transition-all duration-300 inline-block text-white"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15), 0 16px 40px rgba(255, 107, 157, 0.4), 0 32px 80px rgba(199, 125, 255, 0.3)';
                    e.currentTarget.style.transform = 'translateY(-3px) scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '';
                    e.currentTarget.style.transform = '';
                  }}
                >
                  Explore Our Menu
                </a>
                <a
                  href="/contact"
                  className="px-10 py-5 rounded-xl font-bold text-lg border-2 transition-all duration-300 inline-block text-white"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgba(255, 107, 157, 0.3)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.6)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.3)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    e.currentTarget.style.transform = '';
                  }}
                >
                  Visit Us
                </a>
              </div>
            </motion.div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
