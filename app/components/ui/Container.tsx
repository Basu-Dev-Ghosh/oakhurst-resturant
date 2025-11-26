import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: 'default' | 'narrow' | 'wide';
}

export default function Container({
  children,
  className = '',
  size = 'default'
}: ContainerProps) {
  const sizeClasses = {
    default: 'max-w-7xl',
    narrow: 'max-w-4xl',
    wide: 'max-w-[1400px]',
  };

  return (
    <div className={`container-custom ${sizeClasses[size]} ${className}`}>
      {children}
    </div>
  );
}
