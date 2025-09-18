import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Settings, Palette, Upload, Download, Heart, ExternalLink, Wrench } from 'lucide-react';
import { useQRGenerator } from '@/hooks/useQRGenerator';
import { downloadDataUrl } from '@/lib/qr-generator';
import { GlassCard, Button } from '@/components/ui';
import QRDisplay from './QRDisplay';
import InputPanel from './InputPanel';
import CustomizationPanel from './CustomizationPanel';
import LogoPanel from './LogoPanel';
import DownloadPanel from './DownloadPanel';
import SizingControls from './SizingControls';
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
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex justify-end mb-4">
            <Button
              variant="secondary"
              size="sm"
              onClick={handleDonationClick}
              className="flex items-center gap-1 bg-pink-600/20 hover:bg-pink-600/30 border-pink-400/30 text-pink-300 text-xs"
            >
              <Heart className="w-3 h-3" />
              Support this project
              <ExternalLink className="w-3 h-3" />
            </Button>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            QR Code Generator
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Create professional QR codes with custom styling, logos, and multiple formats.
            Perfect for businesses, marketing, and personal use.
          </p>
        </motion.div>

        {/* Main Layout - Calculator Style */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-6xl mx-auto">
          {/* Left Panel - Input Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-4"
          >
            <GlassCard className="p-6 h-full">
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
            className="lg:col-span-4 space-y-4"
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
          </motion.div>

          {/* Right Panel - Controls */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-4"
          >
            <div className="space-y-4">
              {/* Panel Navigation */}
              <div className="grid grid-cols-2 gap-2">
                {panelButtons.map((button) => {
                  const Icon = button.icon;
                  const isActive = activePanel === button.id;
                  
                  return (
                    <Button
                      key={button.id}
                      variant={isActive ? 'primary' : 'default'}
                      onClick={() => setActivePanel(button.id)}
                      className="flex flex-col items-center gap-1 h-auto py-3"
                    >
                      <Icon className="w-5 h-5" />
                      <span className="text-xs font-medium">{button.label}</span>
                      <span className="text-xs opacity-75">{button.description}</span>
                    </Button>
                  );
                })}
              </div>

              {/* Active Panel Content */}
              <GlassCard className="p-6 h-[400px] overflow-y-auto">
                <motion.div
                  key={activePanel}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {activePanel === 'input' && (
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-4">Content Settings</h3>
                      <p className="text-white/60 text-sm mb-4">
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
          className="mt-8 flex justify-center"
        >
          <GlassCard className="p-4">
            <div className="flex items-center gap-4">
              <Button
                variant="default"
                onClick={reset}
                className="flex items-center gap-2"
              >
                Reset All
              </Button>
              
              {result && (
                <>
                  <Button
                    variant="primary"
                    onClick={() => handleDownload('png')}
                    className="flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    PNG
                  </Button>
                  
                  <Button
                    variant="secondary"
                    onClick={() => handleDownload('svg')}
                    className="flex items-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    SVG
                  </Button>
                </>
              )}
            </div>
          </GlassCard>
        </motion.div>

        {/* Advanced Features Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex justify-center"
        >
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowAdvancedFeatures(true)}
            className="flex items-center gap-2 text-white/60 hover:text-white/80 bg-white/5 hover:bg-white/10 border-white/10"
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
