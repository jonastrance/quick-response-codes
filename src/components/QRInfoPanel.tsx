import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { QRConfig } from '@/hooks/useQRGenerator';
import { GlassCard } from '@/components/ui';

interface QRInfoPanelProps {
  config: QRConfig;
  className?: string;
}

export const QRInfoPanel: React.FC<QRInfoPanelProps> = ({
  config,
  className,
}) => {
  return (
    <div className={className}>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-3"
      >
        {/* QR Code Content Preview */}
        <GlassCard className="p-3 md:p-4">
          <div className="flex items-center gap-2 text-white text-sm font-medium mb-2">
            <FileText className="w-4 h-4" />
            Content Preview
          </div>
          <div className="bg-white/5 rounded-lg p-2 md:p-3 text-xs text-white/80 font-mono max-h-32 md:max-h-40 overflow-y-auto">
            {config.text || 'No content yet...'}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default QRInfoPanel;
