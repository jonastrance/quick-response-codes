import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Palette, Upload, Download, Heart, ExternalLink, Wrench, RefreshCw } from 'lucide-react';
import { useQRGenerator } from '@/hooks/useQRGenerator';
import { downloadDataUrl } from '@/lib/qr-generator';
import { GlassCard, Button } from '@/components/ui';
import QRDisplay from './QRDisplay';
import InputPanel from './InputPanel';
import CustomizationPanel from './CustomizationPanel';
import LogoPanel from './LogoPanel';
import DownloadPanel from './DownloadPanel';
import SizingControls from './SizingControls';
import ErrorCorrectionPanel from './ErrorCorrectionPanel';
import QRInfoPanel from './QRInfoPanel';
import Footer from './Footer';
import Qruze from './Qruze';
import AdvancedFeatures from '@/pages/AdvancedFeatures';

type ActivePanel = 'input' | 'customize' | 'logo' | 'download';

export const QRGenerator: React.FC = () => {
  const {
    config,
    result,
    isGenerating,
    error,
    hasLogo,
    updateConfig,
    generateQR,
    addLogo,
    removeLogo,
    reset,
  } = useQRGenerator();

  const [activePanel, setActivePanel] = useState<ActivePanel>('input');
  const [showAdvancedFeatures, setShowAdvancedFeatures] = useState(false);

  const handleDonationClick = () => {
    window.open('https://donate.stripe.com/14A9AUdnp08i7Q8799gIo01', '_blank');
  };

  // If showing advanced features, render that page
  if (showAdvancedFeatures) {
    return (
      <AdvancedFeatures onBack={() => setShowAdvancedFeatures(false)} />
    );
  }

  const handleDownload = (format: 'png' | 'svg' = 'png') => {
    if (!result) return;

    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:.]/g, '-');
    const filename = `qr-code-${timestamp}.${format}`;

    if (format === 'png') {
      downloadDataUrl(result.pngDataUrl, filename);
    } else {
      // Convert SVG string to data URL
      const svgBlob = new Blob([result.svgString], { type: 'image/svg+xml' });
      const svgUrl = URL.createObjectURL(svgBlob);
      downloadDataUrl(svgUrl, filename);
      URL.revokeObjectURL(svgUrl);
    }
  };

  const panelButtons = [
    {
      id: 'input' as ActivePanel,
      label: 'Content',
      icon: Settings,
      description: 'Text & Presets',
    },
    {
      id: 'customize' as ActivePanel,
      label: 'Style',
      icon: Palette,
      description: 'Colors',
    },
    {
      id: 'logo' as ActivePanel,
      label: 'Logo',
      icon: Upload,
      description: 'Add Logo',
    },
    {
      id: 'download' as ActivePanel,
      label: 'Export',
      icon: Download,
      description: 'Download',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-3 sm:p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-6 md:mb-8"
        >
          <div className="flex justify-center sm:justify-end mb-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleDonationClick}
              className="flex items-center gap-1 bg-pink-600/20 hover:bg-pink-600/30 border-pink-400/30 text-pink-300 text-xs"
            >
              <Heart className="w-3 h-3" />
              <span className="hidden sm:inline">Support this project</span>
              <span className="sm:hidden">Support</span>
              <ExternalLink className="w-3 h-3" />
            </Button>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-3 md:mb-4">
            QR Code Generator
          </h1>
          <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto px-4">
            Create professional QR codes with custom styling, logos, and multiple formats.
            Perfect for businesses, marketing, and personal use.
          </p>
        </motion.div>

        {/* Main Layout - Calculator Style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 max-w-7xl mx-auto">
          {/* Left Panel - Input Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4 order-2 lg:order-1"
          >
            <GlassCard className="p-4 md:p-6 h-auto lg:h-[720px]">
              <InputPanel
                config={config}
                onConfigChange={updateConfig}
                error={error}
              />
            </GlassCard>
          </motion.div>

          {/* Center - QR Display */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-4 space-y-3 md:space-y-4 order-1 lg:order-2"
          >
            <div className="flex items-center justify-center">
              <QRDisplay
                qrDataUrl={result?.pngDataUrl || null}
                isGenerating={isGenerating}
                error={error}
                onDownload={() => handleDownload('png')}
                onRegenerate={generateQR}
              />
            </div>
            
            {/* Sizing Controls */}
            <SizingControls
              config={config}
              onConfigChange={updateConfig}
            />

            {/* Error Correction Controls */}
            <ErrorCorrectionPanel
              config={config}
              onConfigChange={updateConfig}
            />

            {/* QR Info Panel - Content Preview */}
            <QRInfoPanel
              config={config}
            />
          </motion.div>

          {/* Right Panel - Controls */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-4 order-3"
          >
            <div className="space-y-3 md:space-y-4 h-auto lg:h-[720px] flex flex-col">
              {/* Panel Navigation */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-2 gap-2 flex-shrink-0">
                {panelButtons.map((button) => {
                  const Icon = button.icon;
                  const isActive = activePanel === button.id;
                  
                  return (
                    <Button
                      key={button.id}
                      variant={isActive ? 'primary' : 'default'}
                      onClick={() => setActivePanel(button.id)}
                      className="flex flex-col items-center gap-1 h-auto py-2 md:py-3"
                    >
                      <Icon className="w-4 md:w-5 h-4 md:h-5" />
                      <span className="text-xs font-medium">{button.label}</span>
                      <span className="text-xs opacity-75 hidden sm:block">{button.description}</span>
                    </Button>
                  );
                })}
              </div>

              {/* Active Panel Content */}
              <GlassCard className="p-4 md:p-6 flex-1 overflow-y-auto">
                <motion.div
                  key={activePanel}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {activePanel === 'input' && (
                    <div>
                      <h3 className="text-base md:text-lg font-semibold text-white mb-3 md:mb-4">Content Settings</h3>
                      <p className="text-white/60 text-sm mb-3 md:mb-4">
                        Configure your QR code content using presets or custom text.
                      </p>
                      {/* Additional input controls can go here */}
                    </div>
                  )}

                  {activePanel === 'customize' && (
                    <CustomizationPanel
                      config={config}
                      onConfigChange={updateConfig}
                    />
                  )}

                  {activePanel === 'logo' && (
                    <LogoPanel
                      config={config}
                      hasLogo={hasLogo}
                      onAddLogo={addLogo}
                      onRemoveLogo={removeLogo}
                      onConfigChange={updateConfig}
                      isGenerating={isGenerating}
                    />
                  )}

                  {activePanel === 'download' && (
                    <DownloadPanel
                      result={result}
                      onDownload={handleDownload}
                      isGenerating={isGenerating}
                    />
                  )}
                </motion.div>
              </GlassCard>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 md:mt-8 flex justify-center"
        >
          <GlassCard className="p-3 md:p-4">
            <div className="flex items-center gap-3 md:gap-4">
              <Button
                variant="default"
                onClick={reset}
                className="flex items-center gap-2 text-sm"
              >
                Reset All
              </Button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Advanced Features Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-4 md:mt-6 flex justify-center"
        >
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowAdvancedFeatures(true)}
            className="flex items-center gap-2 text-white/60 hover:text-white/80 bg-white/5 hover:bg-white/10 border-white/10 text-sm"
          >
            <Wrench className="w-4 h-4" />
            Advanced Features
          </Button>
        </motion.div>

        {/* Footer */}
        <Footer />
      </div>
      
      {/* Qruze - QR Tips Assistant */}
      <Qruze />
    </div>
  );
};

export default QRGenerator;
