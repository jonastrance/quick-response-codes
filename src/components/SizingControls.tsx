import React from 'react';
import { motion } from 'framer-motion';
import { Maximize, Square } from 'lucide-react';
import { QRConfig } from '@/hooks/useQRGenerator';
import { Slider } from '@/components/ui';

interface SizingControlsProps {
  config: QRConfig;
  onConfigChange: (updates: Partial<QRConfig>) => void;
}

export const SizingControls: React.FC<SizingControlsProps> = ({
  config,
  onConfigChange,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 md:p-4"
    >
      <div className="space-y-3 md:space-y-4">
        {/* Size Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          <Slider
            label="Size"
            value={config.size}
            onChange={(size) => onConfigChange({ size })}
            min={128}
            max={1024}
            step={32}
            unit="pixels"
          />
          
          <Slider
            label="Margin"
            value={config.margin}
            onChange={(margin) => onConfigChange({ margin })}
            min={0}
            max={10}
            step={1}
            unit="units"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default SizingControls;
