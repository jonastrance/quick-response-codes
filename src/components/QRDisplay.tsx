import React from 'react';
import { QrCode, Download, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlassCard, Button } from '@/components/ui';
import { cn } from '@/lib/utils';

interface QRDisplayProps {
  qrDataUrl: string | null;
  isGenerating: boolean;
  error: string | null;
  onDownload?: () => void;
  onRegenerate?: () => void;
  className?: string;
}

export const QRDisplay: React.FC<QRDisplayProps> = ({
  qrDataUrl,
  isGenerating,
  error,
  onDownload,
  onRegenerate,
  className,
}) => {
  return (
    <div className={cn('flex flex-col items-center gap-3 md:gap-4 w-full', className)}>
      {/* QR Code Display Area */}
      <GlassCard className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 p-4 md:p-6 flex items-center justify-center overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-8 grid-rows-8 h-full w-full">
            {Array.from({ length: 64 }).map((_, i) => (
              <motion.div
                key={i}
                className="border border-white/20"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.3, 0] }}
                transition={{
                  duration: 2,
                  delay: i * 0.02,
                  repeat: Infinity,
                  repeatDelay: 3,
                }}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {isGenerating ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="relative">
                <QrCode className="w-16 h-16 text-white/60" />
                <motion.div
                  className="absolute inset-0 border-4 border-primary-blue border-t-transparent rounded-lg"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
              </div>
              <p className="text-white/80 text-sm font-medium">Generating QR Code...</p>
            </motion.div>
          ) : error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex flex-col items-center gap-4 text-center max-w-64"
            >
              <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
                <QrCode className="w-8 h-8 text-red-400" />
              </div>
              <div>
                <p className="text-red-400 text-sm font-medium mb-1">Generation Failed</p>
                <p className="text-white/60 text-xs">{error}</p>
              </div>
            </motion.div>
          ) : qrDataUrl ? (
            <motion.div
              key="qr-code"
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.8, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative group cursor-pointer"
              onClick={onDownload}
            >
              <img
                src={qrDataUrl}
                alt="Generated QR Code"
                className="max-w-full max-h-full rounded-lg shadow-lg transition-transform duration-300 group-hover:scale-105"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                <div className="text-white text-xs font-medium bg-black/50 px-2 py-1 rounded">
                  Click to download
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-4 text-center"
            >
              <div className="w-24 h-24 rounded-2xl bg-white/10 flex items-center justify-center">
                <QrCode className="w-12 h-12 text-white/40" />
              </div>
              <div>
                <p className="text-white/80 text-lg font-medium mb-1">QR Code Preview</p>
                <p className="text-white/60 text-sm">Choose an option in QR Content to start creating</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Shimmer Effect */}
        {!isGenerating && qrDataUrl && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 5,
              ease: 'easeInOut',
            }}
          />
        )}
      </GlassCard>

      {/* Action Buttons */}
      {qrDataUrl && !isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto"
        >
          {onDownload && (
            <Button
              variant="primary"
              onClick={onDownload}
              className="flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              Download
            </Button>
          )}
          {onRegenerate && (
            <Button
              variant="default"
              onClick={onRegenerate}
              className="flex items-center justify-center gap-2 w-full sm:w-auto"
            >
              <RotateCcw className="w-4 h-4" />
              Regenerate
            </Button>
          )}
        </motion.div>
      )}
    </div>
  );
};

export default QRDisplay;