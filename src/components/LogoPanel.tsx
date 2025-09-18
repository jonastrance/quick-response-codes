import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, X, Image, AlertCircle, CheckCircle, HelpCircle } from 'lucide-react';
import { QRConfig } from '@/hooks/useQRGenerator';
import { Button, Slider, Modal } from '@/components/ui';

interface LogoPanelProps {
  config: QRConfig;
  hasLogo: boolean;
  onAddLogo: (file: File) => Promise<void>;
  onRemoveLogo: () => void;
  onConfigChange: (updates: Partial<QRConfig>) => void;
  isGenerating: boolean;
}

export const LogoPanel: React.FC<LogoPanelProps> = ({
  config,
  hasLogo,
  onAddLogo,
  onRemoveLogo,
  onConfigChange,
  isGenerating,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [showTipsModal, setShowTipsModal] = useState(false);

  const handleFileSelect = async (file: File) => {
    setUploadError(null);
    setIsUploading(true);

    try {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        throw new Error('Please select an image file (PNG, JPG, SVG, etc.)');
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        throw new Error('Image file must be smaller than 5MB');
      }

      await onAddLogo(file);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Failed to upload logo');
    } finally {
      setIsUploading(false);
    }
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
          <Image className="w-5 h-5" />
          Logo Overlay
        </h3>
        <p className="text-white/60 text-sm">
          Add your logo to the center of the QR code. Recommended for branding.
        </p>
      </div>

      {/* Upload Area */}
      {!hasLogo && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`
              relative border-2 border-dashed rounded-lg p-8 text-center transition-all
              ${dragActive 
                ? 'border-blue-400 bg-blue-500/10' 
                : 'border-white/20 hover:border-white/40'
              }
              ${isUploading ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}
            `}
            onClick={openFileDialog}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileInputChange}
              className="hidden"
              disabled={isUploading}
            />
            
            <div className="space-y-4">
              <div className="mx-auto w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <Upload className="w-6 h-6 text-white" />
              </div>
              
              <div>
                <p className="text-white font-medium mb-1">
                  {isUploading ? 'Uploading...' : 'Drop your logo here'}
                </p>
                <p className="text-white/60 text-sm">
                  or click to browse files
                </p>
              </div>
              
              <div className="text-xs text-white/50">
                Supports PNG, JPG, SVG • Max 5MB
              </div>
            </div>
          </div>
          
          <Button
            variant="primary"
            onClick={openFileDialog}
            disabled={isUploading}
            className="w-full flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            {isUploading ? 'Uploading...' : 'Choose Logo File'}
          </Button>
        </motion.div>
      )}

      {/* Logo Preview & Controls */}
      {hasLogo && config.logoDataUrl && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-4"
        >
          {/* Logo Preview */}
          <div className="bg-white/5 rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-white">Current Logo</span>
              <Button
                variant="secondary"
                size="sm"
                onClick={onRemoveLogo}
                className="flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                Remove
              </Button>
            </div>
            
            <div className="flex justify-center">
              <div className="w-20 h-20 bg-white rounded-lg p-2 flex items-center justify-center">
                <img
                  src={config.logoDataUrl}
                  alt="Logo preview"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Logo Size Control */}
          <Slider
            label="Logo Size"
            value={config.logoSize || 0.2}
            onChange={(logoSize) => onConfigChange({ logoSize })}
            min={0.1}
            max={0.4}
            step={0.05}
            unit="ratio"
          />

          {/* Replace Logo */}
          <Button
            variant="default"
            onClick={openFileDialog}
            disabled={isUploading}
            className="w-full flex items-center gap-2"
          >
            <Upload className="w-4 h-4" />
            Replace Logo
          </Button>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInputChange}
            className="hidden"
            disabled={isUploading}
          />
        </motion.div>
      )}

      {/* Upload Error */}
      {uploadError && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-500/20 border border-red-500/30 rounded-lg p-3 flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
          <div className="text-red-200 text-sm">
            {uploadError}
          </div>
        </motion.div>
      )}

      {/* Success Message */}
      {hasLogo && !uploadError && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-green-500/20 border border-green-500/30 rounded-lg p-3 flex items-center gap-2"
        >
          <CheckCircle className="w-4 h-4 text-green-400" />
          <div className="text-green-200 text-sm">
            Logo added successfully! Your QR code will be regenerated automatically.
          </div>
        </motion.div>
      )}

      {/* Tips */}
      <div className="flex items-center justify-between bg-white/5 rounded-lg p-3">
        <div className="text-sm font-medium text-white">💡 Need logo tips?</div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setShowTipsModal(true)}
          className="flex items-center gap-1"
        >
          <HelpCircle className="w-3 h-3" />
          View Tips
        </Button>
      </div>

      {/* Logo Tips Modal */}
      <Modal
        isOpen={showTipsModal}
        onClose={() => setShowTipsModal(false)}
        title="Logo Tips & Best Practices"
        maxWidth="max-w-lg"
      >
        <div className="space-y-4">
          <div className="text-sm text-white/80">
            <div className="space-y-3">
              <div>
                <strong className="text-white">🎨 Design Tips:</strong>
                <ul className="mt-1 space-y-1 text-xs text-white/70 ml-4">
                  <li>• Use high-contrast logos for better visibility</li>
                  <li>• Square or circular logos work best</li>
                  <li>• Avoid complex details that may not scale well</li>
                </ul>
              </div>
              
              <div>
                <strong className="text-white">📏 Size Guidelines:</strong>
                <ul className="mt-1 space-y-1 text-xs text-white/70 ml-4">
                  <li>• Keep logo size under 30% for reliable scanning</li>
                  <li>• Start with 20% and adjust based on testing</li>
                  <li>• Larger logos need higher error correction</li>
                </ul>
              </div>
              
              <div>
                <strong className="text-white">⚡ Technical:</strong>
                <ul className="mt-1 space-y-1 text-xs text-white/70 ml-4">
                  <li>• Set error correction to Q or H with logos</li>
                  <li>• Test QR code scanning after adding logo</li>
                  <li>• PNG and SVG formats work best</li>
                </ul>
              </div>
              
              <div>
                <strong className="text-white">📱 Testing:</strong>
                <ul className="mt-1 space-y-1 text-xs text-white/70 ml-4">
                  <li>• Test with multiple scanning apps</li>
                  <li>• Check scanning from different distances</li>
                  <li>• Verify both light and dark backgrounds</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* Compact Technical Info */}
      {hasLogo && (
        <div className="text-xs text-white/50 bg-white/5 rounded-lg p-2">
          <div className="grid grid-cols-2 gap-2">
            <div>Logo: {Math.round((config.logoSize || 0.2) * 100)}%</div>
            <div>Error Level: {config.errorCorrectionLevel}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogoPanel;