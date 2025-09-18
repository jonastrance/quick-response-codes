import React from 'react';
import { motion } from 'framer-motion';
import { Shield } from 'lucide-react';
import { QRConfig } from '@/hooks/useQRGenerator';
import { Select } from '@/components/ui';

interface ErrorCorrectionPanelProps {
  config: QRConfig;
  onConfigChange: (updates: Partial<QRConfig>) => void;
}

const ERROR_CORRECTION_OPTIONS = [
  {
    value: 'L',
    label: 'Low',
    description: 'Basic protection (~7% recovery)'
  },
  {
    value: 'M',
    label: 'Medium',
    description: 'Standard protection (~15% recovery)'
  },
  {
    value: 'Q',
    label: 'High',
    description: 'Strong protection (~25% recovery)'
  },
  {
    value: 'H',
    label: 'Maximum',
    description: 'Best protection (~30% recovery)'
  }
];

export const ErrorCorrectionPanel: React.FC<ErrorCorrectionPanelProps> = ({
  config,
  onConfigChange,
}) => {
  const currentOption = ERROR_CORRECTION_OPTIONS.find(
    option => option.value === config.errorCorrectionLevel
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-3 md:p-4"
    >
      <div className="space-y-2 md:space-y-3">
        {/* Header */}
        <div className="flex items-center gap-2 text-white">
          <Shield className="w-4 h-4" />
          <span className="text-sm font-normal">Damage Protection</span>
        </div>
        
        {/* Description */}
        <p className="text-xs text-white/60">
          Higher protection allows the QR code to work even if partially damaged or dirty.
        </p>
        
        {/* Error Correction Level Select */}
        <Select
          value={config.errorCorrectionLevel}
          onChange={(e) => onConfigChange({ errorCorrectionLevel: e.target.value as 'L' | 'M' | 'Q' | 'H' })}
          options={ERROR_CORRECTION_OPTIONS.map(option => ({
            value: option.value,
            label: `${option.label} - ${option.description}`
          }))}
          className="w-full font-normal"
          style={{ fontSize: '0.875rem' }}
        />
      </div>
    </motion.div>
  );
};

export default ErrorCorrectionPanel;
