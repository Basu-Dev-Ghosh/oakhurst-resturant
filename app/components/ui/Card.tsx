'use client';

import { ReactNode } from 'react';
import { motion, Variants } from 'framer-motion';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  elevated?: boolean;
  glass?: boolean;
  gradient?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  delay?: number;
}

export default function Card({
  children,
  className = '',
  hover = false,
  elevated = false,
  glass = false,
  gradient = false,
  padding = 'lg',
  delay = 0,
}: CardProps) {
  // Modern dark card styles matching hero aesthetic
  const baseClasses = `
    rounded-3xl
    overflow-hidden
    transition-all duration-300
    ${glass
      ? 'backdrop-blur-xl border-2'
      : gradient
      ? 'bg-gradient-to-br'
      : 'backdrop-blur-xl border-2'
    }
  `;

  // Modern pink/purple shadow system
  const shadowClasses = elevated
    ? 'shadow-2xl shadow-primary/20'
    : 'shadow-xl shadow-primary/10';

  // Padding variants
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10 md:p-12',
  };

  // Dynamic background and border with inline styles
  const cardStyle = {
    background: glass
      ? 'linear-gradient(135deg, rgba(255, 107, 157, 0.1) 0%, rgba(199, 125, 255, 0.1) 100%)'
      : gradient
      ? 'linear-gradient(135deg, rgba(255, 107, 157, 0.15) 0%, rgba(199, 125, 255, 0.15) 100%)'
      : 'linear-gradient(135deg, rgba(255, 107, 157, 0.08) 0%, rgba(199, 125, 255, 0.08) 100%)',
    borderColor: 'rgba(255, 107, 157, 0.2)',
  };

  // Atmospheric hover animation with multi-layered shadows
  const hoverVariants: Variants = {
    initial: {
      y: 0,
      scale: 1,
      boxShadow: elevated
        ? '0 1px 3px rgba(0, 0, 0, 0.08), 0 4px 12px rgba(255, 107, 157, 0.06), 0 16px 32px rgba(199, 125, 255, 0.04)'
        : '0 1px 2px rgba(0, 0, 0, 0.06), 0 2px 8px rgba(255, 107, 157, 0.04), 0 8px 16px rgba(199, 125, 255, 0.02)',
    },
    hover: {
      y: -8,
      scale: 1.02,
      boxShadow: elevated
        ? '0 4px 8px rgba(0, 0, 0, 0.12), 0 12px 24px rgba(255, 107, 157, 0.12), 0 24px 48px rgba(199, 125, 255, 0.08)'
        : '0 2px 4px rgba(0, 0, 0, 0.08), 0 8px 16px rgba(255, 107, 157, 0.10), 0 16px 32px rgba(199, 125, 255, 0.06)',
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
    tap: {
      y: -4,
      scale: 0.98,
      transition: {
        duration: 0.1,
      },
    },
  };

  // Entrance animation
  const entranceVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 40,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <motion.div
      className={`
        ${baseClasses}
        ${shadowClasses}
        ${paddingClasses[padding]}
        ${hover ? 'cursor-pointer' : ''}
        ${className}
      `}
      style={cardStyle}
      variants={entranceVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      {...(hover && {
        whileHover: 'hover',
        whileTap: 'tap',
        variants: hoverVariants,
      })}
    >
      {/* Pink shimmer effect on hover */}
      {hover && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'linear-gradient(90deg, transparent, rgba(255, 107, 157, 0.2), transparent)',
          }}
          initial={{ x: '-100%', opacity: 0 }}
          whileHover={{ x: '100%', opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        />
      )}

      {/* Card content */}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
