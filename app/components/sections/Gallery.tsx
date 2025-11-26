'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Section from '../ui/Section';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070',
    alt: 'Restaurant interior with cozy fireplace',
    category: 'Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?q=80&w=2085',
    alt: 'Premium steak dinner',
    category: 'Food',
  },
  {
    src: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2074',
    alt: 'Whiskey bar with extensive collection',
    category: 'Bar',
  },
  {
    src: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074',
    alt: 'Fresh seafood platter',
    category: 'Food',
  },
  {
    src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070',
    alt: 'Elegant dining atmosphere',
    category: 'Interior',
  },
  {
    src: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?q=80&w=2070',
    alt: 'Live music performance',
    category: 'Events',
  },
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-100, 100]);

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.05,
  });

  const handlePrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === 0 ? galleryImages.length - 1 : selectedImage - 1);
    }
  };

  const handleNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage === galleryImages.length - 1 ? 0 : selectedImage + 1);
    }
  };

  return (
    <Section id="gallery" background="gradient" className="relative overflow-hidden">
      {/* Enhanced atmospheric background orbs with parallax */}
      <motion.div
        className="absolute top-20 right-1/4 w-[650px] h-[650px] rounded-full blur-3xl opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(255, 107, 157, 0.6) 0%, rgba(255, 107, 157, 0.3) 40%, transparent 70%)',
          y: y1,
        }}
      />
      <motion.div
        className="absolute bottom-20 left-1/4 w-[650px] h-[650px] rounded-full blur-3xl opacity-12"
        style={{
          background: 'radial-gradient(circle, rgba(199, 125, 255, 0.6) 0%, rgba(199, 125, 255, 0.3) 40%, transparent 70%)',
          y: y2,
        }}
      />

      {/* Atmospheric ambient lighting overlay */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 35% 25%, rgba(255, 107, 157, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 65% 75%, rgba(199, 125, 255, 0.05) 0%, transparent 50%)
          `,
          opacity: useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]),
        }}
      />

      {/* Subtle floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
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
              x: [0, (Math.random() - 0.5) * 70, 0],
              y: [0, (Math.random() - 0.5) * 70, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 16 + Math.random() * 12,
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
            <span className="font-black text-xl tracking-wider uppercase">Gallery</span>
          </motion.span>

          <h2 className="font-heading text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            Experience Our{' '}
            <span
              style={{
                background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Ambiance
            </span>
          </h2>
          <p className="text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            Take a visual journey through our restaurant, cuisine, and memorable moments
          </p>
        </motion.div>

        {/* Gallery Grid - Masonry style */}
        <motion.div
          ref={ref}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {galleryImages.map((image, idx) => (
            <motion.div
              key={idx}
              className="relative group cursor-pointer overflow-hidden rounded-3xl"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={() => setSelectedImage(idx)}
            >
              {/* Card wrapper with border */}
              <motion.div
                className="relative aspect-square overflow-hidden rounded-3xl border-2"
                style={{
                  borderColor: 'rgba(255, 107, 157, 0.2)',
                }}
                whileHover={{
                  borderColor: 'rgba(255, 107, 157, 0.6)',
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15), 0 16px 40px rgba(255, 107, 157, 0.4), 0 32px 80px rgba(199, 125, 255, 0.3)',
                  scale: 1.03,
                }}
                transition={{ duration: 0.4 }}
              >
                {/* Image with zoom effect */}
                <motion.div
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${image.src})` }}
                  whileHover={{ scale: 1.15 }}
                  transition={{ duration: 0.7 }}
                />

                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span
                      className="inline-block px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-wider mb-3"
                      style={{
                        background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.3) 0%, rgba(199, 125, 255, 0.3) 100%)',
                        color: '#FF6B9D',
                      }}
                    >
                      {image.category}
                    </span>
                    <p className="text-white text-xl font-semibold leading-tight">{image.alt}</p>
                  </motion.div>
                </div>

                {/* Zoom Icon with glassmorphism */}
                <motion.div
                  className="absolute top-6 right-6 rounded-2xl p-3 border-2 opacity-0 group-hover:opacity-100"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    backdropFilter: 'blur(20px)',
                  }}
                  initial={{ scale: 0.8, rotate: -10 }}
                  whileHover={{ scale: 1.1, rotate: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <svg
                    className="w-6 h-6 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7"
                    />
                  </svg>
                </motion.div>

                {/* Corner glow effect */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                  style={{
                    background: 'radial-gradient(circle at top right, rgba(255, 107, 157, 0.3) 0%, transparent 50%)',
                  }}
                />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Lightbox Modal - Enhanced */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 z-modal flex items-center justify-center p-4"
            style={{
              background: 'radial-gradient(circle, rgba(10, 10, 10, 0.98) 0%, rgba(0, 0, 0, 0.99) 100%)',
              backdropFilter: 'blur(20px)',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            {/* Ambient glow behind image */}
            <motion.div
              className="absolute inset-0 blur-3xl opacity-20"
              style={{
                background: 'radial-gradient(circle at center, rgba(255, 107, 157, 0.6) 0%, rgba(199, 125, 255, 0.4) 50%, transparent 70%)',
              }}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1.2 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
            />

            {/* Close Button */}
            <motion.button
              className="absolute top-8 right-8 z-10 rounded-2xl p-4 border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
                borderColor: 'rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(20px)',
              }}
              whileHover={{
                scale: 1.1,
                borderColor: 'rgba(255, 107, 157, 0.6)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.12), 0 10px 40px rgba(255, 107, 157, 0.5), 0 20px 60px rgba(199, 125, 255, 0.3)',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedImage(null)}
            >
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </motion.button>

            {/* Previous Button */}
            <motion.button
              className="absolute left-8 z-10 rounded-2xl p-4 border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
                borderColor: 'rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(20px)',
              }}
              whileHover={{
                x: -5,
                borderColor: 'rgba(255, 107, 157, 0.6)',
                boxShadow: '0 10px 40px rgba(255, 107, 157, 0.5)',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handlePrevious();
              }}
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </motion.button>

            {/* Image Container */}
            <motion.div
              key={selectedImage}
              className="relative max-w-6xl"
              initial={{ scale: 0.8, opacity: 0, rotateY: 10 }}
              animate={{ scale: 1, opacity: 1, rotateY: 0 }}
              exit={{ scale: 0.8, opacity: 0, rotateY: -10 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image with border glow */}
              <div
                className="rounded-3xl overflow-hidden border-4 relative"
                style={{
                  borderColor: 'rgba(255, 107, 157, 0.5)',
                  boxShadow: '0 8px 20px rgba(0, 0, 0, 0.2), 0 20px 60px rgba(255, 107, 157, 0.4), 0 40px 100px rgba(199, 125, 255, 0.3)',
                }}
              >
                <img
                  src={galleryImages[selectedImage].src}
                  alt={galleryImages[selectedImage].alt}
                  className="max-w-full max-h-[80vh] object-contain"
                />
              </div>

              {/* Image info with glassmorphism */}
              <motion.div
                className="mt-6 text-center rounded-2xl p-6 border-2"
                style={{
                  background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(199, 125, 255, 0.1) 100%)',
                  borderColor: 'rgba(255, 107, 157, 0.3)',
                  backdropFilter: 'blur(20px)',
                }}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-white text-xl font-semibold mb-2">{galleryImages[selectedImage].alt}</p>
                <p
                  className="text-lg font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #FF6B9D 0%, #C77DFF 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {selectedImage + 1} / {galleryImages.length}
                </p>
              </motion.div>
            </motion.div>

            {/* Next Button */}
            <motion.button
              className="absolute right-8 z-10 rounded-2xl p-4 border-2"
              style={{
                background: 'linear-gradient(135deg, rgba(255, 107, 157, 0.2) 0%, rgba(199, 125, 255, 0.2) 100%)',
                borderColor: 'rgba(255, 255, 255, 0.3)',
                backdropFilter: 'blur(20px)',
              }}
              whileHover={{
                x: 5,
                borderColor: 'rgba(255, 107, 157, 0.6)',
                boxShadow: '0 10px 40px rgba(255, 107, 157, 0.5)',
              }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
            >
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
