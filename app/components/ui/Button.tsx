'use client';

import { ButtonHTMLAttributes, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  children: ReactNode;
  href?: string;
  fullWidth?: boolean;
  loading?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  href,
  fullWidth = false,
  loading = false,
  className = '',
  disabled,
  onClick,
  type,
}: ButtonProps) {
  const baseClasses = 'font-bold rounded-xl inline-flex items-center justify-center gap-2 relative overflow-hidden transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  // Modern pink/purple button styles matching hero
  const variantStyles = {
    primary: {
      className: 'text-white font-black shadow-2xl border-2',
      style: {
        background: 'linear-gradient(135deg, #FF6B9D 0%, #FF3D7F 100%)',
        borderColor: '#FF6B9D',
        boxShadow: '0 10px 40px rgba(255, 107, 157, 0.4)',
      },
    },
    secondary: {
      className: 'text-white font-black shadow-2xl border-2',
      style: {
        background: 'linear-gradient(135deg, #C77DFF 0%, #9D4EDD 100%)',
        borderColor: '#C77DFF',
        boxShadow: '0 10px 40px rgba(199, 125, 255, 0.4)',
      },
    },
    outline: {
      className: 'text-white font-black border-2 backdrop-blur-sm',
      style: {
        background: 'rgba(255, 255, 255, 0.05)',
        borderColor: 'rgba(255, 255, 255, 0.4)',
        boxShadow: '0 4px 20px rgba(255, 255, 255, 0.1)',
      },
    },
    ghost: {
      className: 'text-white font-semibold',
      style: {
        background: 'transparent',
      },
    },
  };

  const sizeClasses = {
    sm: 'px-6 py-3 text-base min-h-[44px]',
    md: 'px-8 py-4 text-lg min-h-[52px]',
    lg: 'px-10 py-5 text-xl min-h-[60px]',
    xl: 'px-12 py-6 text-xl min-h-[68px]',
  };

  const widthClass = fullWidth ? 'w-full' : '';
  const selectedVariant = variantStyles[variant];

  const buttonClasses = `${baseClasses} ${selectedVariant.className} ${sizeClasses[size]} ${widthClass} ${className}`;

  const hoverAnimation = {
    scale: 1.05,
    y: -3,
    boxShadow: variant === 'primary'
      ? '0 2px 8px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(255, 107, 157, 0.3), 0 16px 40px rgba(255, 107, 157, 0.15)'
      : variant === 'secondary'
      ? '0 2px 8px rgba(0, 0, 0, 0.12), 0 8px 24px rgba(199, 125, 255, 0.3), 0 16px 40px rgba(199, 125, 255, 0.15)'
      : '0 2px 6px rgba(0, 0, 0, 0.10), 0 6px 18px rgba(255, 255, 255, 0.15), 0 12px 30px rgba(255, 255, 255, 0.08)',
    transition: { duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }
  };

  const tapAnimation = {
    scale: 0.97,
    y: 0,
    transition: { duration: 0.1 }
  };

  const LoadingSpinner = () => (
    <motion.div
      className="w-5 h-5 border-3 border-current border-t-transparent rounded-full"
      animate={{ rotate: 360 }}
      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
    />
  );

  const ButtonContent = () => (
    <>
      {/* Pink shimmer effect on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: variant === 'outline'
            ? 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
        }}
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />

      {/* Button content */}
      <span className="relative z-10 flex items-center gap-3">
        {loading && <LoadingSpinner />}
        {children}
      </span>
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={buttonClasses}
        style={selectedVariant.style}
        whileHover={!disabled && !loading ? hoverAnimation : undefined}
        whileTap={!disabled && !loading ? tapAnimation : undefined}
        aria-disabled={disabled || loading}
      >
        <ButtonContent />
      </motion.a>
    );
  }

  return (
    <motion.button
      className={buttonClasses}
      style={selectedVariant.style}
      whileHover={!disabled && !loading ? hoverAnimation : undefined}
      whileTap={!disabled && !loading ? tapAnimation : undefined}
      disabled={disabled || loading}
      onClick={onClick}
      type={type}
    >
      <ButtonContent />
    </motion.button>
  );
}
