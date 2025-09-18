import React from 'react';
import { motion } from 'framer-motion';
import { Palette } from 'lucide-react';
import { QRConfig } from '@/hooks/useQRGenerator';
import { ColorPicker } from '@/components/ui';

interface CustomizationPanelProps {
  config: QRConfig;
  onConfigChange: (updates: Partial<QRConfig>) => void;
}

const PRESET_COLOR_SCHEMES = [
  { name: 'Classic', foreground: '#000000', background: '#FFFFFF' },
  { name: 'Blue', foreground: '#1E40AF', background: '#FFFFFF' },
  { name: 'Green', foreground: '#059669', background: '#FFFFFF' },
  { name: 'Purple', foreground: '#7C3AED', background: '#FFFFFF' },
  { name: 'Red', foreground: '#DC2626', background: '#FFFFFF' },
  { name: 'Dark', foreground: '#FFFFFF', background: '#1F2937' },
  { name: 'Gradient Blue', foreground: '#3B82F6', background: '#EBF8FF' },
  { name: 'Gradient Purple', foreground: '#8B5CF6', background: '#F3E8FF' },
];

export const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
  config,
  onConfigChange,
}) => {
  const handleColorSchemeSelect = (scheme: typeof PRESET_COLOR_SCHEMES[0]) => {
    onConfigChange({
      foregroundColor: scheme.foreground,
      backgroundColor: scheme.background,
    });
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-base md:text-lg font-semibold text-white mb-2 flex items-center gap-2">
          <Palette className="w-4 md:w-5 h-4 md:h-5" />
          Style & Appearance
        </h3>
        <p className="text-white/60 text-sm">
          Customize colors, size, and technical settings for your QR code.
        </p>
      </div>

      {/* Color Presets */}
      <div className="space-y-3">
        <label className="block text-sm font-medium text-white">
          Color Schemes
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PRESET_COLOR_SCHEMES.map((scheme) => (
            <motion.button
              key={scheme.name}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleColorSchemeSelect(scheme)}
              className="flex items-center gap-2 p-2 md:p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
            >
              <div className="flex">
                <div 
                  className="w-4 h-4 rounded-l border border-white/20"
                  style={{ backgroundColor: scheme.foreground }}
                />
                <div 
                  className="w-4 h-4 rounded-r border border-white/20"
                  style={{ backgroundColor: scheme.background }}
                />
              </div>
              <span className="text-xs text-white">{scheme.name}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Custom Colors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        <ColorPicker
          label="Foreground"
          value={config.foregroundColor}
          onChange={(color) => onConfigChange({ foregroundColor: color })}
        />
        <ColorPicker
          label="Background"
          value={config.backgroundColor}
          onChange={(color) => onConfigChange({ backgroundColor: color })}
        />
      </div>
    </div>
  );
};

export default CustomizationPanel;