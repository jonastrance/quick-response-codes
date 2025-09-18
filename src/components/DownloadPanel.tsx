import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, FileImage, Code, Copy, Check, Share2, Printer } from 'lucide-react';
import { QRResult } from '@/hooks/useQRGenerator';
import { Button } from '@/components/ui';

interface DownloadPanelProps {
  result: QRResult | null;
  onDownload: (format: 'png' | 'svg') => void;
  isGenerating: boolean;
}

const DOWNLOAD_FORMATS = [
  {
    value: 'png',
    label: 'PNG Image',
    description: 'Best for web and digital use',
    icon: FileImage,
  },
  {
    value: 'svg',
    label: 'SVG Vector',
    description: 'Scalable for print and large displays',
    icon: Code,
  },
];

const PRESET_SIZES = [
  { label: 'Small (256px)', value: 256 },
  { label: 'Medium (512px)', value: 512 },
  { label: 'Large (1024px)', value: 1024 },
  { label: 'Extra Large (2048px)', value: 2048 },
];

export const DownloadPanel: React.FC<DownloadPanelProps> = ({
  result,
  onDownload,
  isGenerating,
}) => {
  const [selectedFormat, setSelectedFormat] = useState<'png' | 'svg'>('png');
  const [copiedSvg, setCopiedSvg] = useState(false);

  const handleCopySvg = async () => {
    if (!result?.svgString) return;
    
    try {
      await navigator.clipboard.writeText(result.svgString);
      setCopiedSvg(true);
      setTimeout(() => setCopiedSvg(false), 2000);
    } catch (error) {
      console.error('Failed to copy SVG:', error);
    }
  };

  const handleShare = async () => {
    if (!result?.pngDataUrl) return;
    
    try {
      // Convert data URL to blob
      const response = await fetch(result.pngDataUrl);
      const blob = await response.blob();
      const file = new File([blob], 'qr-code.png', { type: 'image/png' });
      
      if (navigator.share && navigator.canShare({ files: [file] })) {
        await navigator.share({
          title: 'QR Code',
          text: 'Check out this QR code',
          files: [file],
        });
      } else {
        // Fallback: download the file
        onDownload('png');
      }
    } catch (error) {
      console.error('Failed to share:', error);
      // Fallback: download the file
      onDownload('png');
    }
  };

  const handlePrint = () => {
    if (!result?.pngDataUrl) return;
    
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>QR Code</title>
            <style>
              body {
                margin: 0;
                padding: 20px;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
                font-family: Arial, sans-serif;
              }
              .qr-container {
                text-align: center;
              }
              .qr-code {
                max-width: 100%;
                height: auto;
              }
              @media print {
                body { margin: 0; }
              }
            </style>
          </head>
          <body>
            <div class="qr-container">
              <img src="${result.pngDataUrl}" alt="QR Code" class="qr-code" />
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-2 flex items-center gap-2">
          <Download className="w-5 h-5" />
          Export & Share
        </h3>
        <p className="text-white/60 text-sm">
          Download your QR code in different formats or share it directly.
        </p>
      </div>

      {!result && (
        <div className="bg-white/5 rounded-lg p-6 text-center">
          <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3">
            <Download className="w-6 h-6 text-white/60" />
          </div>
          <p className="text-white/60 text-sm">
            Generate a QR code first to access download options.
          </p>
        </div>
      )}

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4 md:space-y-6"
        >
          {/* Format Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-white">
              Download Format
            </label>
            <div className="grid grid-cols-1 gap-2">
              {DOWNLOAD_FORMATS.map((format) => {
                const Icon = format.icon;
                const isSelected = selectedFormat === format.value;
                
                return (
                  <Button
                    key={format.value}
                    variant={isSelected ? 'primary' : 'default'}
                    onClick={() => setSelectedFormat(format.value as 'png' | 'svg')}
                    className="flex items-center gap-3 h-auto py-2 md:py-3 px-3 md:px-4 text-left"
                  >
                    <Icon className="w-4 md:w-5 h-4 md:h-5" />
                    <div>
                      <div className="font-medium text-sm">{format.label}</div>
                      <div className="text-xs opacity-75">{format.description}</div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Download Actions */}
          <div className="space-y-2 md:space-y-3">
            <Button
              variant="primary"
              onClick={() => onDownload(selectedFormat)}
              disabled={isGenerating}
              className="w-full flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download {selectedFormat.toUpperCase()}
            </Button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Button
                variant="secondary"
                onClick={handleShare}
                disabled={isGenerating}
                className="flex items-center justify-center gap-2 text-sm"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Share</span>
              </Button>
              
              <Button
                variant="secondary"
                onClick={handlePrint}
                disabled={isGenerating}
                className="flex items-center justify-center gap-2 text-sm"
              >
                <Printer className="w-4 h-4" />
                <span className="hidden sm:inline">Print</span>
              </Button>
            </div>

            {/* SVG Copy Button */}
            {selectedFormat === 'svg' && result.svgString && (
              <Button
                variant={copiedSvg ? 'primary' : 'secondary'}
                onClick={handleCopySvg}
                className="w-full flex items-center justify-center gap-2 text-sm"
              >
                {copiedSvg ? (
                  <>
                    <Check className="w-4 h-4" />
                    SVG Code Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy SVG Code
                  </>
                )}
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default DownloadPanel;