'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useRef } from 'react';
import Section from '../ui/Section';
import Button from '../ui/Button';

const menuHighlights = [
  {
    category: 'Signature Steaks',
    image: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=2070',
    items: [
      {
        name: 'Ribeye Steak',
        price: '$43',
        description: 'Grilled 12oz hand-cut Angus beef ribeye with garlic mashed potatoes and creamy marsala',
        badge: 'Popular',
        icon: '🥩',
      },
      {
        name: 'New York Steak',
        price: '$38',
        description: 'Grilled 10oz hand-cut Angus beef with seasonal vegetables',
        badge: '',
        icon: '🔥',
      },
    ],
  },
  {
    category: 'Fresh Seafood',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=2070',
    items: [
      {
        name: 'Blackened Salmon',
        price: '$29',
        description: 'Fresh Alaskan salmon with blackening spices, topped with kiwi salsa',
        badge: "Chef's Special",
        icon: '🐟',
      },
      {
        name: 'Cioppino',
        price: '$45',
        description: 'Clams, mussels, shrimp, white fish, and crab legs in Italian broth',
        badge: 'Signature',
        icon: '🦞',
      },
    ],
  },
  {
    category: 'Gourmet Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2099',
    items: [
      {
        name: 'Double Whiskey Burger',
        price: '$24',
        description: 'Two 8oz patties, double cheddar, bacon, onion rings, whiskey BBQ sauce',
        badge: 'Popular',
        icon: '🍔',
      },
      {
        name: 'BBQ Burger',
        price: '$18',
        description: '8oz Angus beef with cheddar, bacon, onion rings, house BBQ sauce',
        badge: '',
        icon: '🥓',
      },
    ],
  },
  {
    category: 'Artisan Pasta',
    image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=2070',
    items: [
      {
        name: 'Braised Short Rib Pasta',
        price: '$34',
        description: 'Tender short rib with mushrooms, cherry tomatoes, and parmesan',
        badge: "Chef's Special",
        icon: '🍝',
      },
      {
        name: 'Jambalaya',
        price: '$27',
        description: 'Andouille sausage, shrimp, chicken in creamy Cajun sauce',
        badge: 'Spicy',
        icon: '🌶️',
      },
    ],
  },
];

export default function MenuHighlights() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  return (
    <Section id="menu-highlights" background="dark" className="relative overflow-hidden">
      {/* Enhanced atmospheric background gradient orbs with parallax */}
      <motion.div
        className="absolute top-0 left-1/4 w-[700px] h-[700px] rounded-full blur-3xl opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(255, 107, 157, 0.6) 0%, rgba(255, 107, 157, 0.3) 40%, transparent 70%)',
          y: y,
        }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 w-[700px] h-[700px] rounded-full blur-3xl opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(199, 125, 255, 0.6) 0%, rgba(199, 125, 255, 0.3) 40%, transparent 70%)',
          y: useTransform(scrollYProgress, [0, 1], [-50, 50]),
        }}
      />

      {/* Atmospheric ambient lighting with scroll */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 30% 20%, rgba(255, 107, 157, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 70% 80%, rgba(199, 125, 255, 0.05) 0%, transparent 50%)
          `,
          opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
        }}
      />

      {/* Subtle floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2 + 1}px`,
              height: `${Math.random() * 2 + 1}px`,
              background: i % 2 === 0
                ? `radial-gradient(circle, rgba(255, 107, 157, ${Math.random() * 0.2 + 0.05}) 0%, transparent 70%)`
                : `radial-gradient(circle, rgba(199, 125, 255, ${Math.random() * 0.2 + 0.05}) 0%, transparent 70%)`,
              filter: 'blur(1px)',
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 60, 0],
              y: [0, (Math.random() - 0.5) * 60, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 18 + Math.random() * 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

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
            <span className="font-black text-xl tracking-wider uppercase">Our Menu</span>
          </motion.span>

          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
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
          </h2>
          <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            From premium steaks to fresh seafood, every dish is crafted with passion and the finest ingredients
          </p>
        </motion.div>

        {/* Menu Categories - Stunning Grid */}
        <motion.div
          ref={ref}
          className="grid md:grid-cols-2 gap-8 mb-16"
        >
          {menuHighlights.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group"
            >
              <motion.div
                className="relative backdrop-blur-2xl rounded-3xl overflow-hidden border-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.05) 0%, rgba(199, 125, 255, 0.05) 100%)',
                  borderColor: 'rgba(255, 107, 157, 0.2)',
                }}
                whileHover={{
                  borderColor: 'rgba(255, 107, 157, 0.5)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 16px 40px rgba(255, 107, 157, 0.3), 0 32px 80px rgba(199, 125, 255, 0.2)',
                  scale: 1.02,
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Category Image with zoom effect */}
                <div className="relative h-80 overflow-hidden">
                  <motion.div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${category.image})` }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  {/* Enhanced atmospheric overlay */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to top, rgba(0, 0, 0, 0.85) 0%, rgba(255, 107, 157, 0.1) 50%, transparent 100%)',
                    }}
                  />

                  {/* Corner atmospheric glow */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle at bottom right, rgba(199, 125, 255, 0.25) 0%, transparent 60%)',
                    }}
                  />

                  {/* Floating category title */}
                  <motion.div
                    className="absolute bottom-6 left-6 right-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: idx * 0.1 + 0.3 }}
                  >
                    <h3 className="font-heading text-4xl font-black text-white">
                      {category.category}
                    </h3>
                  </motion.div>
                </div>

                {/* Menu Items */}
                <div className="p-8">
                  <div className="space-y-6">
                    {category.items.map((item, itemIdx) => (
                      <motion.div
                        key={itemIdx}
                        className="relative group/item cursor-pointer"
                        whileHover={{ x: 8 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex items-start gap-4">
                          {/* Icon */}
                          <motion.div
                            className="text-5xl"
                            whileHover={{ scale: 1.2, rotate: 10 }}
                            transition={{ duration: 0.3 }}
                          >
                            {item.icon}
                          </motion.div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between gap-4 mb-2">
                              <div className="flex items-center gap-3 flex-wrap">
                                <h4 className="font-heading font-bold text-2xl text-white group-hover/item:text-primary transition-colors">
                                  {item.name}
                                </h4>
                                {item.badge && (
                                  <span
                                    className="text-xs px-4 py-1.5 rounded-full font-black uppercase tracking-wider border-2"
                                    style={{
                                      background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
                                      borderColor: 'rgba(255, 107, 157, 0.5)',
                                      color: '#FF6B9D',
                                    }}
                                  >
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <span
                                className="font-heading text-3xl font-black shrink-0"
                                style={{
                                  background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                                  WebkitBackgroundClip: 'text',
                                  WebkitTextFillColor: 'transparent',
                                  backgroundClip: 'text',
                                }}
                              >
                                {item.price}
                              </span>
                            </div>
                            <p className="text-lg text-white/70 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>

                        {/* Animated underline */}
                        <motion.div
                          className="h-px mt-6 rounded-full"
                          style={{
                            background: 'linear-gradient(90deg, rgba(255, 107, 157, 0.3) 0%, rgba(199, 125, 255, 0.3) 100%)',
                          }}
                          initial={{ scaleX: 1 }}
                          whileHover={{ scaleX: 1.05 }}
                          transition={{ duration: 0.3 }}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA with glow effect */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <Button variant="primary" size="xl" href="/menu">
            View Full Menu
          </Button>
        </motion.div>
      </div>
    </Section>
  );
}
