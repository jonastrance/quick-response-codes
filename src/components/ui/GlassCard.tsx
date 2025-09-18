import React from 'react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'primary' | 'secondary';
  hover?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  variant = 'default',
  hover = true,
  ...props
}) => {
  return (
    <div
      className={cn(
        'glass-card',
        {
          'glass-card--primary': variant === 'primary',
          'glass-card--secondary': variant === 'secondary',
          'hover:transform hover:scale-[1.02]': hover,
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default GlassCard;