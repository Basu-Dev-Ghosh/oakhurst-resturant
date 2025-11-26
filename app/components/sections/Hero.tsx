'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Button from '../ui/Button';
import FloatingParticles from '../effects/FloatingParticles';

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-charcoal">
      {/* Premium Bar Background - Dark Moody Bar */}
      <div className="absolute inset-0 z-0">
        <motion.div className="absolute inset-0" style={{ y }}>
          <div
            className="absolute inset-0 bg-cover bg-center bg-right"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?q=80&w=2070)',
            }}
          />
          {/* Dark overlay for better text visibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-charcoal/80 to-charcoal/60" />

          {/* Atmospheric overlay with subtle radial gradients */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `
                radial-gradient(circle at 20% 80%, rgba(255, 107, 157, 0.08) 0%, transparent 50%),
                radial-gradient(circle at 80% 20%, rgba(199, 125, 255, 0.04) 0%, transparent 50%)
              `,
            }}
          />
        </motion.div>

        {/* Warm accent gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />

        {/* Mountain silhouette overlay using CSS */}
        <div
          className="absolute bottom-0 left-0 right-0 h-48 pointer-events-none opacity-30"
          style={{
            background: 'linear-gradient(to top, rgba(255, 107, 157, 0.15) 0%, transparent 100%)',
            clipPath: 'polygon(0 100%, 15% 85%, 30% 90%, 45% 75%, 60% 85%, 75% 70%, 90% 80%, 100% 65%, 100% 100%)',
          }}
        />

        {/* Atmospheric glow animation */}
        <motion.div
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            background: 'radial-gradient(circle at 30% 40%, rgba(199, 125, 255, 0.12) 0%, transparent 70%)',
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Floating atmospheric particles */}
        <FloatingParticles />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-16">
          {/* Main Content */}
          <div className="max-w-4xl mb-16">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full backdrop-blur-md" style={{
                backgroundColor: 'rgba(255, 107, 157, 0.1)',
                borderWidth: '1px',
                borderStyle: 'solid',
                borderColor: 'rgba(255, 107, 157, 0.4)',
              }}>
                <div className="w-2 h-2 rounded-full animate-pulse" style={{
                  backgroundColor: '#FF6B9D',
                  boxShadow: '0 0 10px rgba(255, 107, 157, 0.5)',
                }} />
                <span className="font-bold text-sm uppercase tracking-widest" style={{ color: '#FF6B9D' }}>Est. 1991</span>
                <span className="text-sm" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>Fine Dining Excellence</span>
              </div>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-8"
            >
              <h1 className="font-heading text-7xl md:text-8xl lg:text-9xl font-black text-white leading-none mb-6">
                Oakhurst Grill
              </h1>
              <p
                className="font-heading text-4xl md:text-5xl lg:text-6xl font-light"
                style={{
                  background: 'linear-gradient(90deg, #FF6B9D 0%, #C77DFF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                & Whiskey 41 Lounge
              </p>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 leading-relaxed mb-10 max-w-3xl"
            >
              Experience premium steaks, fresh seafood, and over 90 curated whiskeys in the heart of Oakhurst, your gateway to Yosemite.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-16"
            >
              <Button
                variant="secondary"
                size="xl"
                href="/menu"
                className="text-lg font-bold px-10 py-5"
              >
                View Menu
              </Button>
              <Button
                variant="outline"
                size="xl"
                href="tel:5596412477"
                className="text-lg font-bold px-10 py-5"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                (559) 641-2477
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-3 gap-8 max-w-2xl"
            >
              {[
                { number: '30+', label: 'Years' },
                { number: '90+', label: 'Whiskeys' },
                { number: '5★', label: 'Rating' },
              ].map((stat, idx) => (
                <div key={idx}>
                  <div
                    className="text-5xl font-heading font-black mb-2"
                    style={{
                      background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {stat.number}
                  </div>
                  <div className="text-sm uppercase tracking-wider font-semibold" style={{ color: 'rgba(255, 255, 255, 0.7)' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Feature Cards - Bottom */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              {
                icon: '🥩',
                title: 'Premium Steaks',
                desc: 'Hand-cut Angus beef',
              },
              {
                icon: '🥃',
                title: '90+ Whiskeys',
                desc: 'Curated collection',
              },
              {
                icon: '🎭',
                title: 'Live Shows',
                desc: 'Comedy & music',
              },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.1 + idx * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group"
              >
                <div
                  className="backdrop-blur-xl border-2 rounded-2xl p-6 transition-all duration-300"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(199, 125, 255, 0.1) 100%)',
                    borderColor: 'rgba(255, 107, 157, 0.2)',
                  }}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <div className="text-5xl">{feature.icon}</div>
                    <h3 className="text-2xl font-heading font-bold" style={{ color: '#FFFFFF' }}>
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-base" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
