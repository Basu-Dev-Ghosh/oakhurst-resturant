'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navigation from '@/app/components/layout/Navigation';
import Footer from '@/app/components/layout/Footer';
import Container from '@/app/components/ui/Container';
import Section from '@/app/components/ui/Section';
import Card from '@/app/components/ui/Card';
import FloatingParticles from '@/app/components/effects/FloatingParticles';
import { menuData, categories } from '@/app/data/menuData';

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  const filteredMenu = menuData.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Navigation />
      <main className="pt-24" ref={heroRef}>
        {/* Hero Banner */}
        <Section background="dark" padding="md" className="relative overflow-hidden">
          {/* Atmospheric background orbs */}
          <motion.div
            className="absolute top-10 right-1/3 w-[650px] h-[650px] rounded-full blur-3xl opacity-15"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.6) 0%, rgba(255, 107, 157, 0.3) 40%, transparent 70%)',
              y: y1,
            }}
          />
          <motion.div
            className="absolute bottom-10 left-1/3 w-[650px] h-[650px] rounded-full blur-3xl opacity-15"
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
                radial-gradient(circle at 35% 30%, rgba(255, 107, 157, 0.08) 0%, transparent 50%),
                radial-gradient(circle at 65% 70%, rgba(199, 125, 255, 0.08) 0%, transparent 50%)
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
                <span className="font-black text-xl tracking-wider uppercase">Our Menu</span>
              </motion.span>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
                Culinary{' '}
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
                From hand-cut steaks to fresh seafood, every dish is prepared with passion and the finest ingredients
              </p>
            </motion.div>
          </Container>
        </Section>

        {/* Menu Section */}
        <Section background="gradient" padding="lg" className="relative overflow-hidden">
          {/* Atmospheric elements */}
          <motion.div
            className="absolute top-1/4 left-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(255, 107, 157, 0.5) 0%, transparent 70%)',
            }}
          />
          <motion.div
            className="absolute bottom-1/4 right-1/3 w-[500px] h-[500px] rounded-full blur-3xl opacity-10"
            style={{
              background: 'radial-gradient(circle, rgba(199, 125, 255, 0.5) 0%, transparent 70%)',
            }}
          />
          <Container>
            {/* Search Bar */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative max-w-md mx-auto">
                <input
                  type="text"
                  placeholder="Search menu items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-6 py-4 pl-12 rounded-full border-2 outline-none transition-colors text-white backdrop-blur-xl"
                  style={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderColor: 'rgba(255, 107, 157, 0.3)',
                  }}
                  onFocus={(e) => e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.6)'}
                  onBlur={(e) => e.currentTarget.style.borderColor = 'rgba(255, 107, 157, 0.3)'}
                />
                <svg
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Category Filter */}
            <motion.div
              className="flex flex-wrap justify-center gap-3 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {categories.map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className="px-6 py-3 rounded-full font-bold transition-all duration-300 text-white"
                  style={{
                    background: activeCategory === category
                      ? 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)'
                      : 'rgba(255, 255, 255, 0.05)',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    borderColor: activeCategory === category
                      ? 'transparent'
                      : 'rgba(255, 107, 157, 0.3)',
                  }}
                  whileHover={{
                    scale: 1.05,
                    borderColor: activeCategory === category ? 'transparent' : 'rgba(255, 107, 157, 0.6)',
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </motion.div>

            {/* Menu Items Grid */}
            <motion.div
              className="grid md:grid-cols-2 gap-6"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.05 },
                },
              }}
            >
              {filteredMenu.map((item, idx) => (
                <motion.div
                  key={`${item.name}-${idx}`}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <Card hover className="h-full">
                    <div className="p-6">
                      {/* Item Header */}
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="font-heading text-xl font-bold text-[var(--dark)] mb-2">
                            {item.name}
                          </h3>
                          {/* Badges */}
                          <div className="flex flex-wrap gap-2 mb-2">
                            {item.popular && (
                              <span className="bg-[var(--secondary)] text-[var(--dark)] text-xs px-2 py-1 rounded-full font-medium">
                                ⭐ Popular
                              </span>
                            )}
                            {item.spicy && (
                              <span className="bg-[var(--rust)] text-white text-xs px-2 py-1 rounded-full font-medium">
                                🌶️ Spicy
                              </span>
                            )}
                            {item.vegetarian && (
                              <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                🌱 Vegetarian
                              </span>
                            )}
                            {item.glutenFree && (
                              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded-full font-medium">
                                GF
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="font-heading text-2xl font-bold text-[var(--primary)] ml-4">
                          {item.price}
                        </span>
                      </div>

                      {/* Subcategory */}
                      {item.subcategory && (
                        <p className="text-sm text-[var(--secondary)] font-medium mb-2">
                          {item.subcategory}
                        </p>
                      )}

                      {/* Description */}
                      <p className="text-[var(--dark)]/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>

            {/* No Results */}
            {filteredMenu.length === 0 && (
              <motion.div
                className="text-center py-16"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className="text-xl text-[var(--dark)]/60">
                  No menu items found. Try a different search or category.
                </p>
              </motion.div>
            )}

            {/* Download Menu CTA */}
            <motion.div
              className="text-center mt-16 p-8 bg-white rounded-2xl shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-2xl font-bold text-[var(--dark)] mb-4">
                Want to take our menu with you?
              </h3>
              <p className="text-[var(--dark)]/70 mb-6">
                Download our full menu as a PDF to view anytime
              </p>
              <button className="gradient-primary text-white px-8 py-4 rounded-lg font-semibold btn-hover-lift">
                Download Menu (PDF)
              </button>
            </motion.div>
          </Container>
        </Section>

        {/* Call to Action */}
        <Section background="dark" padding="md">
          <Container>
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Experience Our Cuisine?
              </h2>
              <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                Call us to place a takeout order or stop by for an unforgettable dining experience
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:5596412477"
                  className="gradient-gold text-[var(--dark)] px-8 py-4 rounded-lg font-semibold btn-hover-lift inline-flex items-center justify-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                  Call (559) 641-2477
                </a>
                <a
                  href="/contact"
                  className="bg-white/10 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-colors inline-flex items-center justify-center"
                >
                  Contact Us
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
