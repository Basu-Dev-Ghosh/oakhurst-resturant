import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  background?: 'white' | 'light' | 'cream' | 'dark' | 'gradient' | 'vibrant';
  padding?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  containerWidth?: 'narrow' | 'normal' | 'wide' | 'full';
}

export default function Section({
  children,
  className = '',
  id,
  background = 'dark',
  padding = 'lg',
  containerWidth = 'normal'
}: SectionProps) {
  // Modern dark background variants matching hero aesthetic
  const bgClasses = {
    white: 'bg-neutral-900 text-white',
    light: 'bg-neutral-800 text-white',
    cream: 'bg-neutral-900 text-white',
    dark: 'bg-charcoal text-white',
    gradient: 'bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white',
    vibrant: 'bg-gradient-to-br from-primary/10 via-charcoal to-secondary/10 text-white',
  };

  // Generous spacing system matching hero
  const paddingClasses = {
    none: '',
    xs: 'py-12 md:py-16',
    sm: 'py-16 md:py-24',
    md: 'py-24 md:py-32',
    lg: 'py-32 md:py-40 lg:py-48',
    xl: 'py-40 md:py-48 lg:py-56',
  };

  // Container width variants
  const containerClasses = {
    narrow: 'max-w-4xl mx-auto px-6 lg:px-12',
    normal: 'max-w-7xl mx-auto px-6 lg:px-12',
    wide: 'max-w-[1600px] mx-auto px-6 lg:px-12',
    full: 'w-full px-6 lg:px-12',
  };

  return (
    <section
      id={id}
      className={`relative overflow-hidden ${bgClasses[background]} ${paddingClasses[padding]} ${className}`}
    >
      <div className={containerClasses[containerWidth]}>
        {children}
      </div>
    </section>
  );
}
