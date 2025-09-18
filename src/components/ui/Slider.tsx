import React, { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface SliderProps {
  label?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  className?: string;
}

export const Slider: React.FC<SliderProps> = ({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  className,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const percentage = ((value - min) / (max - min)) * 100;

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateValue(e);
  };

  const updateValue = (e: React.MouseEvent | MouseEvent) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const newValue = min + (percentage / 100) * (max - min);
    const steppedValue = Math.round(newValue / step) * step;
    
    onChange(Math.max(min, Math.min(max, steppedValue)));
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        updateValue(e);
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className={cn('w-full', className)}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <label className="block text-sm font-medium text-white/80">
            {label}
          </label>
          <span className="text-sm text-white/60">
            {value} {unit}
          </span>
        </div>
      )}
      <div
        ref={sliderRef}
        className="relative w-full h-6 cursor-pointer"
        onMouseDown={handleMouseDown}
      >
        <div className="absolute top-1/2 transform -translate-y-1/2 w-full h-1.5 bg-white/20 rounded-full" />
        <div
          className="absolute top-1/2 transform -translate-y-1/2 h-1.5 bg-primary-blue rounded-full transition-all duration-200"
          style={{ width: `${percentage}%` }}
        />
        <div
          className={cn(
            'absolute top-1/2 transform -translate-y-1/2 -translate-x-1/2',
            'w-5 h-5 bg-white border-2 border-primary-blue rounded-full',
            'cursor-grab transition-all duration-200 shadow-lg',
            {
              'cursor-grabbing scale-110': isDragging,
              'hover:scale-110': !isDragging,
            }
          )}
          style={{ left: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

export default Slider;