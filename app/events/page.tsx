'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Navigation from '@/app/components/layout/Navigation';
import Footer from '@/app/components/layout/Footer';
import Container from '@/app/components/ui/Container';
import Section from '@/app/components/ui/Section';
import Card from '@/app/components/ui/Card';
import FloatingParticles from '@/app/components/effects/FloatingParticles';

const upcomingEvents = [
  {
    title: 'Live Comedy Night',
    date: 'Every Friday',
    time: '8:00 PM',
    description: 'National touring comedians bring laughter and entertainment to our lounge. Reserve your table early!',
    category: 'Comedy',
    image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=2070',
  },
  {
    title: 'Live Music Weekend',
    date: 'Every Saturday',
    time: '7:00 PM - 10:00 PM',
    description: 'Enjoy talented local musicians like Sugar Pine and Dave Klatt while you dine and unwind.',
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1511735111819-9a3f7709049c?q=80&w=2069',
  },
  {
    title: 'Whiskey Tasting Event',
    date: 'First Thursday Monthly',
    time: '6:00 PM',
    description: 'Explore our curated selection of 90+ whiskeys with guided tastings and expert insights.',
    category: 'Tasting',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=2071',
  },
  {
    title: 'California Restaurant Month',
    date: 'Every January',
    time: 'All Day',
    description: 'Special prix-fixe menus and exclusive offerings celebrating California cuisine.',
    category: 'Special',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070',
  },
];

const pastEvents = [
  {
    title: 'Lovers Masquerade Ball',
    date: 'February 2024',
    description: 'Annual charity event benefiting the Oakhurst Boys and Girls Club. Over $10,000 raised!',
    category: 'Charity',
  },
  {
    title: 'Wildland Firefighters Auction',
    date: '2023',
    description: 'Community fundraiser supporting our local heroes with food, entertainment, and silent auction.',
    category: 'Charity',
  },
  {
    title: 'St. Patrick\'s Day Celebration',
    date: 'March 2018',
    description: 'Record-breaking event serving 300+ guests with special Irish-inspired menu.',
    category: 'Holiday',
  },
];

export default function EventsPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-60, 60]);

  return (
    <>
      <Navigation />
      <main className="pt-24" ref={heroRef}>
        {/* Hero */}
        <Section background="dark" padding="md" className="relative overflow-hidden">
          {/* Atmospheric background orbs */}
          <motion.div
            className="absolute top-20 left-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.6) 0%, rgba(199, 125, 255, 0.3) 40%, transparent 70%)',
              y: y1,
            }}
          />
          <motion.div
            className="absolute bottom-20 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.6) 0%, rgba(255, 107, 157, 0.3) 40%, transparent 70%)',
              y: y2,
            }}
          />

          {/* Atmospheric ambient lighting */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                radial-gradient(circle at 25% 35%, rgba(199, 125, 255, 0.07) 0%, transparent 50%),
                radial-gradient(circle at 75% 65%, rgba(255, 107, 157, 0.07) 0%, transparent 50%)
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
                <span className="font-black text-xl tracking-wider uppercase">Entertainment</span>
              </motion.span>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
                Events &{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Live Shows
                </span>
              </h1>
              <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
                From comedy nights to live music, charity events to whiskey tastings - there&apos;s always something happening at Oakhurst Grill
              </p>
            </motion.div>
          </Container>
        </Section>

        {/* Upcoming Events */}
        <Section background="gradient" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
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
                <span className="font-black text-xl tracking-wider uppercase">What's Coming</span>
              </motion.span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
                Upcoming{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Events
                </span>
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                Mark your calendar for these exciting happenings
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {upcomingEvents.map((event, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Card hover elevated className="h-full">
                    {/* Event Image */}
                    <div className="relative h-64 overflow-hidden">
                      <motion.div
                        className="w-full h-full bg-cover bg-center"
                        style={{ backgroundImage: `url(${event.image})` }}
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      />
                      <div className="absolute inset-0" style={{
                        background: 'linear-gradient(to top, rgba(0, 0, 0, 0.7) 0%, transparent 100%)'
                      }} />
                    </div>

                    {/* Event Details */}
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-xs px-3 py-1 rounded-full font-bold"
                          style={{
                            background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                            color: '#FFFFFF',
                          }}
                        >
                          {event.category}
                        </span>
                      </div>

                      <h3 className="font-heading text-2xl font-bold text-white mb-3">
                        {event.title}
                      </h3>

                      <div className="flex items-center gap-4 mb-4 text-white/70">
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                          </svg>
                          <span className="font-medium">{event.date}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                          </svg>
                          <span className="font-medium">{event.time}</span>
                        </div>
                      </div>

                      <p className="text-white/70 leading-relaxed text-lg">
                        {event.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Event Categories */}
        <Section background="dark" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute bottom-1/4 left-1/3 w-[450px] h-[450px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
            }}
          />

          <Container>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: '🎭',
                  title: 'Live Comedy',
                  description: 'National touring comedians every Friday night. Intimate setting with great food and drinks.',
                },
                {
                  icon: '🎸',
                  title: 'Live Music',
                  description: 'Local talents and special guests perform every Saturday. Perfect ambiance for dinner.',
                },
                {
                  icon: '❤️',
                  title: 'Community Events',
                  description: 'Charity fundraisers, holiday celebrations, and special occasions supporting local causes.',
                },
              ].map((category, idx) => (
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
                        className="text-7xl mb-4"
                        whileHover={{ scale: 1.2, rotate: 10 }}
                        transition={{ duration: 0.3 }}
                      >
                        {category.icon}
                      </motion.div>
                      <h3 className="font-heading text-2xl font-bold text-white mb-4">
                        {category.title}
                      </h3>
                      <p className="text-white/70 leading-relaxed text-lg">
                        {category.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Container>
        </Section>

        {/* Past Events */}
        <Section background="gradient" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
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
                <span className="font-black text-xl tracking-wider uppercase">Past Events</span>
              </motion.span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white mb-4">
                Community{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Impact
                </span>
              </h2>
              <p className="text-xl text-white/70 max-w-3xl mx-auto">
                Proud to support our local community through memorable events
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {pastEvents.map((event, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                >
                  <Card hover elevated className="h-full">
                    <div className="p-6">
                      <span className="text-xs px-3 py-1 rounded-full font-bold"
                        style={{
                          background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.3) 0%, rgba(199, 125, 255, 0.3) 100%)',
                          color: '#FF6B9D',
                        }}
                      >
                        {event.category}
                      </span>
                      <h3 className="font-heading text-xl font-bold text-white mt-4 mb-2">
                        {event.title}
                      </h3>
                      <p
                        className="font-medium mb-3"
                        style={{
                          background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          backgroundClip: 'text',
                        }}
                      >
                        {event.date}
                      </p>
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

        {/* Private Events CTA */}
        <Section background="dark" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/2 left-1/4 w-[550px] h-[550px] rounded-full blur-3xl opacity-12"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
            }}
          />
          <Container>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative z-10"
              >
                <motion.span
                  className="inline-block px-6 py-2 rounded-full backdrop-blur-xl border-2 mb-6"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)',
                    borderColor: 'rgba(255, 107, 157, 0.3)',
                    color: '#FF6B9D',
                  }}
                >
                  <span className="font-black text-lg tracking-wider uppercase">Private Events</span>
                </motion.span>
                <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6">
                  Host Your Special{' '}
                  <span
                    style={{
                      background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    Event
                  </span>
                </h2>
                <p className="text-xl text-white/70 mb-8 leading-relaxed">
                  Planning a corporate event, birthday celebration, or family gathering? Our private dining room and experienced team make any occasion unforgettable.
                </p>

                <div className="space-y-4 mb-8">
                  {[
                    'Customized menus for your event',
                    'Private dining room available',
                    'Accommodates groups of 6-50+',
                    'Full bar and whiskey selection',
                    'Professional event coordination',
                  ].map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <svg className="w-6 h-6 text-[var(--secondary)]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-white/90">{feature}</span>
                    </div>
                  ))}
                </div>

                <motion.a
                  href="/contact"
                  className="px-10 py-5 rounded-xl font-bold text-lg inline-block text-white"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                  }}
                  whileHover={{
                    scale: 1.05,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 16px 40px rgba(255, 107, 157, 0.4), 0 32px 80px rgba(199, 125, 255, 0.3)',
                  }}
                  transition={{ duration: 0.3 }}
                >
                  Plan Your Event
                </motion.a>
              </motion.div>

              <motion.div
                className="image-reveal rounded-2xl overflow-hidden shadow-2xl"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div
                  className="h-[500px] bg-cover bg-center"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069)',
                  }}
                />
              </motion.div>
            </div>
          </Container>
        </Section>

        {/* Contact CTA */}
        <Section background="gradient" padding="md" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute bottom-1/2 right-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-15"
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
                Questions About{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Events?
                </span>
              </h2>
              <p className="text-2xl text-white/70 mb-8 max-w-2xl mx-auto leading-relaxed">
                Call us to learn about upcoming events or to book your private celebration
              </p>
              <motion.a
                href="tel:5596412477"
                className="px-10 py-5 rounded-xl font-bold text-lg inline-flex items-center justify-center text-white"
                style={{
                  background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 16px 40px rgba(255, 107, 157, 0.4), 0 32px 80px rgba(199, 125, 255, 0.3)',
                }}
                transition={{ duration: 0.3 }}
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                Call (559) 641-2477
              </motion.a>
            </motion.div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}
