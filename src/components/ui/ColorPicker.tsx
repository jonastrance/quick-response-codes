import React, { useState } from 'react';
import { cn } from '@/lib/utils';

interface ColorPickerProps {
  label?: string;
  value: string;
  onChange: (color: string) => void;
  className?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  label,
  value,
  onChange,
  className,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const presetColors = [
    '#000000', '#ffffff', '#1e40af', '#dc2626', '#059669',
    '#d97706', '#7c3aed', '#db2777', '#0891b2', '#65a30d',
  ];

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handlePresetClick = (color: string) => {
    onChange(color);
    setIsOpen(false);
  };

  return (
    <div className={cn('relative', className)}>
      {label && (
        <label className="block text-sm font-medium text-white/80 mb-2">
          {label}
        </label>
      )}
      
      <div className="flex items-center gap-3">
        {/* Color Preview Button */}
        <button
          type="button"
          className="relative w-12 h-12 rounded-lg border-2 border-white/30 overflow-hidden transition-all duration-200 hover:border-primary-blue-light hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary-blue-light"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div
            className="w-full h-full"
            style={{ backgroundColor: value }}
          />
          <input
            type="color"
            value={value}
            onChange={handleColorChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </button>

        {/* Hex Input */}
        <div className="flex-1">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="form-input font-mono text-sm"
            placeholder="#000000"
            pattern="^#[0-9A-Fa-f]{6}$"
          />
        </div>
      </div>

      {/* Preset Colors Dropdown */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-2 p-3 glass-card z-10 min-w-[200px]">
          <p className="text-xs text-white/60 mb-2">Preset Colors</p>
          <div className="grid grid-cols-5 gap-2">
            {presetColors.map((color) => (
              <button
                key={color}
                type="button"
                className={cn(
                  'w-8 h-8 rounded-md border-2 transition-all duration-200',
                  'hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary-blue-light',
                  {
                    'border-primary-blue-light': color === value,
                    'border-white/30': color !== value,
                  }
                )}
                style={{ backgroundColor: color }}
                onClick={() => handlePresetClick(color)}
                title={color}
              />
            ))}
          </div>
        </div>
      )}

      {/* Backdrop to close dropdown */}
      {isOpen && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ColorPicker;