'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Section from '../ui/Section';

const testimonials = [
  {
    name: 'Sarah Martinez',
    location: 'San Francisco, CA',
    rating: 5,
    text: 'Absolutely phenomenal! The ribeye was cooked to perfection and the whiskey selection is impressive. The staff made our Yosemite trip even more memorable. We\'ll definitely be back!',
    date: '2 weeks ago',
  },
  {
    name: 'James Thompson',
    location: 'Los Angeles, CA',
    rating: 5,
    text: 'Best restaurant in Oakhurst, hands down. The blackened salmon was incredible, and the service was impeccable. The cozy fireplace atmosphere made it perfect for our anniversary dinner.',
    date: '1 month ago',
  },
  {
    name: 'Emily Chen',
    location: 'Portland, OR',
    rating: 5,
    text: 'The Double Whiskey Burger is a must-try! Generous portions, amazing flavors, and the live music made the whole experience unforgettable. Great spot before heading to Yosemite!',
    date: '3 weeks ago',
  },
  {
    name: 'Michael Roberts',
    location: 'Oakhurst, CA',
    rating: 5,
    text: 'As a local, this is my go-to spot for special occasions. Christian and his team always deliver exceptional service. The Cioppino is the best I\'ve had outside of San Francisco!',
    date: '1 week ago',
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-80, 80]);

  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay]);

  const handlePrevious = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <Section id="testimonials" background="dark" className="relative overflow-hidden">
      {/* Enhanced atmospheric background orbs with parallax */}
      <motion.div
        className="absolute top-40 left-1/3 w-[700px] h-[700px] rounded-full blur-3xl opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(199, 125, 255, 0.6) 0%, rgba(199, 125, 255, 0.3) 40%, transparent 70%)',
          y: y1,
        }}
      />
      <motion.div
        className="absolute bottom-40 right-1/3 w-[700px] h-[700px] rounded-full blur-3xl opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(255, 107, 157, 0.6) 0%, rgba(255, 107, 157, 0.3) 40%, transparent 70%)',
          y: y2,
        }}
      />

      {/* Atmospheric ambient lighting overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 40% 30%, rgba(199, 125, 255, 0.06) 0%, transparent 50%),
            radial-gradient(circle at 60% 70%, rgba(255, 107, 157, 0.06) 0%, transparent 50%)
          `,
          opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
        }}
      />

      {/* Subtle floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 2.5 + 1}px`,
              height: `${Math.random() * 2.5 + 1}px`,
              background: i % 2 === 0
                ? `radial-gradient(circle, rgba(199, 125, 255, ${Math.random() * 0.2 + 0.1}) 0%, transparent 70%)`
                : `radial-gradient(circle, rgba(255, 107, 157, ${Math.random() * 0.2 + 0.1}) 0%, transparent 70%)`,
              filter: 'blur(1px)',
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 40, 0],
              y: [0, (Math.random() - 0.5) * 40, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="max-w-5xl mx-auto px-6 lg:px-12" ref={sectionRef}>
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
            <span className="font-black text-xl tracking-wider uppercase">Testimonials</span>
          </motion.span>

          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            What Our{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Guests Say
            </span>
          </h2>
          <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Don&apos;t just take our word for it - hear from our valued guests
          </p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              className="relative backdrop-blur-2xl rounded-3xl p-10 md:p-16 border-2 overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
                borderColor: 'rgba(255, 107, 157, 0.3)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12), 0 16px 40px rgba(255, 107, 157, 0.2), 0 32px 80px rgba(199, 125, 255, 0.15)',
              }}
              initial={{ opacity: 0, x: 100, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -100, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Enhanced atmospheric corner glow */}
              <div
                className="absolute inset-0 opacity-30 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at top left, rgba(255, 107, 157, 0.25) 0%, transparent 50%)',
                }}
              />
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at bottom right, rgba(199, 125, 255, 0.2) 0%, transparent 50%)',
                }}
              />

              {/* Quote Icon with gradient */}
              <motion.div
                className="mb-8"
                initial={{ scale: 0, rotate: -20 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <svg
                  className="w-16 h-16 opacity-40"
                  fill="url(#quote-gradient)"
                  viewBox="0 0 24 24"
                >
                  <defs>
                    <linearGradient id="quote-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF6B9D" />
                      <stop offset="100%" stopColor="#C77DFF" />
                    </linearGradient>
                  </defs>
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </motion.div>

              {/* Star Rating with stagger */}
              <motion.div
                className="flex gap-2 mb-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <motion.svg
                    key={i}
                    className="w-8 h-8"
                    fill="url(#star-gradient)"
                    viewBox="0 0 20 20"
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  >
                    <defs>
                      <linearGradient id="star-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FF6B9D" />
                        <stop offset="100%" stopColor="#C77DFF" />
                      </linearGradient>
                    </defs>
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </motion.svg>
                ))}
              </motion.div>

              {/* Testimonial Text */}
              <motion.p
                className="text-2xl md:text-3xl text-white leading-relaxed mb-10 font-light italic relative z-10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                &ldquo;{testimonials[currentIndex].text}&rdquo;
              </motion.p>

              {/* Author Info */}
              <motion.div
                className="flex items-center justify-between pt-8 border-t-2 relative z-10"
                style={{
                  borderColor: 'rgba(255, 107, 157, 0.2)',
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
              >
                <div>
                  <h4 className="font-heading text-2xl font-black text-white">
                    {testimonials[currentIndex].name}
                  </h4>
                  <p className="text-white/70 text-lg mt-1">
                    {testimonials[currentIndex].location}
                  </p>
                </div>
                <div
                  className="text-right text-lg font-semibold"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {testimonials[currentIndex].date}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <motion.button
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 rounded-2xl p-4 border-2"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
              borderColor: 'rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(20px)',
            }}
            whileHover={{
              x: -5,
              scale: 1.05,
              borderColor: 'rgba(255, 107, 157, 0.6)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1), 0 10px 40px rgba(255, 107, 157, 0.5), 0 20px 60px rgba(199, 125, 255, 0.3)',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevious}
            aria-label="Previous testimonial"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </motion.button>

          <motion.button
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 rounded-2xl p-4 border-2"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
              borderColor: 'rgba(255, 255, 255, 0.3)',
              backdropFilter: 'blur(20px)',
            }}
            whileHover={{
              x: 5,
              scale: 1.05,
              borderColor: 'rgba(255, 107, 157, 0.6)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1), 0 10px 40px rgba(255, 107, 157, 0.5), 0 20px 60px rgba(199, 125, 255, 0.3)',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={handleNext}
            aria-label="Next testimonial"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </motion.button>
        </div>

        {/* Dots Indicator */}
        <motion.div
          className="flex justify-center gap-3 mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {testimonials.map((_, idx) => (
            <motion.button
              key={idx}
              className="rounded-full transition-all duration-300"
              style={{
                width: idx === currentIndex ? '40px' : '12px',
                height: '12px',
                background: idx === currentIndex
                  ? 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)'
                  : 'rgba(255, 255, 255, 0.2)',
              }}
              whileHover={{
                background: idx === currentIndex
                  ? 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)'
                  : 'rgba(255, 255, 255, 0.4)',
                scale: 1.2,
              }}
              onClick={() => {
                setAutoPlay(false);
                setCurrentIndex(idx);
              }}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </motion.div>

        {/* Auto-play indicator */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          <motion.button
            className="text-sm font-semibold px-6 py-3 rounded-full border-2 backdrop-blur-xl"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(199, 125, 255, 0.1) 100%)',
              borderColor: 'rgba(255, 107, 157, 0.3)',
              color: '#FFFFFF',
            }}
            whileHover={{
              scale: 1.05,
              borderColor: 'rgba(255, 107, 157, 0.6)',
              boxShadow: '0 2px 6px rgba(0, 0, 0, 0.08), 0 8px 20px rgba(255, 107, 157, 0.3), 0 16px 40px rgba(199, 125, 255, 0.2)',
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setAutoPlay(!autoPlay)}
          >
            {autoPlay ? '⏸ Pause Auto-play' : '▶ Start Auto-play'}
          </motion.button>
        </motion.div>
      </div>
    </Section>
  );
}
