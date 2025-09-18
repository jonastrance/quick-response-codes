import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'secondary' | 'calc';
  size?: 'sm' | 'md' | 'lg' | 'calc';
  children: React.ReactNode;
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'default',
  size = 'md',
  children,
  className,
  isLoading = false,
  disabled,
  ...props
}) => {
  const baseClasses = [
    'inline-flex items-center justify-center',
    'font-medium transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    'backdrop-filter backdrop-blur-md',
    'border border-glass-border',
  ];

  const variants = {
    default: [
      'bg-glass-white hover:bg-glass-white-hover',
      'text-white border-glass-border',
      'hover:border-white/30',
    ],
    primary: [
      'bg-primary-blue hover:bg-primary-blue-dark',
      'text-white border-primary-blue-light',
      'focus:ring-primary-blue-light',
    ],
    secondary: [
      'bg-purple-600/20 hover:bg-purple-600/30',
      'text-white border-purple-400/30',
      'hover:border-purple-400/50',
    ],
    calc: [
      'bg-glass-white hover:bg-glass-white-hover',
      'text-white border-glass-border',
      'hover:scale-105 active:scale-95',
      'aspect-square min-h-[48px]',
    ],
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm rounded-lg',
    md: 'px-4 py-2 text-base rounded-lg',
    lg: 'px-6 py-3 text-lg rounded-xl',
    calc: 'p-3 text-base rounded-lg',
  };

  return (
    <button
      className={cn(
        baseClasses,
        variants[variant],
        sizes[size],
        {
          'cursor-not-allowed opacity-50': disabled || isLoading,
        },
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;