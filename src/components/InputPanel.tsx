import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Type, Globe, User, Wifi, MessageSquare, Mail, Phone, MapPin, Calendar, Share } from 'lucide-react';
import { QRConfig } from '@/hooks/useQRGenerator';
import { QRPreset, QR_PRESETS, generateQRText } from '@/lib/qr-presets';
import { Input, Textarea, Select, Button, Modal } from '@/components/ui';

interface InputPanelProps {
  config: QRConfig;
  onConfigChange: (updates: Partial<QRConfig>) => void;
  error?: string | null;
}

const PRESET_ICONS = {
  text: Type,
  website: Globe,
  vcard: User,
  wifi: Wifi,
  sms: MessageSquare,
  email: Mail,
  phone: Phone,
  location: MapPin,
  event: Calendar,
  social: Share,
} as const;

// Simple presets that show inline (text and website)
const SIMPLE_PRESETS = ['text', 'website'];

// Complex presets that open in modal
const COMPLEX_PRESETS = ['vcard', 'wifi', 'sms', 'email', 'phone', 'location', 'event', 'social'];

export const InputPanel: React.FC<InputPanelProps> = ({
  config,
  onConfigChange,
  error,
}) => {
  const [selectedPreset, setSelectedPreset] = useState<string>('text');
  const [presetData, setPresetData] = useState<Record<string, string>>({});
  const [isManualMode, setIsManualMode] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalPreset, setModalPreset] = useState<QRPreset | null>(null);

  const currentPreset = QR_PRESETS.find(p => p.id === selectedPreset);

  // Update QR text when preset or preset data changes
  useEffect(() => {
    if (!isManualMode && currentPreset) {
      const qrText = generateQRText(currentPreset, presetData);
      onConfigChange({ text: qrText });
    }
  }, [selectedPreset, presetData, isManualMode, currentPreset, onConfigChange]);

  const handlePresetChange = (presetId: string) => {
    const preset = QR_PRESETS.find(p => p.id === presetId);
    if (!preset) return;

    // If it's a complex preset, open modal
    if (COMPLEX_PRESETS.includes(presetId)) {
      setModalPreset(preset);
      setIsModalOpen(true);
      return;
    }

    // For simple presets, handle normally
    setSelectedPreset(presetId);
    setPresetData({});
    setIsManualMode(false);
  };

  const handleModalSubmit = () => {
    if (modalPreset) {
      setSelectedPreset(modalPreset.id);
      setIsManualMode(false);
      const qrText = generateQRText(modalPreset, presetData);
      onConfigChange({ text: qrText });
    }
    setIsModalOpen(false);
    setModalPreset(null);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setModalPreset(null);
    setPresetData({});
  };

  const handlePresetDataChange = (field: string, value: string) => {
    setPresetData(prev => ({ ...prev, [field]: value }));
  };

  const handleManualTextChange = (text: string) => {
    onConfigChange({ text });
    setIsManualMode(true);
  };

  const switchToManual = () => {
    setIsManualMode(true);
  };

  const switchToPreset = () => {
    setIsManualMode(false);
    if (currentPreset) {
      const qrText = generateQRText(currentPreset, presetData);
      onConfigChange({ text: qrText });
    }
  };

  return (
    <div className="space-y-4 md:space-y-6 h-full flex flex-col">
      {/* Header */}
      <div>
        <h2 className="text-lg md:text-xl font-semibold text-white mb-2">QR Content</h2>
        <p className="text-white/60 text-sm">
          Choose a preset template or enter custom text for your QR code.
        </p>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        <Button
          variant={!isManualMode ? 'primary' : 'default'}
          size="sm"
          onClick={switchToPreset}
          className="flex items-center gap-2 flex-1 sm:flex-none"
        >
          <Wand2 className="w-4 h-4" />
          Presets
        </Button>
        <Button
          variant={isManualMode ? 'primary' : 'default'}
          size="sm"
          onClick={switchToManual}
          className="flex items-center gap-2 flex-1 sm:flex-none"
        >
          <Type className="w-4 h-4" />
          Manual
        </Button>
      </div>

      {/* Main Content Area - Fixed Height */}
      <div className="flex-1 min-h-0">
        {/* Preset Mode */}
        {!isManualMode && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3 md:space-y-4 h-full"
          >
            {/* Preset Selection */}
            <div>
              <label className="block text-sm font-medium text-white mb-3">
                Template Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3 mb-4">
                {QR_PRESETS.map((preset) => {
                  const Icon = PRESET_ICONS[preset.id as keyof typeof PRESET_ICONS] || Type;
                  const isSelected = selectedPreset === preset.id;
                  const isComplex = COMPLEX_PRESETS.includes(preset.id);
                  
                  return (
                    <Button
                      key={preset.id}
                      variant={isSelected ? 'primary' : 'default'}
                      size="sm"
                      onClick={() => handlePresetChange(preset.id)}
                      className="flex items-center gap-2 h-auto py-2 md:py-3 px-3 text-left"
                    >
                      <Icon className="w-4 h-4 flex-shrink-0" />
                      <div className="text-left flex-1 min-w-0">
                        <div className="text-xs font-medium truncate">{preset.name}</div>
                        {isComplex && (
                          <div className="text-xs text-white/60 truncate hidden sm:block">Opens dialog</div>
                        )}
                      </div>
                    </Button>
                  );
                })}
              </div>
            </div>

            {/* Simple Preset Fields - Only for text and website */}
            {currentPreset && SIMPLE_PRESETS.includes(currentPreset.id) && (
              <div className="space-y-3">
                <div className="text-sm text-white/80 bg-white/5 rounded-lg p-3">
                  {currentPreset.description}
                </div>
                
                {currentPreset.fields.map((field) => {
                  const value = presetData[field.key] || '';
                  
                  if (field.type === 'textarea') {
                    return (
                      <Textarea
                        key={field.key}
                        label={field.label}
                        placeholder={field.placeholder}
                        value={value}
                        onChange={(e) => handlePresetDataChange(field.key, e.target.value)}
                        required={field.required}
                        rows={3}
                      />
                    );
                  }
                  
                  return (
                    <Input
                      key={field.key}
                      label={field.label}
                      type={field.type || 'text'}
                      placeholder={field.placeholder}
                      value={value}
                      onChange={(e) => handlePresetDataChange(field.key, e.target.value)}
                      required={field.required}
                    />
                  );
                })}
              </div>
            )}

            {/* Complex Preset Info */}
            {currentPreset && COMPLEX_PRESETS.includes(currentPreset.id) && (
              <div className="text-sm text-white/80 bg-white/5 rounded-lg p-3">
                {currentPreset.description}
                <div className="mt-2 text-xs text-white/60">
                  Click the "{currentPreset.name}" button above to configure this template.
                </div>
              </div>
            )}
          </motion.div>
        )}

        {/* Manual Mode */}
        {isManualMode && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4 h-full"
          >
            <Textarea
              label="QR Code Text"
              placeholder="Enter any text, URL, or data for your QR code..."
              value={config.text}
              onChange={(e) => handleManualTextChange(e.target.value)}
              rows={6}
              maxLength={2000}
              showCharCount
            />
            
            <div className="text-xs text-white/60">
              <strong>Tip:</strong> You can enter URLs, contact info, WiFi credentials, 
              or any text. The QR code will automatically adapt to the content type.
            </div>
          </motion.div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-red-500/20 border border-red-500/30 rounded-lg p-3"
        >
          <div className="text-red-200 text-sm">
            <strong>Error:</strong> {error}
          </div>
        </motion.div>
      )}

      {/* Modal for Complex Presets */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        title={modalPreset ? `Configure ${modalPreset.name}` : ''}
        maxWidth="max-w-lg"
      >
        {modalPreset && (
          <div className="space-y-4">
            <div className="text-sm text-white/80 bg-white/5 rounded-lg p-3">
              {modalPreset.description}
            </div>
            
            {modalPreset.fields.map((field) => {
              const value = presetData[field.key] || '';
              
              if (field.type === 'select') {
                return (
                  <Select
                    key={field.key}
                    label={field.label}
                    value={value}
                    onChange={(e) => handlePresetDataChange(field.key, e.target.value)}
                    options={field.options?.map(opt => ({ value: opt, label: opt })) || []}
                    placeholder={field.placeholder}
                  />
                );
              }
              
              if (field.type === 'textarea') {
                return (
                  <Textarea
                    key={field.key}
                    label={field.label}
                    placeholder={field.placeholder}
                    value={value}
                    onChange={(e) => handlePresetDataChange(field.key, e.target.value)}
                    required={field.required}
                    rows={3}
                  />
                );
              }
              
              return (
                <Input
                  key={field.key}
                  label={field.label}
                  type={field.type || 'text'}
                  placeholder={field.placeholder}
                  value={value}
                  onChange={(e) => handlePresetDataChange(field.key, e.target.value)}
                  required={field.required}
                />
              );
            })}
            
            <div className="flex gap-3 pt-4">
              <Button
                variant="secondary"
                onClick={handleModalClose}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleModalSubmit}
                className="flex-1"
              >
                Apply Template
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default InputPanel;