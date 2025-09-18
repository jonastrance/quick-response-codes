import React from 'react';
import { cn } from '@/lib/utils';

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  characterCount?: number;
  maxLength?: number;
  showCharCount?: boolean;
}

export const Textarea: React.FC<TextareaProps> = ({
  label,
  error,
  characterCount,
  maxLength,
  showCharCount,
  value,
  className,
  ...props
}) => {
  const currentLength = typeof value === 'string' ? value.length : 0;
  const displayCharCount = showCharCount || characterCount !== undefined;
  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-white/80">
            {label}
          </label>
          {displayCharCount && (
            <span className="text-xs text-white/60">
              {characterCount !== undefined ? characterCount : currentLength}{maxLength && `/${maxLength}`}
            </span>
          )}
        </div>
      )}
      <textarea
        className={cn(
          'form-input min-h-[120px] resize-vertical',
          {
            'border-red-400/50 focus:border-red-400': error,
          },
          className
        )}
        value={value}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-400">{error}</p>
      )}
    </div>
  );
};

export default Textarea;